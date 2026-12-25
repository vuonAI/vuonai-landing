import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const websiteRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const stagingRoot = join(websiteRoot, '.generated-images');
const manifest = JSON.parse(readFileSync(join(websiteRoot, 'scripts/image-manifest.json'), 'utf8'));
const model = process.env.CODEX_MODEL ?? 'gpt-6.1-sol';
const filters = (process.argv[2] ?? '').split(',').filter(Boolean);

mkdirSync(stagingRoot, { recursive: true });

/** Asks Codex for one image and returns the staged PNG path, or null when Codex did not produce it. */
function generate(name, size, prompt) {
  const stagedPath = join(stagingRoot, `${name}.png`);
  if (existsSync(stagedPath)) return stagedPath;

  const request = `Use your image generation tool to create one photorealistic image and save it in the current directory as ${name}.png. Target size ${size} pixels (use the nearest size you support). ${prompt} ${manifest.style} Reply with only the file name.`;
  const result = spawnSync(
    'codex',
    ['exec', '-m', model, '--skip-git-repo-check', '-s', 'workspace-write', '-C', stagingRoot, request],
    { encoding: 'utf8', timeout: 300000 }
  );
  const output = `${result.stdout ?? ''}${result.stderr ?? ''}`;
  if (output.includes('out of credits')) throw new Error('Codex workspace is out of credits');

  return existsSync(stagedPath) ? stagedPath : null;
}

const FIT_SCRIPT = `
import sys
from PIL import Image, ImageOps
source, target, width, height = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
image = ImageOps.fit(Image.open(source).convert('RGB'), (width, height), Image.LANCZOS, centering=(0.5, 0.35))
image.save(target, quality=88) if target.endswith('.jpg') else image.save(target)
`;

/** Crops a staged PNG to the target's aspect ratio, resizes it and writes it over the target file. */
function place(stagedPath, target, size) {
  const [width, height] = size.split('x');
  const targetPath = join(websiteRoot, target);
  mkdirSync(dirname(targetPath), { recursive: true });
  const result = spawnSync('python3', ['-E', '-P', '-c', FIT_SCRIPT, stagedPath, targetPath, width, height], {
    encoding: 'utf8'
  });
  if (result.status !== 0) throw new Error(`could not place ${target}: ${result.stderr}`);
}

let done = 0;
for (const image of manifest.images) {
  if (filters.length > 0 && !filters.some((filter) => image.target.includes(filter))) continue;

  const name = image.target.replace(/[^a-z0-9]+/gi, '-').replace(/-(jpg|png)$/, '');
  const stagedPath = generate(name, image.size, image.prompt);
  if (!stagedPath) {
    console.log(`skipped ${image.target}: Codex returned no file`);
    continue;
  }

  place(stagedPath, image.target, image.size);
  done += 1;
  console.log(`placed ${image.target}`);
}
console.log(`${done} image(s) placed`);
