import { useRef, useMemo } from 'react';
import { useSpring, animated } from '@react-spring/three';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useCityStore } from '../store/useCityStore';

export function Ground() {
  const isNight = useCityStore((state) => state.isNight);
  const gridRef = useRef<THREE.GridHelper>(null);

  const { groundColor } = useSpring({
    groundColor: isNight ? '#0a0a12' : '#2d4a2d',
    config: { duration: 1500 },
  });

  const currentGridColor = useMemo(
    () => new THREE.Color(isNight ? '#1a1a2e' : '#3a5a3a'),
    [isNight]
  );

  const targetGridColor = useMemo(
    () => new THREE.Color(isNight ? '#1a1a2e' : '#3a5a3a'),
    [isNight]
  );

  useFrame((_, delta) => {
    if (gridRef.current) {
      currentGridColor.lerp(targetGridColor, delta * 2);
      const material = gridRef.current.material as THREE.Material;
      if ('color' in material) {
        (material as THREE.MeshBasicMaterial).color.copy(currentGridColor);
      }
    }
  });

  const roadWidth = 2;
  const roadSpacing = 12;
  const citySize = 72;

  const roads = [];
  for (let i = -citySize / 2; i <= citySize / 2; i += roadSpacing) {
    roads.push(
      <mesh key={`h-${i}`} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, i]} receiveShadow>
        <planeGeometry args={[citySize, roadWidth]} />
        <meshStandardMaterial color={isNight ? '#1a1a1a' : '#333333'} />
      </mesh>
    );
    roads.push(
      <mesh key={`v-${i}`} rotation={[-Math.PI / 2, 0, 0]} position={[i, 0.01, 0]} receiveShadow>
        <planeGeometry args={[roadWidth, citySize]} />
        <meshStandardMaterial color={isNight ? '#1a1a1a' : '#333333'} />
      </mesh>
    );
  }

  return (
    <>
      <animated.mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[citySize, citySize]} />
        <animated.meshStandardMaterial color={groundColor} />
      </animated.mesh>

      {roads}

      <gridHelper
        ref={gridRef}
        args={[citySize, citySize / 2, currentGridColor, currentGridColor]}
        position={[0, 0.02, 0]}
      />

      <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[28, 28.5, 64]} />
        <meshStandardMaterial color={isNight ? '#FFD700' : '#8B7355'} transparent opacity={0.6} />
      </mesh>

      <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[16, 16.3, 64]} />
        <meshStandardMaterial color={isNight ? '#FFD700' : '#8B7355'} transparent opacity={0.6} />
      </mesh>
    </>
  );
}
