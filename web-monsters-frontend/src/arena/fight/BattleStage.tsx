'use client';

import { OrbitControls } from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import { Suspense, useRef } from 'react';
import { MathUtils, type Group } from 'three';

import { PetModel1 } from '@/arena/assets/PetModel1';
import { PetModel2 } from '@/arena/assets/PetModel2';

import type { FighterPose } from './playback';

function Fighter({
  side,
  pose,
}: {
  side: 'you' | 'rival';
  pose: FighterPose;
}) {
  const ref = useRef<Group>(null);
  const homeX = side === 'you' ? -1.55 : 1.55;

  useFrame((_, delta) => {
    const group = ref.current;
    if (!group) return;

    const direction = side === 'you' ? 1 : -1;
    const targetX = homeX + direction * pose.lunge;
    const targetY = pose.down ? -0.55 : pose.defending ? -0.12 : 0;
    group.position.x = MathUtils.damp(group.position.x, targetX, 8, delta);
    group.position.y = MathUtils.damp(group.position.y, targetY, 6, delta);
  });

  return (
    <group
      ref={ref}
      position={[homeX, 0, 0]}
      rotation={[0, side === 'you' ? -0.55 : 0.55, 0]}
      scale={0.85}
    >
      {pose.defending ? (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
          <ringGeometry args={[1.35, 1.8, 48]} />
          <meshBasicMaterial color="#4f46e5" transparent opacity={0.4} />
        </mesh>
      ) : null}
      {side === 'you' ? (
        <PetModel1 clip={pose.clip} flash={pose.flash} />
      ) : (
        <PetModel2 clip={pose.clip} flash={pose.flash} />
      )}
    </group>
  );
}

export default function BattleStage({
  you,
  rival,
}: {
  you: FighterPose;
  rival: FighterPose;
}) {
  return (
    <Canvas className="h-full w-full" camera={{ position: [0, 2.6, 8.2], fov: 42 }}>
      <color attach="background" args={['#f6f5f4']} />
      <ambientLight intensity={0.95} />
      <directionalLight position={[5, 8, 6]} intensity={1.35} />
      <Suspense fallback={null}>
        <Fighter side="you" pose={you} />
        <Fighter side="rival" pose={rival} />
      </Suspense>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
        <circleGeometry args={[4.5, 48]} />
        <meshStandardMaterial color="#e7e5e4" />
      </mesh>
      <OrbitControls
        enablePan={false}
        minDistance={4}
        maxDistance={10}
        maxPolarAngle={Math.PI / 2.15}
        target={[0, 0.8, 0]}
      />
    </Canvas>
  );
}
