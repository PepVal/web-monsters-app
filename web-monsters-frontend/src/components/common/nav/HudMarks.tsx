import { cn } from '@/lib/utils';

export function Emblem({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground',
        className,
      )}
    >
      <svg
        viewBox="0 0 24 24"
        className="size-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M7 10c0-3.5 1.6-5.5 2.6-6.2.8 1.8 1.6 2.7 2.4 2.7s1.6-.9 2.4-2.7C15.4 4.5 17 6.5 17 10c0 4.2-2.2 7.5-5 7.5S7 14.2 7 10z" />
        <path d="M5.2 9.2C3.6 8.4 3.2 6.2 4 5.2c1.6.2 2.2 1.8 1.2 4M18.8 9.2c1.6-.8 2-3 1.2-4-.8.2-2 1.8-1.2 4" />
        <circle cx="9.5" cy="10.5" r="0.7" fill="currentColor" stroke="none" />
        <circle cx="14.5" cy="10.5" r="0.7" fill="currentColor" stroke="none" />
      </svg>
      <span className="sr-only">Web Monsters</span>
    </div>
  );
}

export function PlayerPortrait({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-[10px] font-semibold tracking-wide text-primary-foreground',
        className,
      )}
      aria-hidden
    >
      WM
    </div>
  );
}
