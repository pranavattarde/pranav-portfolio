import { useState, useRef, useCallback, useEffect } from "react";
import { NavLink } from "react-router-dom";
import ThemeToggle from "./ThemeToggle.jsx";
import "./DraggableNavigation.css";

export default function DraggableNavigation() {
    const navRef = useRef(null);

    // EDGE-BASED STATE MODEL
    const [currentEdge, setCurrentEdge] = useState('LEFT'); // 'LEFT' | 'RIGHT' | 'TOP' | 'BOTTOM'
    const [isDragging, setIsDragging] = useState(false);
    const [targetEdge, setTargetEdge] = useState(null); // Edge we'll snap to on release

    // LIVE DRAG POSITION - temporary position while dragging
    const [dragPosition, setDragPosition] = useState(null);

    // 3D TILT & INERTIA STATE
    const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
    const dragDataRef = useRef({
        startX: 0,
        startY: 0,
        lastX: 0,
        lastY: 0,
        currentX: 0,
        currentY: 0,
        velocityX: 0,
        velocityY: 0,
        rafScheduled: false
    });

    // FIXED VIEWPORT ANCHORS - One position per edge (CENTER-BASED)
    const getEdgeAnchor = useCallback((edge) => {
        const { innerWidth: vw, innerHeight: vh } = window;

        // Use getBoundingClientRect() for accurate nav dimensions
        const navRect = navRef.current?.getBoundingClientRect();
        const navWidth = navRect?.width || 80;
        const navHeight = navRect?.height || 350;

        switch (edge) {
            case 'LEFT':
                return {
                    x: 16,
                    y: (vh / 2) - (navHeight / 2)
                };
            case 'RIGHT':
                return {
                    x: vw - navWidth - 16,
                    y: (vh / 2) - (navHeight / 2)
                };
            case 'TOP':
                return {
                    x: (vw / 2) - (navWidth / 2),
                    y: 16
                };
            case 'BOTTOM':
                return {
                    x: (vw / 2) - (navWidth / 2),
                    y: vh - navHeight - 16
                };
            default:
                return {
                    x: 16,
                    y: (vh / 2) - (navHeight / 2)
                };
        }
    }, []);

    // Initialize at LEFT edge
    useEffect(() => {
        setCurrentEdge('LEFT');
    }, []);

    // Detect nearest edge from cursor position
    const getNearestEdge = useCallback((clientX, clientY) => {
        const { innerWidth: vw, innerHeight: vh } = window;

        const distances = {
            LEFT: clientX,
            RIGHT: vw - clientX,
            TOP: clientY,
            BOTTOM: vh - clientY
        };

        return Object.keys(distances).reduce((a, b) =>
            distances[a] < distances[b] ? a : b
        );
    }, []);

    // Drag handlers with 3D tilt and live position
    const handleMouseDown = useCallback((e) => {
        // Only drag from grip zone
        if (!e.target.closest('.drag-grip')) return;

        setIsDragging(true);

        // Get current nav position as drag start point
        const currentPos = getEdgeAnchor(currentEdge);

        dragDataRef.current = {
            startX: e.clientX,
            startY: e.clientY,
            lastX: e.clientX,
            lastY: e.clientY,
            currentX: e.clientX,
            currentY: e.clientY,
            offsetX: e.clientX - currentPos.x,
            offsetY: e.clientY - currentPos.y,
            velocityX: 0,
            velocityY: 0,
            rafScheduled: false
        };

        // Set initial drag position
        setDragPosition(currentPos);
    }, [currentEdge, getEdgeAnchor]);

    const handleMouseMove = useCallback((e) => {
        if (!isDragging) return;

        // Store current mouse position
        dragDataRef.current.currentX = e.clientX;
        dragDataRef.current.currentY = e.clientY;

        // Calculate velocity for 3D tilt
        const deltaX = e.clientX - dragDataRef.current.lastX;
        const deltaY = e.clientY - dragDataRef.current.lastY;

        dragDataRef.current.velocityX = deltaX;
        dragDataRef.current.velocityY = deltaY;
        dragDataRef.current.lastX = e.clientX;
        dragDataRef.current.lastY = e.clientY;

        // Use RAF to prevent layout thrashing during drag
        if (!dragDataRef.current.rafScheduled) {
            dragDataRef.current.rafScheduled = true;
            requestAnimationFrame(() => {
                // Update live drag position - navigation follows cursor
                setDragPosition({
                    x: dragDataRef.current.currentX - dragDataRef.current.offsetX,
                    y: dragDataRef.current.currentY - dragDataRef.current.offsetY
                });

                // Detect which edge cursor is closest to
                const nearest = getNearestEdge(
                    dragDataRef.current.currentX,
                    dragDataRef.current.currentY
                );
                setTargetEdge(nearest);

                // Apply 3D tilt based on velocity (subtle)
                const rotateY = Math.max(-15, Math.min(15, dragDataRef.current.velocityX * 0.5));
                const rotateX = Math.max(-15, Math.min(15, -dragDataRef.current.velocityY * 0.5));
                setTilt({ rotateX, rotateY });

                dragDataRef.current.rafScheduled = false;
            });
        }
    }, [isDragging, getNearestEdge]);

    const handleMouseUp = useCallback(() => {
        if (!isDragging) return;

        setIsDragging(false);
        setDragPosition(null); // Clear drag position - return to edge anchor

        // Snap to target edge (or stay at current if no clear intent)
        if (targetEdge && targetEdge !== currentEdge) {
            setCurrentEdge(targetEdge);
        }

        setTargetEdge(null);

        // Inertia animation - smoothly return rotation to 0
        let currentRotX = tilt.rotateX;
        let currentRotY = tilt.rotateY;

        const animateInertia = () => {
            currentRotX *= 0.85; // Decay
            currentRotY *= 0.85;

            if (Math.abs(currentRotX) > 0.1 || Math.abs(currentRotY) > 0.1) {
                setTilt({ rotateX: currentRotX, rotateY: currentRotY });
                requestAnimationFrame(animateInertia);
            } else {
                setTilt({ rotateX: 0, rotateY: 0 });
            }
        };

        requestAnimationFrame(animateInertia);
    }, [isDragging, targetEdge, currentEdge, tilt]);

    useEffect(() => {
        if (isDragging) {
            window.addEventListener('mousemove', handleMouseMove, { passive: true });
            window.addEventListener('mouseup', handleMouseUp);
            return () => {
                window.removeEventListener('mousemove', handleMouseMove);
                window.removeEventListener('mouseup', handleMouseUp);
            };
        }
    }, [isDragging, handleMouseMove, handleMouseUp]);

    // Get current position: use dragPosition while dragging, edge anchor when not
    const position = isDragging && dragPosition ? dragPosition : getEdgeAnchor(currentEdge);
    const orientation = (currentEdge === 'TOP' || currentEdge === 'BOTTOM')
        ? 'horizontal'
        : 'vertical';

    const getCoreClass = ({ isActive }) =>
        isActive ? "system-core active" : "system-core";

    const getModeClass = ({ isActive }) =>
        isActive ? "control-zone active" : "control-zone";

    return (
        <div
            ref={navRef}
            className={`draggable-nav ${isDragging ? 'dragging' : 'snapped'}`}
            data-orientation={orientation}
            data-edge={currentEdge.toLowerCase()}
            data-target-edge={isDragging && targetEdge ? targetEdge.toLowerCase() : ''}
            style={{
                transform: `translate(${position.x}px, ${position.y}px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
            }}
        >
            {/* Drag Grip Zone */}
            <div
                className="drag-grip"
                onMouseDown={handleMouseDown}
                aria-label="Drag to reposition navigation"
            >
                <div className="grip-dots"></div>
            </div>

            {/* System Core - Home */}
            <NavLink to="/" className={getCoreClass} aria-label="Return to home">
                <div className="core-pulse"></div>
            </NavLink>

            {/* Control Zones */}
            <NavLink to="/work" className={getModeClass}>
                <span>Work</span>
            </NavLink>

            <NavLink to="/about" className={getModeClass}>
                <span>About</span>
            </NavLink>

            <NavLink to="/contact" className={getModeClass}>
                <span>Contact</span>
            </NavLink>

            {/* Theme Toggle */}
            <div className="nav-divider"></div>
            <ThemeToggle />
        </div>
    );
}
