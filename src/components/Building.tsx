import { useRef, useMemo } from 'react';
import { useSpring, animated, useSpringValue } from '@react-spring/three';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { BuildingData } from '../types';
import { useCityStore } from '../store/useCityStore';

interface BuildingProps {
  data: BuildingData;
}

export function Building({ data }: BuildingProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const edgesRef = useRef<THREE.LineSegments>(null);
  const windowsRef = useRef<THREE.InstancedMesh>(null);

  const isNight = useCityStore((state) => state.isNight);
  const selectedBuilding = useCityStore((state) => state.selectedBuilding);
  const hoveredBuildingId = useCityStore((state) => state.hoveredBuildingId);
  const setSelectedBuilding = useCityStore((state) => state.setSelectedBuilding);
  const setHoveredBuildingId = useCityStore((state) => state.setHoveredBuildingId);

  const isSelected = selectedBuilding?.id === data.id;
  const isHovered = hoveredBuildingId === data.id;

  const { scaleY, color, emissive, emissiveIntensity } = useSpring({
    scaleY: isSelected ? 1.03 : isHovered ? 1.015 : 1,
    color: isNight ? data.nightColor : data.color,
    emissive: isNight ? data.nightColor : (isSelected ? '#ffffff' : isHovered ? '#ffffff' : '#000000'),
    emissiveIntensity: isNight ? 0.4 : (isSelected ? 0.15 : isHovered ? 0.08 : 0),
    config: { duration: 200 },
  });

  const { riseY } = useSpring({
    riseY: 1,
    from: { riseY: 0 },
    delay: data.delay * 1000,
    config: {
      tension: 120,
      friction: 14,
      mass: 0.8,
    },
  });

  const finalScaleY = useSpringValue(1, { config: { duration: 0 } });

  useFrame(() => {
    const rise = riseY.get() as number;
    const scale = scaleY.get() as number;
    finalScaleY.set(rise * scale);
  });

  const windowPositions = useMemo(() => {
    const positions: [number, number, number][] = [];
    const [w, h, d] = data.size;
    const windowSize = 0.25;
    const windowSpacing = 0.6;

    for (let y = 1; y < h - 1; y += windowSpacing) {
      for (let x = -w / 2 + 0.3; x < w / 2 - 0.3; x += windowSpacing) {
        positions.push([x, y, d / 2 + 0.01]);
        positions.push([x, y, -d / 2 - 0.01]);
      }
      for (let z = -d / 2 + 0.3; z < d / 2 - 0.3; z += windowSpacing) {
        positions.push([w / 2 + 0.01, y, z]);
        positions.push([-w / 2 - 0.01, y, z]);
      }
    }
    return positions;
  }, [data.size]);

  const windowDummy = useMemo(() => new THREE.Object3D(), []);
  const windowColor = useMemo(() => new THREE.Color(), []);

  return (
    <group position={data.position}>
      <animated.mesh
        ref={meshRef}
        scale-x={1}
        scale-z={1}
        scale-y={finalScaleY}
        castShadow
        receiveShadow
        onClick={(e) => {
          e.stopPropagation();
          setSelectedBuilding(isSelected ? null : data);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHoveredBuildingId(data.id);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHoveredBuildingId(null);
          document.body.style.cursor = 'auto';
        }}
      >
        <boxGeometry args={data.size} />
        <animated.meshStandardMaterial
          color={color}
          emissive={emissive}
          emissiveIntensity={emissiveIntensity}
          roughness={0.7}
          metalness={0.1}
        />
      </animated.mesh>

      <animated.mesh
        scale-x={1}
        scale-z={1}
        scale-y={riseY}
      >
        <boxGeometry args={[data.size[0] * 1.02, data.size[1] * 1.02, data.size[2] * 1.02]} />
        <meshBasicMaterial
          color={isSelected ? '#ffffff' : '#000000'}
          transparent
          opacity={isSelected ? 0.15 : 0}
          side={THREE.BackSide}
        />
      </animated.mesh>

      {isNight && (
        <instancedMesh
          ref={windowsRef}
          args={[undefined, undefined, windowPositions.length]}
        >
          <planeGeometry args={[0.2, 0.3]} />
          <meshBasicMaterial color="#FFE4B5" transparent opacity={0.9} />
          {windowPositions.map((pos, i) => {
            windowDummy.position.set(pos[0], pos[1], pos[2]);
            windowDummy.lookAt(pos[0] + (Math.abs(pos[2]) > Math.abs(pos[0]) ? 0 : Math.sign(pos[0])), pos[1], pos[2] + (Math.abs(pos[2]) > Math.abs(pos[0]) ? Math.sign(pos[2]) : 0));
            windowDummy.updateMatrix();
            windowsRef.current?.setMatrixAt(i, windowDummy.matrix);
            const brightness = 0.6 + Math.random() * 0.4;
            windowColor.setHSL(0.12, 0.8, 0.7 * brightness);
            windowsRef.current?.setColorAt(i, windowColor);
            return null;
          })}
        </instancedMesh>
      )}

      <lineSegments ref={edgesRef}>
        <edgesGeometry args={[new THREE.BoxGeometry(...data.size)]} />
        <lineBasicMaterial
          color={isSelected ? '#ffffff' : isHovered ? '#ffffff' : (isNight ? '#2a2a3a' : '#1a1a1a')}
          transparent
          opacity={isSelected ? 1 : isHovered ? 0.6 : 0.3}
        />
      </lineSegments>
    </group>
  );
}
