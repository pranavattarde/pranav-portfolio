import { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';

/**
 * Station - Geometric marker along the path
 * Shows section title, highlights when camera is near
 */
export default function Station({ position, title, route, onActivate }) {
    const [isNear, setIsNear] = useState(false);
    const frameRef = useRef();

    useFrame(({ camera }) => {
        // Check proximity to camera
        const distance = Math.abs(camera.position.z - position[2]);
        const proximityThreshold = 2.5;

        setIsNear(distance < proximityThreshold);
    });

    // Handle Enter key when near
    useEffect(() => {
        const handleKeyDown = (e) => {
            if ((e.key === 'Enter' || e.key === ' ') && isNear) {
                onActivate(route);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isNear, route, onActivate]);

    return (
        <group position={position}>
            {/* Geometric frame - simple plane */}
            <mesh ref={frameRef}>
                <planeGeometry args={[3, 2]} />
                <meshStandardMaterial
                    color={isNear ? '#C398F1' : '#444444'}
                    transparent
                    opacity={isNear ? 0.3 : 0.15}
                    side={2} // DoubleSide
                />
            </mesh>

            {/* Section title */}
            <Text
                position={[0, 0.3, 0.01]}
                fontSize={0.3}
                color={isNear ? '#FFFFFF' : '#AAAAAA'}
                anchorX="center"
                anchorY="middle"
            >
                {title}
            </Text>

            {/* Hint when near */}
            {isNear && (
                <Text
                    position={[0, -0.4, 0.01]}
                    fontSize={0.12}
                    color="#C398F1"
                    anchorX="center"
                    anchorY="middle"
                >
                    Press Enter to open
                </Text>
            )}
        </group>
    );
}
