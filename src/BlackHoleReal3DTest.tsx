import React from 'react';
import {ThreeCanvas} from '@remotion/three';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';

const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const stars = Array.from({length: 170}, (_, i) => {
  const a = i * 2.399963;
  const r = 4.5 + ((i * 37) % 100) / 100 * 8;
  return {position: [Math.cos(a) * r, Math.sin(a * 1.31) * r * 1.45, Math.sin(a) * r] as [number, number, number], size: 0.009 + (i % 5) * 0.005};
});

const StarField: React.FC<{frame: number}> = ({frame}) => (
  <>
    {stars.map((s, i) => (
      <mesh key={i} position={s.position} scale={s.size}>
        <sphereGeometry args={[1, 6, 6]} />
        <meshBasicMaterial color={i % 13 === 0 ? '#9be7ff' : '#d9e9ff'} transparent opacity={0.45 + 0.35 * Math.sin(frame * 0.035 + i)} />
      </mesh>
    ))}
  </>
);

const AccretionDisk: React.FC<{frame: number}> = ({frame}) => {
  const spin = frame * 0.012;
  return (
    <group rotation={[0.58, 0, spin]}>
      <mesh>
        <torusGeometry args={[2.18, 0.24, 24, 220]} />
        <meshBasicMaterial color="#ff6b25" transparent opacity={0.22} side={2} />
      </mesh>
      <mesh>
        <torusGeometry args={[2.12, 0.12, 20, 220]} />
        <meshBasicMaterial color="#ff762e" transparent opacity={0.92} side={2} />
      </mesh>
      <mesh>
        <torusGeometry args={[1.78, 0.065, 16, 200]} />
        <meshBasicMaterial color="#fff0c5" transparent opacity={0.98} side={2} />
      </mesh>
      <mesh>
        <torusGeometry args={[2.52, 0.045, 12, 220]} />
        <meshBasicMaterial color="#38c8ff" transparent opacity={0.82} side={2} />
      </mesh>
      <mesh rotation={[0.04, 0, -spin * 1.7]}>
        <torusGeometry args={[2.82, 0.018, 8, 220]} />
        <meshBasicMaterial color="#b3efff" transparent opacity={0.48} />
      </mesh>
      <mesh rotation={[0, 0, spin * 1.4]}>
        <torusGeometry args={[1.48, 0.025, 8, 180]} />
        <meshBasicMaterial color="#ffb36b" transparent opacity={0.78} />
      </mesh>
    </group>
  );
};

export const BlackHoleReal3DTest: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const cameraZ = interpolate(frame, [0, 239], [10.8, 8.0], clamp);
  const cameraX = interpolate(frame, [0, 239], [-0.16, 0.14], clamp);
  const glow = interpolate(frame, [0, 90, 180, 239], [1.1, 1.7, 2.3, 2.0], clamp);

  return (
    <div style={{width: '100%', height: '100%', background: '#02040a'}}>
      <ThreeCanvas
        width={width}
        height={height}
        camera={{position: [cameraX, 0.08, cameraZ], fov: 38, near: 0.1, far: 100}}
        gl={{antialias: true, alpha: false, powerPreference: 'high-performance'}}
        dpr={1}
        style={{width: '100%', height: '100%', background: '#02040a'}}
      >
        <color attach="background" args={['#02040a']} />
        <fog attach="fog" args={['#02040a', 12, 25]} />
        <ambientLight intensity={0.3} />
        <pointLight position={[0, 3.2, 4]} intensity={glow * 4} color="#ff9a57" distance={13} />
        <pointLight position={[-4, -2, -3]} intensity={2.8} color="#35bfff" distance={14} />
        <StarField frame={frame} />
        <group rotation={[0.02, frame * 0.002, 0]}>
          <AccretionDisk frame={frame} />
          <mesh scale={1.08}>
            <sphereGeometry args={[1, 64, 64]} />
            <meshBasicMaterial color="#000000" />
          </mesh>
          <mesh rotation={[0.58, 0, 0]}>
            <torusGeometry args={[1.12, 0.035, 16, 180]} />
            <meshBasicMaterial color="#e6faff" transparent opacity={0.95} />
          </mesh>
          <mesh scale={1.12}>
            <sphereGeometry args={[0.97, 48, 48]} />
            <meshBasicMaterial color="#000000" />
          </mesh>
        </group>
      </ThreeCanvas>
      <div style={{position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(ellipse at 50% 50%, transparent 28%, rgba(0,0,0,0.14) 67%, rgba(0,0,0,0.68) 100%)'}} />
    </div>
  );
};
