import { createContext, useContext, useEffect, useState } from 'react';

/**
 * DeviceContext - Provides device capability flags
 */
const DeviceContext = createContext({
    isTouchDevice: false,
    isMobile: false,
    isTablet: false,
    isDesktop: true
});

/**
 * useDevice - Hook to access device capabilities
 */
export const useDevice = () => useContext(DeviceContext);

/**
 * DeviceProvider - Detects device capabilities and sets body attributes
 * 
 * Detection strategy:
 * - Touch: Uses matchMedia hover/pointer + touch events API
 * - Viewport: Uses matchMedia for breakpoints
 * - Updates on window resize
 */
export default function DeviceProvider({ children }) {
    const [capabilities, setCapabilities] = useState({
        isTouchDevice: false,
        isMobile: false,
        isTablet: false,
        isDesktop: true
    });

    useEffect(() => {
        const detectCapabilities = () => {
            // Touch detection (capability-based, not user agent)
            const hasCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
            const hasNoHover = window.matchMedia('(hover: none)').matches;
            const hasTouchEvents = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
            const isTouchDevice = hasCoarsePointer || hasNoHover || hasTouchEvents;

            // Viewport-based device type
            const width = window.innerWidth;
            const isMobile = width <= 767;
            const isTablet = width >= 768 && width <= 1023;
            const isDesktop = width >= 1024;

            const newCapabilities = {
                isTouchDevice,
                isMobile,
                isTablet,
                isDesktop
            };

            // Update state
            setCapabilities(newCapabilities);

            // Set CSS data attributes on body
            document.body.setAttribute('data-touch', isTouchDevice ? 'true' : 'false');
            document.body.setAttribute('data-mobile', isMobile ? 'true' : 'false');
            document.body.setAttribute('data-tablet', isTablet ? 'true' : 'false');
            document.body.setAttribute('data-desktop', isDesktop ? 'true' : 'false');

            // Set device-type attribute for convenience
            if (isMobile) {
                document.body.setAttribute('data-device-type', 'mobile');
            } else if (isTablet) {
                document.body.setAttribute('data-device-type', 'tablet');
            } else {
                document.body.setAttribute('data-device-type', 'desktop');
            }
        };

        // Initial detection
        detectCapabilities();

        // Listen for resize (viewport changes)
        const handleResize = () => {
            detectCapabilities();
        };

        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    return (
        <DeviceContext.Provider value={capabilities}>
            {children}
        </DeviceContext.Provider>
    );
}
