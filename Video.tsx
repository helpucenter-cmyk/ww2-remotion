import {AbsoluteFill, Series, interpolate, useCurrentFrame, useVideoConfig, spring} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {SCENES, SCENE_FRAMES, SceneData} from './scenes';
import {Cube} from './Cube';
import {Props} from './Props';

export const TOTAL_FRAMES = SCENES.length * SCENE_FRAMES;

const FONT = "'Trebuchet MS', 'Segoe UI', sans-serif";
const PX_PER_UNIT = 110; // camera z=9, fov 40 on a 720px-tall frame

const SceneView: React.FC<{d: SceneData}> = ({d}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const enter = spring({frame, fps, config: {damping: 12}});
  const fade = interpolate(frame, [0, 8, SCENE_FRAMES - 10, SCENE_FRAMES], [0, 1, 1, 0]);
  const capIn = interpolate(frame, [12, 32], [0, 1], {extrapolateRight: 'clamp'});
  const jokeIn = interpolate(frame, [75, 90], [0, 1], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{background: d.bg, opacity: fade, fontFamily: FONT}}>
      <ThreeCanvas width={width} height={height} camera={{position: [0, 1.2, 9], fov: 40}}>
        <ambientLight intensity={0.9} />
        <directionalLight position={[5, 8, 6]} intensity={1.3} />
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.62, 0]}>
          <planeGeometry args={[30, 12]} />
          <meshStandardMaterial color="#000000" opacity={0.25} transparent />
        </mesh>
        <group scale={enter}>
          {d.buddies.map((b, i) => (
            <Cube key={b.label} {...b} seed={i} still={d.serious} />
          ))}
        </group>
        <Props effect={d.effect} />
      </ThreeCanvas>

      {d.buddies.map((b) => (
        <div
          key={b.label}
          style={{
            position: 'absolute',
            left: width / 2 + b.x * PX_PER_UNIT,
            top: 440,
            transform: 'translateX(-50%)',
            color: '#fff',
            fontWeight: 700,
            fontSize: 24,
            textShadow: '0 2px 6px rgba(0,0,0,.6)',
            opacity: enter,
          }}
        >
          {b.label}
        </div>
      ))}

      <div style={{position: 'absolute', top: 36, left: 56, color: '#fff'}}>
        <div style={{fontSize: 92, fontWeight: 900, lineHeight: 1, letterSpacing: -2}}>{d.year}</div>
        <div style={{fontSize: 44, fontWeight: 700, color: d.serious ? '#ddd' : '#ffd23f'}}>{d.title}</div>
      </div>

      <div style={{position: 'absolute', left: 56, right: 56, bottom: 36, color: '#fff'}}>
        <div style={{fontSize: 30, lineHeight: 1.3, maxWidth: 1000, opacity: capIn}}>{d.caption}</div>
        {d.joke && (
          <div
            style={{
              marginTop: 14,
              display: 'inline-block',
              background: '#ffd23f',
              color: '#1b1b1b',
              fontWeight: 800,
              fontSize: 28,
              padding: '8px 18px',
              borderRadius: 14,
              opacity: jokeIn,
              transform: `translateY(${(1 - jokeIn) * 16}px) rotate(-1deg)`,
            }}
          >
            {d.joke}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

export const Video: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <Series>
      {SCENES.map((d) => (
        <Series.Sequence key={d.year} durationInFrames={SCENE_FRAMES}>
          <SceneView d={d} />
        </Series.Sequence>
      ))}
    </Series>
  </AbsoluteFill>
);
