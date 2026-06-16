import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { useSpring, animated } from '@react-spring/three';
import * as THREE from 'three';
import { Lighting } from './Lighting';
import { Ground } from './Ground';
import { Buildings } from './Buildings';
import { useCityStore } from '../store/useCityStore';

function Sky() {
  const isNight = useCityStore((state) => state.isNight);
  const { scene } = useThree();

  const { fogColor, fogDensity } = useSpring({
    fogColor: isNight ? '#0a0a1a' : '#87CEEB',
    fogDensity: isNight ? 0.008 : 0.006,
    config: { duration: 1500 },
  });

  useFrame(() => {
    if (scene.fog && 'color' in scene.fog) {
      (scene.fog as THREE.FogExp2).color.set(fogColor.get());
      (scene.fog as THREE.FogExp2).density = fogDensity.get();
    }
  });

  return (
    <>
      <color attach="background" args={[isNight ? '#0a0a1a' : '#87CEEB']} />
      {isNight && <Stars radius={200} depth={80} count={8000} factor={5} saturation={0} fade speed={0.5} />}
    </>
  );
}

function SceneContent() {
  const isNight = useCityStore((state) => state.isNight);
  const setSelectedBuilding = useCityStore((state) => state.setSelectedBuilding);

  return (
    <>
      <Sky />
      <Lighting />
      <Ground />
      <Buildings />
      <OrbitControls
        enableDamping
        dampingFactor={0.05}
        minDistance={15}
        maxDistance={120}
        minPolarAngle={0.1}
        maxPolarAngle={Math.PI / 2.1}
        target={[0, 5, 0]}
      />
      <mesh
        position={[0, -10, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        onClick={() => setSelectedBuilding(null)}
      >
        <planeGeometry args={[500, 500]} />
        <meshBasicMaterial transparent opacity={0} />
      </mesh>
      {isNight && (
        <EffectComposer>
          <Bloom
            luminanceThreshold={0.2}
            luminanceSmoothing={0.9}
            intensity={1.5}
            mipmapBlur
          />
        </EffectComposer>
      )}
    </>
  );
}

export function CityScene() {
  const setSelectedBuilding = useCityStore((state) => state.setSelectedBuilding);

  return (
    <Canvas
      shadows
      camera={{ position: [50, 35, 50], fov: 50, near: 0.1, far: 1000 }}
      gl={{ antialias: true, alpha: false }}
      onPointerMissed={() => setSelectedBuilding(null)}
    >
      <fogExp2 attach="fog" args={['#87CEEB', 0.006]} />
      <SceneContent />
    </Canvas>
  );
}
