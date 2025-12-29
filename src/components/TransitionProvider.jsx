import { createContext, useContext, useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

const TransitionContext = createContext({
    isFirstLoad: true,
    transitionState: 'idle',
    scrollProgress: 0
});

export const useTransition = () => useContext(TransitionContext);

export function TransitionProvider({ children }) {
    const [isFirstLoad, setIsFirstLoad] = useState(true);
    const [transitionState, setTransitionState] = useState('idle');
    const [scrollProgress, setScrollProgress] = useState(0);
    const location = useLocation();
    const prevLocationRef = { current: location.pathname };

    // Handle first load
    useEffect(() => {
        const timer = setTimeout(() => {
            setIsFirstLoad(false);
        }, 1000); // Clear after landing animation completes

        return () => clearTimeout(timer);
    }, []);

    // Handle route transitions
    useEffect(() => {
        if (prevLocationRef.current !== location.pathname && !isFirstLoad) {
            // Start exit transition
            setTransitionState('exiting');

            // After exit, start enter transition
            const exitTimer = setTimeout(() => {
                setTransitionState('entering');
                prevLocationRef.current = location.pathname;

                // Return to idle
                const enterTimer = setTimeout(() => {
                    setTransitionState('idle');
                }, 400);

                return () => clearTimeout(enterTimer);
            }, 300);

            return () => clearTimeout(exitTimer);
        }
    }, [location.pathname, isFirstLoad]);

    // Track scroll progress
    useEffect(() => {
        let rafId = null;

        const handleScroll = () => {
            if (rafId) return;

            rafId = requestAnimationFrame(() => {
                const scrollTop = window.scrollY;
                const docHeight = document.documentElement.scrollHeight - window.innerHeight;
                const progress = docHeight > 0 ? scrollTop / docHeight : 0;

                setScrollProgress(progress);
                rafId = null;
            });
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll(); // Initialize

        return () => {
            window.removeEventListener('scroll', handleScroll);
            if (rafId) cancelAnimationFrame(rafId);
        };
    }, []);

    return (
        <TransitionContext.Provider value={{ isFirstLoad, transitionState, scrollProgress }}>
            {children}
        </TransitionContext.Provider>
    );
}
