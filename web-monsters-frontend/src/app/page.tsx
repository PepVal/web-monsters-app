import { ArrowRightIcon, FireExtinguisher, UtensilsIcon } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import ModalsDemo from '@/components/demo/ModalsDemo';

const paletteGroups = [
  {
    title: 'Game',
    swatches: [
      { name: 'primary-lip', className: 'bg-primary-lip' },
      { name: 'secondary-lip', className: 'bg-secondary-lip' },
      { name: 'tertiary-lip', className: 'bg-tertiary-lip' },
      { name: 'neutral-lip', className: 'bg-neutral-lip' },
      { name: 'xp-fill', className: 'bg-xp-fill' },
      { name: 'streak-fill', className: 'bg-streak-fill' },
      { name: 'vitality-fill', className: 'bg-vitality-fill' },
    ],
  },
  {
    title: 'Primary',
    swatches: [
      { name: 'primary', className: 'bg-primary' },
      { name: 'primary-foreground', className: 'bg-primary-foreground' },
      { name: 'primary-container', className: 'bg-primary-container' },
      { name: 'on-primary-container', className: 'bg-on-primary-container' },
    ],
  },
  {
    title: 'Secondary',
    swatches: [
      { name: 'secondary', className: 'bg-secondary' },
      { name: 'secondary-foreground', className: 'bg-secondary-foreground' },
      { name: 'secondary-container', className: 'bg-secondary-container' },
      {
        name: 'on-secondary-container',
        className: 'bg-on-secondary-container',
      },
    ],
  },
  {
    title: 'Tertiary',
    swatches: [
      { name: 'tertiary', className: 'bg-tertiary' },
      { name: 'on-tertiary', className: 'bg-on-tertiary' },
      { name: 'tertiary-container', className: 'bg-tertiary-container' },
      { name: 'on-tertiary-container', className: 'bg-on-tertiary-container' },
    ],
  },
  {
    title: 'Error',
    swatches: [
      { name: 'destructive', className: 'bg-destructive' },
      {
        name: 'destructive-foreground',
        className: 'bg-destructive-foreground',
      },
      { name: 'error-container', className: 'bg-error-container' },
      { name: 'on-error-container', className: 'bg-on-error-container' },
    ],
  },
  {
    title: 'Surfaces',
    swatches: [
      { name: 'background', className: 'bg-background' },
      { name: 'foreground', className: 'bg-foreground' },
      { name: 'surface', className: 'bg-surface' },
      { name: 'surface-dim', className: 'bg-surface-dim' },
      { name: 'surface-bright', className: 'bg-surface-bright' },
      {
        name: 'surface-container-lowest',
        className: 'bg-surface-container-lowest',
      },
      { name: 'surface-container-low', className: 'bg-surface-container-low' },
      { name: 'surface-container', className: 'bg-surface-container' },
      {
        name: 'surface-container-high',
        className: 'bg-surface-container-high',
      },
      {
        name: 'surface-container-highest',
        className: 'bg-surface-container-highest',
      },
      { name: 'surface-variant', className: 'bg-surface-variant' },
      { name: 'muted', className: 'bg-muted' },
      { name: 'muted-foreground', className: 'bg-muted-foreground' },
      { name: 'card', className: 'bg-card' },
      { name: 'popover', className: 'bg-popover' },
      { name: 'accent', className: 'bg-accent' },
    ],
  },
  {
    title: 'Outline and inverse',
    swatches: [
      { name: 'border', className: 'bg-border' },
      { name: 'input', className: 'bg-input' },
      { name: 'outline', className: 'bg-outline' },
      { name: 'ring', className: 'bg-ring' },
      { name: 'inverse-surface', className: 'bg-inverse-surface' },
      { name: 'inverse-on-surface', className: 'bg-inverse-on-surface' },
      { name: 'inverse-primary', className: 'bg-inverse-primary' },
    ],
  },
] as const;

