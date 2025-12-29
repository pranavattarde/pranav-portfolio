import { useState, useEffect, useRef } from 'react';
import './RotatingRoleLine.css';

/**
 * RotatingRoleLine - F1-style rotating technical identity display
 * Letter-by-letter 3D transitions with mechanical precision
 */
export default function RotatingRoleLine() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [letters, setLetters] = useState([]);
    const containerRef = useRef(null);

    // 10 technical identities derived from ML Engineer profile
    const roles = [
        'ML Engineer',
        'Production AI Systems',
        'Distributed Systems Architect',
        'AI Infrastructure',
        'Scalable Architecture Design',
        'Applied Machine Learning',
        'System Design & Optimization',
        'Data & Model Pipelines',
        'Performance-Critical Engineering',
        'Intelligent Systems at Scale'
    ];

    useEffect(() => {
        const currentRole = roles[currentIndex];
        const roleLetters = currentRole.split('').map((char, index) => ({
            char,
            key: `${currentIndex}-${index}`,
            delay: index * 50 // 50ms stagger per letter
        }));

        setLetters(roleLetters);

        // Role stays visible for 3.5 seconds, then transitions to next
        const displayDuration = 3500;
        const transitionDuration = roleLetters.length * 50 + 200; // Letter animation time + buffer

        const timer = setTimeout(() => {
            setCurrentIndex((prev) => (prev + 1) % roles.length);
        }, displayDuration + transitionDuration);

        return () => clearTimeout(timer);
    }, [currentIndex]);

    return (
        <div className="rotating-role-line" ref={containerRef}>
            <div className="role-text">
                {letters.map((letter, index) => (
                    <span
                        key={letter.key}
                        className="role-letter"
                        style={{
                            animationDelay: `${letter.delay}ms`
                        }}
                    >
                        {letter.char === ' ' ? '\u00A0' : letter.char}
                    </span>
                ))}
            </div>
        </div>
    );
}
