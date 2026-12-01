import {useCurrentFrame} from 'remotion';
import type {Mood} from './scenes';

const BROW: Record<Mood, number> = {worried: 0.45, angry: -0.45, smug: 0.1, calm: 0};

// Low-poly look: few segments everywhere + flatShading so every facet shows.
const M: React.FC<{color: string}> = ({color}) => <meshStandardMaterial color={color} flatShading />;

export const Cube: React.FC<{
  x: number;
  color: string;
  mood: Mood;
  seed: number;
  still?: boolean;
}> = ({x, color, mood, seed, still}) => {
  const frame = useCurrentFrame();
  const t = frame / 8 + seed * 1.7;
  const bob = still ? 0 : Math.abs(Math.sin(t)) * 0.25;
  const wobble = still ? 0 : Math.sin(t * 0.8) * (mood === 'worried' ? 0.1 : 0.04);
  const swing = still ? 0 : Math.sin(t) * (mood === 'angry' ? 0.9 : 0.35);
  const a = BROW[mood];
  const mouthW = mood === 'smug' ? 0.5 : 0.25;

  return (
    <group position={[x, bob, 0]} rotation={[0, 0, wobble]}>
      {/* body: 6-sided prism */}
      <mesh position={[0, -0.2, 0]} rotation={[0, Math.PI / 6, 0]}>
        <cylinderGeometry args={[0.65, 0.8, 0.8, 6]} />
        <M color={color} />
      </mesh>
      {/* belt */}
      <mesh position={[0, -0.25, 0]} rotation={[0, Math.PI / 6, 0]}>
        <cylinderGeometry args={[0.73, 0.76, 0.12, 6]} />
        <M color="#2b2b2b" />
      </mesh>
      {/* feet */}
      {[-0.3, 0.3].map((fx) => (
        <mesh key={fx} position={[fx, -0.6, 0.12]}>
          <boxGeometry args={[0.4, 0.2, 0.55]} />
          <M color="#2b2b2b" />
        </mesh>
      ))}
      {/* arms: 4-sided cones */}
      {[-1, 1].map((s) => (
        <mesh
          key={s}
          position={[s * 0.88, -0.15, 0]}
          rotation={[0, Math.PI / 4, s * (Math.PI + 0.5 + s * swing * (s === 1 ? 1 : -1) * 0.5)]}
        >
          <coneGeometry args={[0.16, 0.7, 4]} />
          <M color={color} />
        </mesh>
      ))}
      {/* head: 20-face icosahedron */}
      <group position={[0, 0.55, 0]}>
        <mesh>
          <icosahedronGeometry args={[0.6, 0]} />
          <M color="#ffd9b8" />
        </mesh>
        {/* hat/crest in the country colour */}
        <mesh position={[0, 0.62, 0]}>
          <coneGeometry args={[0.32, 0.4, 5]} />
          <M color={color} />
        </mesh>
        {[-0.25, 0.25].map((ex, i) => (
          <group key={ex} position={[ex, 0.1, 0.5]}>
            <mesh>
              <sphereGeometry args={[0.15, 6, 4]} />
              <M color="#ffffff" />
            </mesh>
            <mesh position={[Math.sin(frame / 20) * 0.03, 0, 0.12]}>
              <sphereGeometry args={[0.07, 5, 4]} />
              <M color="#111111" />
            </mesh>
            <mesh position={[0, 0.23, 0.02]} rotation={[0, 0, i === 0 ? a : -a]}>
              <boxGeometry args={[0.3, 0.06, 0.05]} />
              <M color="#222222" />
            </mesh>
          </group>
        ))}
        <mesh position={[0, -0.2, 0.56]}>
          <boxGeometry args={[mouthW, 0.07, 0.05]} />
          <M color="#222222" />
        </mesh>
        {/* nose */}
        <mesh position={[0, -0.02, 0.6]} rotation={[Math.PI / 2, 0, 0]}>
          <coneGeometry args={[0.08, 0.14, 4]} />
          <M color="#f0b48a" />
        </mesh>
        {mood === 'worried' && !still && (
          <mesh position={[0.55, 0.35 - ((frame % 30) / 30) * 0.5, 0.2]}>
            <octahedronGeometry args={[0.09, 0]} />
            <M color="#6ec6ff" />
          </mesh>
        )}
      </group>
    </group>
  );
};
