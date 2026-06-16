import { useSpring, animated } from '@react-spring/three';
import { useCityStore } from '../store/useCityStore';

export function Lighting() {
  const isNight = useCityStore((state) => state.isNight);

  const { ambientIntensity, directionalIntensity, directionalPosition, directionalColor } = useSpring({
    ambientIntensity: isNight ? 0.15 : 0.5,
    directionalIntensity: isNight ? 0.3 : 1.2,
    directionalPosition: isNight ? [30, 50, 30] : [40, 60, 40],
    directionalColor: isNight ? '#6B7FD7' : '#FFF5E6',
    config: { duration: 1500 },
  });

  return (
    <>
      <animated.ambientLight intensity={ambientIntensity} color={isNight ? '#1a1a2e' : '#ffffff'} />
      <animated.directionalLight
        position={directionalPosition as unknown as [number, number, number]}
        intensity={directionalIntensity}
        color={directionalColor}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={200}
        shadow-camera-left={-60}
        shadow-camera-right={60}
        shadow-camera-top={60}
        shadow-camera-bottom={-60}
      />
      <hemisphereLight
        color={isNight ? '#16213e' : '#87CEEB'}
        groundColor={isNight ? '#0f0f1a' : '#3d5c3d'}
        intensity={isNight ? 0.2 : 0.6}
      />
    </>
  );
}
