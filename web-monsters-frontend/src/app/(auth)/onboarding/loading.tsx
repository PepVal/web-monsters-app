import { Calendar } from 'lucide-react';

export default function OnboardingLoading() {
  return (
    <div className="h-screen w-full flex flex-col items-center justify-center gap-2">
      <div className="flex items-center justify-center gap-2 bg-blue-500 rounded-md p-2 animate-bounce">
        <Calendar size={40} color="white" />
      </div>
      <h1 className="text-4xl font-bold text-center">Web Monsters</h1>
      <p className="text-sm text-gray-500 text-center">
        Loading your onboarding...
      </p>
    </div>
  );
}
