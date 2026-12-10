'use client';

import { useEffect } from 'react';
import { LoopOnce, LoopRepeat, type AnimationAction } from 'three';

export type PetClip = 'Idle' | 'Jump' | 'Trick';

export function usePetClip(
  actions: Record<string, AnimationAction | null | undefined>,
  clip: PetClip,
) {
  const action = actions[clip] ?? actions.Idle ?? null;

  useEffect(() => {
    if (!action) return;

    action.reset();
    action.setLoop(clip === 'Idle' ? LoopRepeat : LoopOnce, clip === 'Idle' ? Infinity : 1);
    action.clampWhenFinished = clip !== 'Idle';
    action.fadeIn(0.15).play();

    return () => {
      action.fadeOut(0.15);
    };
  }, [action, clip]);
}
