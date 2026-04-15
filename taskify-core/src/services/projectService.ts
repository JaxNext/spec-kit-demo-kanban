import { prisma } from '@/lib/prisma';

/**
 * Fetches all users from the database.
 * Used by the User Picker screen on launch.
 */
export async function getAllUsers() {
  return prisma.user.findMany({
    orderBy: { name: 'asc' },
  });
}

/**
 * Fetches all projects with their member count.
 */
export async function getAllProjects() {
  return prisma.project.findMany({
    orderBy: { name: 'asc' },
    include: {
      _count: { select: { memberships: true } },
    },
  });
}

/**
 * Fetches a single project by slug, including its members and tasks.
 */
export async function getProjectBySlug(slug: string) {
  return prisma.project.findUnique({
    where: { slug },
    include: {
      memberships: {
        include: { user: true },
      },
      tasks: {
        orderBy: { createdAt: 'asc' },
        include: {
          assignee: true,
          comments: {
            include: { author: true },
            orderBy: { createdAt: 'asc' },
          },
        },
      },
    },
  });
}
