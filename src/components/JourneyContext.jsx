import { createContext, useContext, useState, useEffect, useRef, useCallback } from "react";

const JourneyContext = createContext();

export const useJourney = () => {
    const context = useContext(JourneyContext);
    if (!context) {
        throw new Error("useJourney must be used within JourneyProvider");
    }
    return context;
};

const SECTIONS = ["home", "work", "about", "contact"];
const SECTION_WEIGHT = 25; // Each section is 25% of total progress

// Racing telemetry states based on progress
const getSemanticState = (progress) => {
    if (progress < 20) return "SYSTEM ONLINE";
    if (progress < 40) return "CALIBRATING CONTEXT";
    if (progress < 60) return "ON TRACK";
    if (progress < 80) return "OPTIMAL STATE";
    return "FULL CONTROL";
};

export const JourneyProvider = ({ children }) => {
    const [journey, setJourney] = useState(() => {
        // Try to restore from sessionStorage
        const stored = sessionStorage.getItem("portfolio-journey");
        if (stored) {
            try {
                return JSON.parse(stored);
            } catch {
                return {
                    sectionsVisited: {},
                    scrollProgress: {},
                    currentSection: null,
                };
            }
        }
        return {
            sectionsVisited: {},
            scrollProgress: {},
            currentSection: null,
        };
    });

    const [progress, setProgress] = useState(0);
    const [semanticState, setSemanticState] = useState("SYSTEM ONLINE");
    const [stateChanged, setStateChanged] = useState(false);
    const previousStateRef = useRef("SYSTEM ONLINE");

    // Calculate overall progress
    useEffect(() => {
        let totalProgress = 0;

        SECTIONS.forEach((section) => {
            const visited = journey.sectionsVisited[section] || false;
            const scrolled = journey.scrollProgress[section] || 0;

            if (visited) {
                // If visited, give base 50% for that section + 50% based on scroll
                totalProgress += SECTION_WEIGHT * 0.5 + SECTION_WEIGHT * 0.5 * scrolled;
            }
        });

        setProgress(Math.min(100, totalProgress));

        // Update semantic state
        const newState = getSemanticState(totalProgress);
        if (newState !== previousStateRef.current) {
            previousStateRef.current = newState;
            setSemanticState(newState);
            setStateChanged(true);

            // Keep visible ~2 seconds as specified
            setTimeout(() => setStateChanged(false), 2000);
        }

        // Persist to sessionStorage
        sessionStorage.setItem("portfolio-journey", JSON.stringify(journey));
    }, [journey]);

    const registerSectionVisit = useCallback((section) => {
        setJourney((prev) => ({
            ...prev,
            sectionsVisited: {
                ...prev.sectionsVisited,
                [section]: true,
            },
            currentSection: section,
        }));
    }, []);

    const updateScrollProgress = useCallback((section, scrollPercent) => {
        setJourney((prev) => ({
            ...prev,
            scrollProgress: {
                ...prev.scrollProgress,
                // Allow smooth increase AND decrease (no Math.max)
                [section]: scrollPercent,
            },
        }));
    }, []);

    return (
        <JourneyContext.Provider
            value={{
                journey,
                progress,
                semanticState,
                stateChanged,
                registerSectionVisit,
                updateScrollProgress,
            }}
        >
            {children}
        </JourneyContext.Provider>
    );
};
