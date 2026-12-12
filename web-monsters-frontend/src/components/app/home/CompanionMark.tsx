import { cn } from '@/lib/utils';

export function CompanionMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 160"
      className={cn('h-36 w-auto sm:h-40', className)}
      aria-hidden
    >
      <ellipse cx="100" cy="142" rx="48" ry="8" className="fill-foreground/10" />
      <path d="M64 62c-8-28 18-34 22-8" className="fill-primary" />
      <path d="M136 62c8-28-18-34-22-8" className="fill-primary" />
      <path
        d="M46 96c0-34 24-58 54-58s54 24 54 58c0 30-22 48-54 48s-54-18-54-48z"
        className="fill-primary"
      />
      <ellipse cx="100" cy="108" rx="30" ry="22" className="fill-background" />
      <circle cx="84" cy="88" r="7" className="fill-background" />
      <circle cx="116" cy="88" r="7" className="fill-background" />
      <circle cx="86" cy="89" r="3.5" className="fill-foreground" />
      <circle cx="118" cy="89" r="3.5" className="fill-foreground" />
      <path
        d="M90 104c4 7 16 7 20 0"
        fill="none"
        strokeWidth="2.5"
        strokeLinecap="round"
        className="stroke-foreground"
      />
    </svg>
  );
}