const typeGroups = [
  {
    title: 'Archivo',
    styles: [
      {
        name: 'display-lg',
        sample: 'Hello, explorer',
        meta: '36 / 700 / 44 · -0.5',
        className:
          'font-heading text-[36px] leading-[44px] font-bold tracking-[-0.5px]',
      },
      {
        name: 'display-lg-mobile',
        sample: 'Hello, explorer',
        meta: '28 / 700 / 34 · -0.25',
        className:
          'font-heading text-[28px] leading-[34px] font-bold tracking-[-0.25px]',
      },
      {
        name: 'headline-lg',
        sample: "Today's quests",
        meta: '24 / 700 / 30 · -0.25',
        className:
          'font-heading text-[24px] leading-[30px] font-bold tracking-[-0.25px]',
      },
      {
        name: 'headline-md',
        sample: 'Companion',
        meta: '20 / 700 / 26 · -0.1',
        className:
          'font-heading text-[20px] leading-[26px] font-bold tracking-[-0.1px]',
      },
      {
        name: 'title-md',
        sample: 'Morning training',
        meta: '16 / 600 / 22',
        className: 'font-heading text-[16px] leading-[22px] font-semibold',
      },
    ],
  },
  {
    title: 'Commissioner',
    styles: [
      {
        name: 'body-lg',
        sample: 'Bicho is at camp. Day 12 of the streak.',
        meta: '16 / 500 / 24',
        className: 'font-sans text-[16px] leading-[24px] font-medium',
      },
      {
        name: 'body-md',
        sample: 'Ready for a match.',
        meta: '14 / 500 / 20',
        className: 'font-sans text-[14px] leading-[20px] font-medium',
      },
      {
        name: 'body-sm',
        sample: '20 minutes',
        meta: '12 / 500 / 16 · 0.1',
        className:
          'font-sans text-[12px] leading-[16px] font-medium tracking-[0.1px]',
      },
      {
        name: 'label-lg',
        sample: 'Fight',
        meta: '15 / 700 / 20 · 0.1',
        className:
          'font-sans text-[15px] leading-[20px] font-bold tracking-[0.1px]',
      },
      {
        name: 'label-md',
        sample: 'View pet',
        meta: '13 / 600 / 18 · 0.1',
        className:
          'font-sans text-[13px] leading-[18px] font-semibold tracking-[0.1px]',
      },
      {
        name: 'label-sm',
        sample: 'Lv. 7',
        meta: '11 / 600 / 14 · 0.25',
        className:
          'font-sans text-[11px] leading-[14px] font-semibold tracking-[0.25px]',
      },
    ],
  },
  {
    title: 'Spline Sans Mono',
    styles: [
      {
        name: 'mono-md',
        sample: '1,420 / 2,000 XP',
        meta: '14 / 700 / 18',
        className:
          'font-mono text-[14px] leading-[18px] font-bold tabular-nums',
      },
      {
        name: 'mono-sm',
        sample: '78 / 100',
        meta: '12 / 600 / 16',
        className:
          'font-mono text-[12px] leading-[16px] font-semibold tabular-nums',
      },
    ],
  },
] as const;

