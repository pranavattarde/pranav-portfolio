import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Canvas, useFrame } from '@react-three/fiber';
import './experience.css';

function RotatingCube() {
    const meshRef = useRef();

    useFrame((state, delta) => {
        if (meshRef.current) {
            meshRef.current.rotation.x += delta * 0.3;
            meshRef.current.rotation.y += delta * 0.2;
        }
    });

    return (
        <mesh ref={meshRef}>
            <boxGeometry args={[2, 2, 2]} />
            <meshStandardMaterial color="#C398F1" metalness={0.3} roughness={0.7} />
        </mesh>
    );
}

/**
 * Scene - Minimal Three.js visualization
 */
export default function Scene() {
    const navigate = useNavigate();

    return (
        <div className="experience-scene-wrapper">
            {/* Navigation overlay */}
            <div className="experience-nav-overlay">
                <h2>Explore Portfolio</h2>
                <div className="nav-links">
                    <button onClick={() => navigate('/work')}>→ Work</button>
                    <button onClick={() => navigate('/about')}>→ About</button>
                    <button onClick={() => navigate('/contact')}>→ Contact</button>
                </div>
            </div>

            {/* Exit button */}
            <button className="exit-experience" onClick={() => navigate('/')}>
                ← Home
            </button>

            {/* 3D Canvas */}
            <Canvas
                className="scene-canvas"
                camera={{ position: [0, 0, 6], fov: 75 }}
                gl={{
                    alpha: true,
                    antialias: false,
                    powerPreference: 'low-power'
                }}
            >
                <color attach="background" args={['#0a0a0a']} />
                <ambientLight intensity={0.5} />
                <directionalLight position={[5, 5, 5]} intensity={0.5} />
                <RotatingCube />
            </Canvas>
        </div>
    );
}
