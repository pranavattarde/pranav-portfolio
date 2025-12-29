import { useState, useEffect } from 'react';

/**
 * usePerformanceCheck - Detects if device can handle 3D scene
 * Simplified: Just checks WebGL support
 */
export default function usePerformanceCheck() {
    const [canRender3D, setCanRender3D] = useState(null);

    useEffect(() => {
        // Check WebGL support
        const canvas = document.createElement('canvas');
        const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');

        if (!gl) {
            setCanRender3D(false);
            return;
        }

        // Device supports WebGL - assume capable
        setCanRender3D(true);
    }, []);

    return canRender3D;
}
