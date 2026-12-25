import type { TVideoBlockData } from '@cio/utils/validation/block';

export function createExampleVideo(): TVideoBlockData {
  return {
    type: 'generic',
    link: 'https://youtu.be/KrnMm5CRBK4?si=76KSQSuoIKYwjRrd',
    fileName: 'VuonAI product demo',
    metadata: {
      title: 'VuonAI product demo',
      createdAt: new Date().toISOString(),
      mimeType: 'video/mp4'
    }
  } as TVideoBlockData;
}
