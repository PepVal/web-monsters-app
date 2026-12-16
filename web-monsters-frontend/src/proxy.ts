import {
  clerkClient,
  clerkMiddleware,
  createRouteMatcher,
} from '@clerk/nextjs/server';
import { NextRequest, NextResponse } from 'next/server';

// #region Routes Matchers
/** Public routes that don't require authentication*/
const isPublicRoute = createRouteMatcher(['/', '/sign-in(.*)', '/sign-up(.*)']);

/** Clerk + Next internals — skip org/slug logic */
const isInternalRoute = createRouteMatcher([
  '/api(.*)',
  '/trpc(.*)',
  '/__clerk(.*)',
]);

/** Onboarding routes that require the user to complete the onboarding process */
const isOnboardingRoute = createRouteMatcher(['/onboarding(.*)']);

/** /app/... */
const isAppRoute = createRouteMatcher(['/app(.*)']);

// #region helpers
function isOnboardingCompleted(
  metadata: Record<string, unknown> | undefined,
): boolean {
  return metadata?.onboardingCompleted === true;
}

async function getActiveUser(userId: string | null | undefined) {
  if (!userId) return null;
  try {
    const client = await clerkClient();
    return await client.users.getUser(userId);
  } catch {
    return null;
  }
}

function onboardingUrl(req: NextRequest, locale?: string) {
  return new URL(`/onboarding`, req.url);
}

export default clerkMiddleware(async (auth, req) => {
  // 0. Skip internal routes (API, Clerk, tRPC)
  if (isInternalRoute(req)) return NextResponse.next();

  // 1. Public routes
  if (isPublicRoute(req)) {
    return NextResponse.next();
  }
  const { isAuthenticated, userId } = await auth();

  // 1b. Protected routes — require sign-in
  if (!isAuthenticated) {
    await auth.protect();
    return NextResponse.next();
  }

  const activeUser = await getActiveUser(userId);
  const onboardingDone = isOnboardingCompleted(
    activeUser?.publicMetadata as Record<string, unknown>,
  );
  const goingToApp = isAppRoute(req);

  // 4. Admin onboarding route (only while org is not onboarded)
  if (isOnboardingRoute(req)) {
    if (!onboardingDone) {
      return NextResponse.next();
    }
  }

  // 5. App routes — onboarding gate
  if (goingToApp && !onboardingDone) {
    return NextResponse.redirect(onboardingUrl(req));
  }

  // 6. User trying to open onboarding directly but already onboarded
  if (isOnboardingRoute(req) && onboardingDone) {
    return NextResponse.redirect(new URL(`/app`, req.url));
  }

  // 7. Any other authenticated route — pass through
  return NextResponse.next();
});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for Clerk's auto-proxy path
    '/__clerk/:path*',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
};
