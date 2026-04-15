import { PrismaClient, Role, TaskStatus, Priority } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

const databaseUrl = process.env.DATABASE_URL;
const pool = new pg.Pool({ connectionString: databaseUrl });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('Seeding Taskify core data...');

  // 1. Create Predefined Users
  const alice = await prisma.user.upsert({
    where: { id: 'user-alice' }, // Using stable IDs for seeding
    update: {},
    create: {
      id: 'user-alice',
      name: 'Alice',
      role: Role.PRODUCT_MANAGER,
    },
  });

  const bob = await prisma.user.upsert({
    where: { id: 'user-bob' },
    update: {},
    create: {
      id: 'user-bob',
      name: 'Bob',
      role: Role.ENGINEER,
    },
  });

  const charlie = await prisma.user.upsert({
    where: { id: 'user-charlie' },
    update: {},
    create: {
      id: 'user-charlie',
      name: 'Charlie',
      role: Role.ENGINEER,
    },
  });

  const dave = await prisma.user.upsert({
    where: { id: 'user-dave' },
    update: {},
    create: {
      id: 'user-dave',
      name: 'Dave',
      role: Role.ENGINEER,
    },
  });

  const eve = await prisma.user.upsert({
    where: { id: 'user-eve' },
    update: {},
    create: {
      id: 'user-eve',
      name: 'Eve',
      role: Role.ENGINEER,
    },
  });

  const users = [alice, bob, charlie, dave, eve];

  // 2. Create Predefined Projects
  const alpha = await prisma.project.upsert({
    where: { slug: 'project-alpha' },
    update: {},
    create: {
      name: 'Project Alpha',
      slug: 'project-alpha',
      description: 'First sample project for testing.',
    },
  });

  const beta = await prisma.project.upsert({
    where: { slug: 'project-beta' },
    update: {},
    create: {
      name: 'Project Beta',
      slug: 'project-beta',
      description: 'Second sample project for testing.',
    },
  });

  const gamma = await prisma.project.upsert({
    where: { slug: 'project-gamma' },
    update: {},
    create: {
      name: 'Project Gamma',
      slug: 'project-gamma',
      description: 'Third sample project for testing.',
    },
  });

  const projects = [alpha, beta, gamma];

  // 3. Create memberships (All users in all projects)
  for (const project of projects) {
    for (const user of users) {
      await prisma.membership.upsert({
        where: {
          userId_projectId: {
            userId: user.id,
            projectId: project.id,
          },
        },
        update: {},
        create: {
          userId: user.id,
          projectId: project.id,
        },
      });
    }
  }

  // 4. Create sample tasks for Project Alpha
  await prisma.task.createMany({
    data: [
      {
        title: 'Initial Setup',
        description: 'Complete project initialization and structure.',
        status: TaskStatus.DONE,
        priority: Priority.HIGH,
        projectId: alpha.id,
        assigneeId: alice.id,
      },
      {
        title: 'Design UI Mockups',
        description: 'Create high-fidelity mockups for the Kanban board.',
        status: TaskStatus.IN_PROGRESS,
        priority: Priority.MEDIUM,
        projectId: alpha.id,
        assigneeId: bob.id,
      },
      {
        title: 'Implement API Endpoints',
        description: 'Develop REST v1 endpoints for task management.',
        status: TaskStatus.TODO,
        priority: Priority.HIGH,
        projectId: alpha.id,
        assigneeId: charlie.id,
      },
      {
        title: 'Task Highlighting Logic',
        description: 'Implement logic to highlight tasks for current user.',
        status: TaskStatus.TODO,
        priority: Priority.MEDIUM,
        projectId: alpha.id,
        assigneeId: dave.id,
      },
    ],
  });

  console.log('Seeding complete.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
