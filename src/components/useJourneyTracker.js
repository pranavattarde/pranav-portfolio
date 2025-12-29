import { useEffect } from "react";
import { useJourney } from "./JourneyContext";

/**
 * Hook to track scroll progress within a section
 * @param {string} sectionName - Name of the section (home, work, about, contact)
 */
export const useJourneyTracker = (sectionName) => {
    const { registerSectionVisit, updateScrollProgress } = useJourney();

    useEffect(() => {
        // Register that this section has been visited
        registerSectionVisit(sectionName);

        const handleScroll = () => {
            const windowHeight = window.innerHeight;
            const documentHeight = document.documentElement.scrollHeight;
            const scrollTop = window.scrollY || document.documentElement.scrollTop;

            // Calculate scroll percentage
            const scrollableHeight = documentHeight - windowHeight;
            const scrollPercent = scrollableHeight > 0 ? scrollTop / scrollableHeight : 1;

            // Update scroll progress (capped at 1.0)
            updateScrollProgress(sectionName, Math.min(scrollPercent, 1.0));
        };

        // Initial scroll check
        handleScroll();

        // Listen to scroll events with throttling
        let ticking = false;
        const onScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    handleScroll();
                    ticking = false;
                });
                ticking = true;
            }
        };

        window.addEventListener("scroll", onScroll, { passive: true });

        return () => {
            window.removeEventListener("scroll", onScroll);
        };
    }, [sectionName, registerSectionVisit, updateScrollProgress]);
};
