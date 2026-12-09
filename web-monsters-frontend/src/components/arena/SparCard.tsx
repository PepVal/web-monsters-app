'use client';

import { Swords } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';

import { arenaRecord, companion } from '../companion/data';

export function SparCard() {
  const [result, setResult] = useState<string | null>(null);

  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-lg bg-muted/70 px-3 py-3">
          <p className="text-xs text-muted-foreground">You</p>
          <p className="mt-1 text-sm font-medium">
            {companion.name}, Lv. {companion.level}
          </p>
        </div>
        <div className="rounded-lg bg-muted/70 px-3 py-3">
          <p className="text-xs text-muted-foreground">Rival</p>
          <p className="mt-1 text-sm font-medium">
            {arenaRecord.rival}, Lv. {arenaRecord.rivalLevel}
          </p>
        </div>
      </div>
      <p className="text-sm text-muted-foreground">Stakes: Bond +2</p>
      {result ? (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-medium">{result}</p>
          <Button variant="outline" onClick={() => setResult(null)}>
            Spar again
          </Button>
        </div>
      ) : (
        <Button size="lg" className="w-full sm:w-auto" onClick={() => setResult(`${companion.name} wins the spar.`)}>
          <Swords />
          Start spar
        </Button>
      )}
    </div>
  );
}
