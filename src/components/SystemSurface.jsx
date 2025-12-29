import { useEffect } from "react";

/**
 * SystemSurface - Global background layer
 * 
 * Creates a subtle, interactive system interface feel by:
 * - Rendering a faint grid/noise texture
 * - Responding to cursor movement with minimal parallax
 * - Shifting slightly with scroll position
 * 
 * Performance-first: uses CSS transforms and GPU acceleration
 */
export default function SystemSurface() {
    useEffect(() => {
        let rafId = null;
        let scrollY = 0;
        let isScrolling = false;
        let scrollTimeout = null;

        const updateScrollOffset = () => {
            // Only update if we're still scrolling
            if (!isScrolling) {
                rafId = null;
                return;
            }

            scrollY = window.scrollY;

            // Subtle parallax: 2% of scroll distance
            const scrollOffset = scrollY * 0.02;
            document.documentElement.style.setProperty("--surface-scroll-offset", `${scrollOffset}px`);

            // Continue RAF only while scrolling
            rafId = requestAnimationFrame(updateScrollOffset);
        };

        const handleScroll = () => {
            scrollY = window.scrollY;

            // Start RAF if not already running
            if (!isScrolling) {
                isScrolling = true;
                rafId = requestAnimationFrame(updateScrollOffset);
            }

            // Clear existing timeout
            if (scrollTimeout) {
                clearTimeout(scrollTimeout);
            }

            // Stop RAF after 100ms of no scrolling
            scrollTimeout = setTimeout(() => {
                isScrolling = false;
            }, 100);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });

        return () => {
            window.removeEventListener("scroll", handleScroll);
            if (rafId) cancelAnimationFrame(rafId);
            if (scrollTimeout) clearTimeout(scrollTimeout);
        };
    }, []);

    // No visible DOM - pure CSS background effect
    return null;
}
