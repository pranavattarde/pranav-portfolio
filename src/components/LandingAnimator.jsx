import { useEffect } from "react";
import { useTransition } from "./TransitionProvider";

/**
 * LandingAnimator - Applies landing classes to navigation and cursor
 * on first page load only
 */
export default function LandingAnimator({ children }) {
    const { isFirstLoad } = useTransition();

    useEffect(() => {
        if (isFirstLoad) {
            // Add landing classes to navigation and cursor
            const nav = document.querySelector('.draggable-nav');
            const cursor = document.querySelector('.telemetry-cursor');

            if (nav) {
                nav.classList.add('landing-nav');
            }

            if (cursor) {
                cursor.classList.add('landing-cursor');
            }

            // Remove classes after animation completes
            const cleanup = setTimeout(() => {
                if (nav) nav.classList.remove('landing-nav');
                if (cursor) cursor.classList.remove('landing-cursor');
            }, 800);

            return () => clearTimeout(cleanup);
        }
    }, [isFirstLoad]);

    return <>{children}</>;
}
