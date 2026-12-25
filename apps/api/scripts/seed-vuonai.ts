/**
 * Tạo khung chương trình Hạt giống vườn AI trong tổ chức VuonAI: hai lộ trình học tập (hai hướng học),
 * một khóa cho mỗi level của từng hướng, khóa Kết trái dùng chung, và mỗi chủ đề là một bài học.
 *
 * Mọi thứ được tạo ở trạng thái nháp, nội dung bài học để trống cho đội ngũ soạn. Chạy lại không tạo trùng:
 * khóa hay lộ trình đã có tên giống thì bỏ qua.
 *
 * Cần tạo tổ chức trước:
 *   ADMIN_PASSWORD=... pnpm --filter @cio/db db:create-org "VuonAI" <email> ENTERPRISE vuonai
 *
 * Chạy:
 *   pnpm --filter @cio/api seed:vuonai
 */
import 'dotenv/config';

import { and, db, eq } from '@cio/db/drizzle';
import { course, group, learningPath, organization, organizationmember } from '@cio/db/schema';
import { createCourse } from '@cio/core/services/course/course';
import { createLesson } from '@cio/core/services/lesson/lesson';
import { ROLE } from '@cio/utils/constants';

import { addCoursesToPathService } from '@api/services/learning-path/course-management';
import { createLearningPathService } from '@api/services/learning-path/learning-path';

// Nội dung chương trình dùng chung với website để hai nơi không lệch nhau.
import { LINES, STAGES, type Line, type Stage } from '../../website/src/lib/data/vuonai';

const ORG_SITE_NAME = 'vuonai';
const CAPSTONE_ID = 'ket-trai';
const CREATED_VIA = 'dashboard';

const lowerFirst = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

const levelStages = STAGES.filter((stage) => stage.id !== CAPSTONE_ID);
const capstoneStage = STAGES.find((stage) => stage.id === CAPSTONE_ID);

function levelCourseTitle(stage: Stage, line: Line): string {
  return `${stage.tag}: ${stage.name} · ${line.name}`;
}

function levelCourseDescription(stage: Stage, line: Line): string {
  return `${stage.months} của hướng ${line.name}. Ba chủ đề, một Mentor kèm nhóm. Sản phẩm cuối level: ${lowerFirst(stage.product[line.id])}.`;
}

async function findOrgAndAdmin() {
  const [org] = await db.select().from(organization).where(eq(organization.siteName, ORG_SITE_NAME)).limit(1);
  if (!org) {
    throw new Error(`Chưa có tổ chức '${ORG_SITE_NAME}'. Tạo trước bằng db:create-org (xem đầu tệp).`);
  }

  const [admin] = await db
    .select({ profileId: organizationmember.profileId })
    .from(organizationmember)
    .where(and(eq(organizationmember.organizationId, org.id), eq(organizationmember.roleId, ROLE.ADMIN)))
    .limit(1);
  if (!admin?.profileId) {
    throw new Error(`Tổ chức '${ORG_SITE_NAME}' chưa có quản trị viên.`);
  }

  return { org, adminProfileId: admin.profileId };
}

async function findCourseIdByTitle(organizationId: string, title: string): Promise<string | undefined> {
  const [existing] = await db
    .select({ id: course.id })
    .from(course)
    .innerJoin(group, eq(course.groupId, group.id))
    .where(and(eq(group.organizationId, organizationId), eq(course.title, title)))
    .limit(1);

  return existing?.id;
}

async function ensureCourse(params: {
  organizationId: string;
  adminProfileId: string;
  title: string;
  description: string;
  lessonTitles: string[];
}): Promise<string> {
  const existingId = await findCourseIdByTitle(params.organizationId, params.title);
  if (existingId) {
    console.log(`  = ${params.title} (đã có)`);
    return existingId;
  }

  const { course: created } = await createCourse(
    params.adminProfileId,
    {
      title: params.title,
      description: params.description,
      type: 'LIVE_CLASS',
      organizationId: params.organizationId
    },
    CREATED_VIA
  );

  for (const lessonTitle of params.lessonTitles) {
    await createLesson(
      created.id,
      { title: lessonTitle },
      { actorProfileId: params.adminProfileId, createdVia: CREATED_VIA }
    );
  }

  console.log(`  + ${params.title} (${params.lessonTitles.length} bài học)`);
  return created.id;
}

async function ensureLearningPath(params: {
  organizationId: string;
  adminProfileId: string;
  line: Line;
  courseIds: string[];
}) {
  const name = `Hạt giống vườn AI · ${params.line.name}`;
  const [existing] = await db
    .select({ id: learningPath.id })
    .from(learningPath)
    .where(and(eq(learningPath.organizationId, params.organizationId), eq(learningPath.name, name)))
    .limit(1);
  if (existing) {
    console.log(`  = ${name} (đã có)`);
    return;
  }

  const orgRoles = { [params.organizationId]: ROLE.ADMIN };
  const path = await createLearningPathService(
    params.organizationId,
    params.adminProfileId,
    { name, description: `${params.line.promise} ${params.line.requirement}` },
    orgRoles
  );
  await addCoursesToPathService(path.id, { courseIds: params.courseIds }, params.adminProfileId, orgRoles);

  console.log(`  + ${name} (${params.courseIds.length} khóa)`);
}

async function main() {
  const { org, adminProfileId } = await findOrgAndAdmin();
  console.log(`Tổ chức: ${org.name} (${org.id})`);

  console.log('Khóa học:');
  const capstoneCourseId = capstoneStage
    ? await ensureCourse({
        organizationId: org.id,
        adminProfileId,
        title: `${capstoneStage.tag}: ${capstoneStage.name}`,
        description: `${capstoneStage.months}, sau Level 4. ${capstoneStage.topics[LINES[0].id].join('. ')}. Kết thúc bằng buổi trình bày tại Demo Day.`,
        lessonTitles: []
      })
    : undefined;

  const courseIdsByLine = new Map<string, string[]>();
  for (const line of LINES) {
    const courseIds: string[] = [];
    for (const stage of levelStages) {
      courseIds.push(
        await ensureCourse({
          organizationId: org.id,
          adminProfileId,
          title: levelCourseTitle(stage, line),
          description: levelCourseDescription(stage, line),
          lessonTitles: stage.topics[line.id]
        })
      );
    }
    if (capstoneCourseId) courseIds.push(capstoneCourseId);
    courseIdsByLine.set(line.id, courseIds);
  }

  console.log('Lộ trình học tập:');
  for (const line of LINES) {
    await ensureLearningPath({
      organizationId: org.id,
      adminProfileId,
      line,
      courseIds: courseIdsByLine.get(line.id) ?? []
    });
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error('seed-vuonai lỗi:', error instanceof Error ? error.message : error);
    process.exit(1);
  });
