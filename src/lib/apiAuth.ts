import { NextRequest } from 'next/server';

// Helper to get user ID from request cookie
export function getUserIdFromRequest(request: NextRequest): string | null {
  try {
    const sessionCookie = request.cookies.get('vocab_session');
    if (!sessionCookie) return null;
    
    const session = JSON.parse(decodeURIComponent(sessionCookie.value));
    
    // Check if session expired
    if (new Date(session.expires_at) < new Date()) {
      return null;
    }
    
    return session.user.id;
  } catch {
    return null;
  }
}

// Helper to require authentication
export function requireAuth(request: NextRequest): string {
  const userId = getUserIdFromRequest(request);
  if (!userId) {
    throw new Error('Unauthorized');
  }
  return userId;
}
