import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useRef } from 'react';

/**
 * CameraController - Track-based forward/backward movement
 * W/ArrowUp → forward, S/ArrowDown → backward, Mouse wheel → forward/back
 * Movement only along Z-axis, no rotation or free roaming
 */
export default function CameraController() {
    const { camera } = useThree();
    const velocityRef = useRef(0);
    const targetZRef = useRef(5); // Starting position
    const keysPressed = useRef({ forward: false, backward: false });

    useEffect(() => {
        // Keyboard controls
        const handleKeyDown = (e) => {
            if (e.key === 'w' || e.key === 'W' || e.key === 'ArrowUp') {
                keysPressed.current.forward = true;
            }
            if (e.key === 's' || e.key === 'S' || e.key === 'ArrowDown') {
                keysPressed.current.backward = true;
            }
        };

        const handleKeyUp = (e) => {
            if (e.key === 'w' || e.key === 'W' || e.key === 'ArrowUp') {
                keysPressed.current.forward = false;
            }
            if (e.key === 's' || e.key === 'S' || e.key === 'ArrowDown') {
                keysPressed.current.backward = false;
            }
        };

        // Mouse wheel control
        const handleWheel = (e) => {
            e.preventDefault();
            const delta = e.deltaY * 0.01; // Scale wheel input
            targetZRef.current += delta;
            // Clamp immediately
            targetZRef.current = Math.max(-10, Math.min(15, targetZRef.current));
        };

        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('keyup', handleKeyUp);
        window.addEventListener('wheel', handleWheel, { passive: false });

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('keyup', handleKeyUp);
            window.removeEventListener('wheel', handleWheel);
        };
    }, []);

    // Animation loop - smooth movement
    useFrame((state, delta) => {
        // Calculate acceleration based on input
        const acceleration = 0.15;
        const deceleration = 0.92; // Smooth deceleration

        if (keysPressed.current.forward) {
            velocityRef.current -= acceleration;
        } else if (keysPressed.current.backward) {
            velocityRef.current += acceleration;
        } else {
            // Decelerate when no input
            velocityRef.current *= deceleration;
        }

        // Clamp velocity
        const maxVelocity = 0.3;
        velocityRef.current = Math.max(-maxVelocity, Math.min(maxVelocity, velocityRef.current));

        // Update target position
        targetZRef.current += velocityRef.current;

        // Clamp Z position range (track bounds)
        targetZRef.current = Math.max(-10, Math.min(15, targetZRef.current));

        // Smooth camera position (lerp)
        camera.position.z += (targetZRef.current - camera.position.z) * 0.1;
    });

    return null;
}
