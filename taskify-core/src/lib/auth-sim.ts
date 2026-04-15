import { headers } from 'next/headers';

/**
 * Simulations-only auth helper.
 * Extracts the user ID from the 'x-user-id' header.
 * In a real app, this would verify a JWT or session cookie.
 */
export async function getSimulatedUser() {
  const headersList = await headers();
  const userId = headersList.get('x-user-id');
  
  if (!userId) {
    return null;
  }

  return userId;
}

/**
 * Requirements-only auth guard.
 * Throws 401 if user is not set.
 */
export async function requireSimulatedUser() {
  const userId = await getSimulatedUser();
  if (!userId) {
    throw new Error('Unauthorized: No x-user-id header provided');
  }
  return userId;
}
