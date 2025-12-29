import { useEffect, useRef } from "react";

/**
 * SplitText Component
 * Splits text into individual letter spans for micro-interactions
 * Uses CSS variables for animation - NO per-letter event listeners
 * 
 * @param {Object} props
 * @param {string} props.text - Text to split
 * @param {string} props.className - Optional CSS class
 * @param {React.ElementType} props.as - HTML element type (default: 'span')
 */
export default function SplitText({ text, className = "", as: Component = "span" }) {
    const containerRef = useRef(null);

    useEffect(() => {
        if (!containerRef.current || !text) return;

        // Clear container
        containerRef.current.innerHTML = "";

        // Split text into letters and wrap each in a span
        const letters = text.split("");

        letters.forEach((letter, index) => {
            const span = document.createElement("span");
            span.className = "split-letter";
            span.textContent = letter; // Preserve spaces

            // Set CSS variable for letter index (used for staggered animations)
            span.style.setProperty("--letter-index", index);
            span.style.setProperty("--letter-total", letters.length);

            containerRef.current.appendChild(span);
        });
    }, [text]);

    return (
        <Component ref={containerRef} className={`split-text ${className}`}>
            {text}
        </Component>
    );
}
