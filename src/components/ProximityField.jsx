import { useEffect, useRef } from "react";

/**
 * Proximity Field Manager
 * Tracks cursor position and updates CSS variables for proximity-based effects
 * Optimized: Only updates via RAF when mouse moves (throttled to 60fps)
 */
export default function ProximityField() {
    const rafIdRef = useRef(null);
    const mouseRef = useRef({ x: 0, y: 0 });
    const isScheduledRef = useRef(false);

    useEffect(() => {
        const updateProximityVariables = () => {
            const { x, y } = mouseRef.current;

            // Normalize cursor position to viewport percentage
            const viewportWidth = window.innerWidth;
            const viewportHeight = window.innerHeight;
            const normalizedX = x / viewportWidth;
            const normalizedY = y / viewportHeight;

            // Set global CSS variables for cursor position
            document.documentElement.style.setProperty("--cursor-x", `${x}px`);
            document.documentElement.style.setProperty("--cursor-y", `${y}px`);
            document.documentElement.style.setProperty("--cursor-x-percent", normalizedX);
            document.documentElement.style.setProperty("--cursor-y-percent", normalizedY);

            // Calculate proximity to center for background effects
            const centerX = viewportWidth / 2;
            const centerY = viewportHeight / 2;
            const distanceFromCenter = Math.sqrt(
                Math.pow(x - centerX, 2) + Math.pow(y - centerY, 2)
            );
            const maxDistance = Math.sqrt(Math.pow(centerX, 2) + Math.pow(centerY, 2));
            const centerProximity = 1 - Math.min(distanceFromCenter / maxDistance, 1);

            document.documentElement.style.setProperty("--center-proximity", centerProximity);

            // Reset flag to allow next update
            isScheduledRef.current = false;
        };

        const handleMouseMove = (e) => {
            mouseRef.current = { x: e.clientX, y: e.clientY };

            // Only schedule RAF if one isn't pending (throttle to 60fps)
            if (!isScheduledRef.current) {
                isScheduledRef.current = true;
                rafIdRef.current = requestAnimationFrame(updateProximityVariables);
            }
        };

        window.addEventListener("mousemove", handleMouseMove, { passive: true });

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
        };
    }, []);

    // This component doesn't render anything - it just manages CSS variables
    return null;
}
