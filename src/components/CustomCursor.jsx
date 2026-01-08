import { useState, useEffect, useRef } from "react";
import { useJourney } from "./JourneyContext";
import { useDevice } from "./DeviceProvider";
import "./CustomCursor.css";

export default function CustomCursor() {
    const { isTouchDevice } = useDevice();

    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [isVisible, setIsVisible] = useState(false);
    const [isNearInteractive, setIsNearInteractive] = useState(false);
    const [interactionDirection, setInteractionDirection] = useState("none");
    const { progress, semanticState, stateChanged } = useJourney();

    // Smooth progress interpolation
    const [smoothProgress, setSmoothProgress] = useState(0);
    const progressRef = useRef(0);

    // Smooth progress interpolation - only animate significant changes
    useEffect(() => {
        const diff = Math.abs(progress - progressRef.current);

        // Skip animation if change is too small
        if (diff < 0.5) {
            progressRef.current = progress;
            setSmoothProgress(progress);
            return;
        }

        let rafId = null;
        const targetProgress = progress;

        const animateProgress = () => {
            const currentDiff = targetProgress - progressRef.current;
            const step = currentDiff * 0.08;

            if (Math.abs(currentDiff) > 0.5) {
                progressRef.current += step;
                setSmoothProgress(progressRef.current);
                rafId = requestAnimationFrame(animateProgress);
            } else {
                progressRef.current = targetProgress;
                setSmoothProgress(targetProgress);
            }
        };

        rafId = requestAnimationFrame(animateProgress);

        return () => {
            if (rafId) cancelAnimationFrame(rafId);
        };
    }, [progress]);

    useEffect(() => {
        const rafIdRef = { current: null };
        const isScheduledRef = { current: false };
        const mouseDataRef = {
            current: {
                x: 0,
                y: 0,
                isNearInteractive: false,
                direction: "none"
            }
        };

        const updateCursor = () => {
            const data = mouseDataRef.current;

            // Batch all state updates together
            setPosition({ x: data.x, y: data.y });

            if (!isVisible) {
                setIsVisible(true);
            }

            if (data.isNearInteractive !== isNearInteractive) {
                setIsNearInteractive(data.isNearInteractive);
            }

            if (data.direction !== interactionDirection) {
                setInteractionDirection(data.direction);
            }

            isScheduledRef.current = false;
        };

        const handleMouseMove = (e) => {
            // Store mouse position immediately
            mouseDataRef.current.x = e.clientX;
            mouseDataRef.current.y = e.clientY;

            // Check for nearby interactive elements
            const element = document.elementFromPoint(e.clientX, e.clientY);
            if (element) {
                const isInteractive =
                    element.tagName === "A" ||
                    element.tagName === "BUTTON" ||
                    element.closest("a") ||
                    element.closest("button") ||
                    element.hasAttribute("data-cursor") ||
                    element.closest("[data-cursor]");

                if (isInteractive) {
                    mouseDataRef.current.isNearInteractive = true;

                    // Cache getBoundingClientRect to avoid layout thrashing
                    const rect = element.getBoundingClientRect();
                    const centerX = rect.left + rect.width / 2;
                    const centerY = rect.top + rect.height / 2;
                    const dx = centerX - e.clientX;
                    const dy = centerY - e.clientY;

                    // Determine primary direction
                    if (Math.abs(dx) > Math.abs(dy)) {
                        mouseDataRef.current.direction = dx > 0 ? "right" : "left";
                    } else {
                        mouseDataRef.current.direction = dy > 0 ? "down" : "up";
                    }
                } else {
                    mouseDataRef.current.isNearInteractive = false;
                    mouseDataRef.current.direction = "none";
                }
            }

            // Only schedule RAF if one isn't pending
            if (!isScheduledRef.current) {
                isScheduledRef.current = true;
                rafIdRef.current = requestAnimationFrame(updateCursor);
            }
        };

        const handleMouseLeave = () => {
            setIsVisible(false);
        };

        window.addEventListener("mousemove", handleMouseMove, { passive: true });
        document.addEventListener("mouseleave", handleMouseLeave);

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            document.removeEventListener("mouseleave", handleMouseLeave);
            if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
        };
    }, [isVisible, isNearInteractive, interactionDirection]);

    // Calculate active telemetry segments (0-5) using smooth progress
    const activeTelemetrySegments = Math.floor((smoothProgress / 100) * 5);

    // Disable cursor entirely on touch devices (mobile/tablet)
    // No rendering, no event listeners, no cursor logic
    if (isTouchDevice || !isVisible) return null;

    return (
        <>
            <div
                className={`telemetry-cursor ${isNearInteractive ? "steering" : ""} dir-${interactionDirection}`}
                style={{
                    transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
                }}
            >
                {/* Precision reticle core */}
                <div className="reticle-core">
                    <div className="reticle-center"></div>
                    <div className="reticle-bracket tl"></div>
                    <div className="reticle-bracket tr"></div>
                    <div className="reticle-bracket bl"></div>
                    <div className="reticle-bracket br"></div>
                </div>

                {/* Telemetry bars - RPM/Speed style indicator */}
                <div className="telemetry-bars">
                    {[...Array(5)].map((_, i) => (
                        <div
                            key={i}
                            className={`telem-bar bar-${i} ${i < activeTelemetrySegments ? "active" : ""}`}
                        ></div>
                    ))}
                </div>

                {/* Progress indicator - always visible with smooth animation */}
                <div className="progress-readout">{Math.round(smoothProgress)}%</div>
            </div>

            {/* HUD status label - appears for 5s on state change */}
            {stateChanged && (
                <div
                    className="hud-status"
                    style={{
                        transform: `translate3d(${position.x + 30}px, ${position.y - 30}px, 0)`,
                    }}
                >
                    {semanticState}
                </div>
            )}
        </>
    );
}
