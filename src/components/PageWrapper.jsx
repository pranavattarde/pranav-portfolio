import { useEffect, useRef } from "react";
import { useTransition } from "./TransitionProvider";

/**
 * PageWrapper - Wraps each route for transition animations
 * Applies transition classes based on global state
 */
export default function PageWrapper({ children, pageName }) {
    const { isFirstLoad, transitionState, scrollProgress } = useTransition();
    const pageRef = useRef(null);

    // Apply scroll-aware depth transform
    useEffect(() => {
        if (!pageRef.current) return;

        const page = pageRef.current;
        let rafId = null;

        const updateScrollDepth = () => {
            // Different scroll character per page
            const scrollMultiplier = {
                'work': -0.5,      // Mechanical
                'about': -1,       // Fluid
                'contact': -0.75,  // Responsive
                'home': -0.3       // Subtle
            };

            const multiplier = scrollMultiplier[pageName] || -0.5;
            const scrollOffset = window.scrollY * multiplier;

            page.style.setProperty('--scroll-offset', `${scrollOffset}px`);
            rafId = null;
        };

        const handleScroll = () => {
            if (!rafId) {
                rafId = requestAnimationFrame(updateScrollDepth);
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        updateScrollDepth(); // Initialize

        return () => {
            window.removeEventListener('scroll', handleScroll);
            if (rafId) cancelAnimationFrame(rafId);
        };
    }, [pageName]);

    // Determine transition class
    let transitionClass = 'page-idle';
    if (transitionState === 'exiting') {
        transitionClass = 'page-exiting';
    } else if (transitionState === 'entering') {
        transitionClass = 'page-entering';
    }

    // Add landing class on first load
    const landingClass = isFirstLoad ? 'landing-hero' : '';

    return (
        <div
            ref={pageRef}
            className={`${transitionClass} ${landingClass} ${pageName}-page scroll-aware`}
            style={{
                transform: `translateY(var(--scroll-offset, 0))`
            }}
        >
            {children}
        </div>
    );
}
