import { auth } from '@clerk/nextjs/server';
import { redirect, RedirectType } from 'next/navigation';

import OnboardingForm from '@/components/onboarding/OnboardingForm';

export default async function OnboardingPage() {
  const { isAuthenticated, userId } = await auth();
  // check if the user is authenticated and has a userId
  if (!isAuthenticated || !userId) {
    redirect('/sign-in', RedirectType.replace);
  }

  return <OnboardingForm />;
}