function PaletteGrid() {
  return (
    <div className="flex flex-col gap-5">
      {paletteGroups.map((group) => (
        <section key={group.title}>
          <h3 className="mb-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
            {group.title}
          </h3>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {group.swatches.map((swatch) => (
              <div key={swatch.name} className="flex min-w-0 flex-col gap-1.5">
                <div
                  className={`h-14 rounded-lg border border-border ${swatch.className}`}
                />
                <span className="text-xs leading-tight text-foreground">
                  {swatch.name}
                </span>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

const buttonStyles = [
  { key: 'fads', label: 'Claim rewards', disabled: false, icon: null },
  { key: 'fads2', label: 'Claimed', disabled: true, icon: null },
  {
    key: 'fads3',
    label: 'Claim rewards',
    disabled: false,
    icon: <ArrowRightIcon className="size-4" />,
  },
  {
    key: 'fads4',
    label: '',
    disabled: false,
    icon: <ArrowRightIcon className="size-4" />,
  },
] as const;

const typeButtons = [
  {
    variant: undefined, // primary
    styles: buttonStyles,
  },
  {
    variant: 'secondary',
    styles: buttonStyles,
  },
  {
    variant: 'tertiary',
    styles: buttonStyles,
  },
  {
    variant: 'ghost',
    styles: buttonStyles,
  },
  {
    variant: 'destructive',
    styles: buttonStyles,
  },
  {
    variant: 'link',
    styles: buttonStyles,
  },
  {
    variant: 'outline',
    styles: buttonStyles,
  },
] as const;

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col gap-4 p-4">
      <Link href="/app">Home</Link>
      <h1>Components overview</h1>
      <div>
        <h2 className="mb-2">Palette Colors</h2>
        <div className="grid gap-4 xl:grid-cols-2">
          <div className="rounded-xl border border-border bg-background p-4">
            <h3 className="mb-4 text-sm font-medium">Light</h3>
            <PaletteGrid />
          </div>
          <div className="dark rounded-xl border border-border bg-background p-4 text-foreground">
            <h3 className="mb-4 text-sm font-medium">Dark</h3>
            <PaletteGrid />
          </div>
        </div>
      </div>
      <div>
        <h2 className="mb-2">Fonts and Typography</h2>
        <div className="rounded-xl border border-border bg-background p-4">
          <div className="flex flex-col gap-6">
            {typeGroups.map((group) => (
              <section key={group.title}>
                <h3 className="mb-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  {group.title}
                </h3>
                <div className="flex flex-col">
                  {group.styles.map((style) => (
                    <div
                      key={style.name}
                      className="grid items-baseline gap-1 border-t border-border py-3 sm:grid-cols-[9rem_1fr] sm:gap-4"
                    >
                      <div className="flex flex-col">
                        <span className="text-xs font-medium text-foreground">
                          {style.name}
                        </span>
                        <span className="text-[11px] leading-[14px] text-muted-foreground">
                          {style.meta}
                        </span>
                      </div>
                      <p className={`text-foreground ${style.className}`}>
                        {style.sample}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
      <div>
        <h2 className="mb-2">Buttons</h2>
        <div className="grid grid-cols-5 gap-2">
          <p className="text-xs">Variant</p>
          <p className="text-xs">Default</p>
          <p className="text-xs">Disabled</p>
          <p className="text-xs">With Icon</p>
          <p className="text-xs">Icon</p>
          {typeButtons.map((type, i) => (
            <React.Fragment key={type.variant + '-' + i}>
              <p className="text-sm font-medium">
                {type.variant ?? 'primary/default'}
              </p>
              {type.styles.map((style, j) => (
                <Button
                  key={style.key + '-' + i + '-' + j}
                  variant={type.variant}
                  disabled={style.disabled}
                >
                  {style?.label}
                  {style?.icon && style.icon}
                </Button>
              ))}
            </React.Fragment>
          ))}
        </div>
      </div>
      <div>
        <h2 className="mb-2">Cards</h2>
        <div className="grid grid-cols-3 gap-2">
          <p className="text-xs">Elevated</p>
          <p className="text-xs">Action</p>
          <p className="text-xs">Interactive</p>
          <Card className="w-full max-w-sm">
            <CardHeader>
              <CardTitle>Card Title</CardTitle>
              <CardDescription>
                Enter your email below to login to your account
              </CardDescription>
              <CardAction>
                <Button variant="link">Sign Up</Button>
              </CardAction>
            </CardHeader>
            <CardContent>
              <p>something content here</p>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Fugiat
                ipsum aut impedit iste accusantium!
              </p>
            </CardContent>
          </Card>
          <Card className="w-full max-w-sm">
            <CardHeader>
              <CardTitle>Card Title</CardTitle>
              <CardDescription>
                Enter your email below to login to your account
              </CardDescription>
              <CardAction>
                <Button variant="link">Sign Up</Button>
              </CardAction>
            </CardHeader>
            <CardContent>
              <p>something content here</p>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Fugiat
                ipsum aut impedit iste accusantium!
              </p>
            </CardContent>
            <CardFooter className="flex justify-end">
              <Button>Login</Button>
            </CardFooter>
          </Card>
          <Card>
            <CardContent className="flex-row items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="size-8 rounded-full bg-primary-lip text-white flex items-center justify-center">
                  <UtensilsIcon className="size-4" />
                </div>
                <div>
                  <p className="text-sm font-medium">Feed Bicho</p>
                  <p className="text-xs text-muted-foreground">
                    Breakfast • +25 XP
                  </p>
                </div>
              </div>
              <Button variant="ghost" className="text-secondary">
                Up next
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
      <div>
        <h2 className="mb-2">Badges</h2>
        <div className="flex gap-2">
          <Badge className="bg-tertiary border-tertiary-lip text-tertiary-foreground font-mono">
            <FireExtinguisher className="size-4" /> 12
          </Badge>
          <Badge>Badge</Badge>
          <Badge variant="light">Badge</Badge>
          <Badge variant="secondary">Badge</Badge>
          <Badge variant="destructive">Badge</Badge>
          <Badge variant="outline">Badge</Badge>
          <Badge variant="ghost">Badge</Badge>
          <Badge variant="link">Badge</Badge>
        </div>
      </div>
      <ModalsDemo />
      <div>
        <h2 className="mb-2">Popovers</h2>
        <div className="grid grid-cols-3 gap-2">
          <Button>Base</Button>
          <Button>Align left</Button>
          <Button>Align center</Button>
          <Button>Align end</Button>
        </div>
      </div>
      <div>
        <h2 className="mb-2">Toasts or notifications</h2>
        <div className="grid grid-cols-3 gap-2">
          <Button>Default</Button>
          <Button>Success</Button>
          <Button>Info</Button>
          <Button>Warning</Button>
          <Button>Error</Button>
          <Button>Promise</Button>
        </div>
      </div>
    </main>
  );
}
