import React from 'react';
import {ThreeCanvas} from '@remotion/three';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';

const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const stars = Array.from({length: 150}, (_, i) => {
  const a = i * 2.399963;
  const r = 4.2 + ((i * 37) % 100) / 100 * 7.5;
  return {position: [Math.cos(a) * r, Math.sin(a * 1.31) * r * 1.45, Math.sin(a) * r] as [number, number, number], size: 0.012 + (i % 5) * 0.006};
});

const StarField: React.FC<{frame: number}> = ({frame}) => (
  <>
    {stars.map((s, i) => (
      <mesh key={i} position={s.position} scale={s.size}>
        <sphereGeometry args={[1, 6, 6]} />
        <meshBasicMaterial color={i % 11 === 0 ? '#8edfff' : '#d8e9ff'} transparent opacity={0.48 + 0.28 * Math.sin(frame * 0.035 + i)} />
      </mesh>
    ))}
  </>
);

const AccretionDisk: React.FC<{frame: number}> = ({frame}) => {
  const spin = frame * 0.008;
  return (
    <group rotation={[0.98, 0, -0.12]} rotation-y={spin}>
      <mesh scale={[1, 0.30, 1]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.05, 0.34, 24, 180]} />
        <meshBasicMaterial color="#ff6a24" transparent opacity={0.12} side={2} />
      </mesh>
      <mesh scale={[1, 0.28, 1]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.02, 0.20, 20, 180]} />
        <meshStandardMaterial color="#e95b22" emissive="#ff4a12" emissiveIntensity={2.4} metalness={0.25} roughness={0.3} transparent opacity={0.78} side={2} />
      </mesh>
      <mesh scale={[1, 0.25, 1]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.76, 0.075, 16, 180]} />
        <meshStandardMaterial color="#ffe0a4" emissive="#ffb45e" emissiveIntensity={3.5} roughness={0.22} transparent opacity={0.92} side={2} />
      </mesh>
      <mesh scale={[1, 0.22, 1]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.38, 0.045, 12, 180]} />
        <meshStandardMaterial color="#4fcaff" emissive="#148bd2" emissiveIntensity={2.2} roughness={0.25} transparent opacity={0.68} side={2} />
      </mesh>
      {Array.from({length: 9}, (_, i) => (
        <mesh key={i} rotation={[0, 0, spin * (i % 2 ? 1 : -1) + i * 0.7]} scale={[1, 0.24, 1]}>
          <torusGeometry args={[1.62 + i * 0.105, 0.012 + (i % 3) * 0.008, 6, 140]} />
          <meshBasicMaterial color={i % 3 === 0 ? '#b9f4ff' : '#ff9a55'} transparent opacity={0.45} />
        </mesh>
      ))}
    </group>
  );
};

export const BlackHoleReal3DTest: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const cameraZ = interpolate(frame, [0, 239], [10.5, 7.3], clamp);
  const cameraX = interpolate(frame, [0, 239], [-0.28, 0.22], clamp);
  const glow = interpolate(frame, [0, 90, 180, 239], [1.2, 2.1, 2.8, 2.2], clamp);
  const fade = interpolate(frame, [0, 220, 239], [0.72, 0.72, 0.96], clamp);

  return (
    <div style={{width: '100%', height: '100%', background: '#02040a'}}>
      <ThreeCanvas
        width={width}
        height={height}
        camera={{position: [cameraX, 0.12, cameraZ], fov: 38, near: 0.1, far: 100}}
        gl={{antialias: true, alpha: false, powerPreference: 'high-performance'}}
        dpr={1}
        style={{width: '100%', height: '100%', background: '#02040a'}}
      >
        <color attach="background" args={['#02040a']} />
        <fog attach="fog" args={['#02040a', 11, 24]} />
        <ambientLight intensity={0.34} />
        <pointLight position={[0, 3.2, 4]} intensity={glow * 5} color="#ff9a57" distance={12} />
        <pointLight position={[-4, -2, -3]} intensity={3.2} color="#35bfff" distance={14} />
        <StarField frame={frame} />
        <group rotation={[0.05, frame * 0.002, 0]}>
          <AccretionDisk frame={frame} />
          <mesh scale={1.18}>
            <sphereGeometry args={[0.92, 64, 64]} />
            <meshBasicMaterial color="#000000" />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]} scale={[1, 0.27, 1]}>
            <torusGeometry args={[1.02, 0.045, 16, 180]} />
            <meshBasicMaterial color="#d8f5ff" transparent opacity={0.9} />
          </mesh>
          <mesh scale={1.24}>
            <sphereGeometry args={[0.94, 48, 48]} />
            <meshBasicMaterial color="#000000" />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]} scale={[1, 0.28, 1]}>
            <torusGeometry args={[1.24, 0.018, 8, 180]} />
            <meshBasicMaterial color="#69dfff" transparent opacity={0.5} />
          </mesh>
        </group>
      </ThreeCanvas>
      <div style={{position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(ellipse at 50% 50%, transparent 30%, rgba(0,0,0,0.16) 67%, rgba(0,0,0,0.72) 100%)', opacity: fade}} />
    </div>
  );
};
