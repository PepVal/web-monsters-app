import { PawPrint } from 'lucide-react';

import { cn } from '@/lib/utils';

interface IAppLogoProps {
  className?: string;
  iconClassName?: string;
}

export const AppLogo = ({ className, iconClassName }: IAppLogoProps) => {
  return (
    <header
      className={cn(
        'bg-secondary rounded-xl p-2 text-white border-2 border-b-4 border-secondary-lip',
        className,
      )}
    >
      <PawPrint className={cn('size-5', iconClassName)} strokeWidth={2} />
    </header>
  );
};

export function PlayerPortrait({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'select-none flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary font-semibold text-sm tracking-wide text-secondary-foreground border-2 border-secondary-lip',
        className,
      )}
      aria-hidden
    >
      WM
    </div>
  );
}
