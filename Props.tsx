import {interpolate, useCurrentFrame} from 'remotion';
import type {Effect} from './scenes';

const Receipt: React.FC = () => {
  const frame = useCurrentFrame();
  const h = interpolate(frame, [20, 130], [0.2, 4.6], {extrapolateRight: 'clamp'});
  return (
    <group position={[0, 2.8 - h / 2, 0.4]} rotation={[0, Math.sin(frame / 15) * 0.15, 0]}>
      <mesh>
        <boxGeometry args={[1.8, h, 0.05]} />
        <meshStandardMaterial flatShading color="#fffdf5" />
      </mesh>
      {Array.from({length: Math.floor(h * 2.5)}).map((_, i) => (
        <mesh key={i} position={[0, h / 2 - 0.25 - i * 0.4, 0.04]}>
          <boxGeometry args={[1.3 - (i % 3) * 0.25, 0.07, 0.01]} />
          <meshStandardMaterial flatShading color="#555" />
        </mesh>
      ))}
    </group>
  );
};

const Coins: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <>
      {Array.from({length: 24}).map((_, i) => {
        const x = ((i * 37) % 11) - 5.5;
        const y = 5 - ((frame * 0.09 * (1 + (i % 3) * 0.4) + i * 0.7) % 9);
        return (
          <mesh key={i} position={[x, y, 1 + (i % 4) * 0.3]} rotation={[Math.PI / 2, frame * 0.1 + i, 0]}>
            <cylinderGeometry args={[0.25, 0.25, 0.06, 8]} />
            <meshStandardMaterial flatShading color="#f5b82e" metalness={0.6} roughness={0.3} />
          </mesh>
        );
      })}
    </>
  );
};

const Cake: React.FC = () => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [60, 120], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const sx = -0.4 + p * -2.6;
  const sy = -0.3 + Math.sin(p * Math.PI) * 1.2;
  return (
    <>
      <mesh position={[0, -0.3, 0]}>
        <cylinderGeometry args={[1.1, 1.1, 0.6, 8]} />
        <meshStandardMaterial flatShading color="#f2a7c3" />
      </mesh>
      <mesh position={[0, 0.05, 0]}>
        <cylinderGeometry args={[1.12, 1.12, 0.12, 8]} />
        <meshStandardMaterial flatShading color="#fff" />
      </mesh>
      <mesh position={[sx, sy, 0.6]} rotation={[0, 0, p * 2]}>
        <boxGeometry args={[0.6, 0.4, 0.6]} />
        <meshStandardMaterial flatShading color="#ffd6e7" />
      </mesh>
    </>
  );
};

export const Props: React.FC<{effect: Effect}> = ({effect}) => {
  if (effect === 'receipt') return <Receipt />;
  if (effect === 'coins') return <Coins />;
  if (effect === 'cake') return <Cake />;
  return null;
};
