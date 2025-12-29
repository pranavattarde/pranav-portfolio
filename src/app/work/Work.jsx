import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useJourneyTracker } from "../../components/useJourneyTracker";
import { projects } from "../../data/projects.js";
import "./work.css";

export default function Work() {
  useJourneyTracker("work");
  const projectRefs = useRef([]);
  const cylinderRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const wheelDeltaRef = useRef(0);

  // Index-based cylinder rotation - SCOPED to cylinder container
  useEffect(() => {
    const cylinder = cylinderRef.current;
    if (!cylinder) return;

    const handleWheel = (e) => {
      // Accumulate wheel delta
      wheelDeltaRef.current += e.deltaY;

      // Change index when threshold crossed (300px of wheel movement)
      const threshold = 300;

      if (wheelDeltaRef.current > threshold) {
        setActiveIndex((prev) => Math.min(prev + 1, projects.length - 1));
        wheelDeltaRef.current = 0;
      } else if (wheelDeltaRef.current < -threshold) {
        setActiveIndex((prev) => Math.max(prev - 1, 0));
        wheelDeltaRef.current = 0;
      }
    };

    // Listen ONLY on cylinder container, not globally
    cylinder.addEventListener('wheel', handleWheel, { passive: true });
    return () => cylinder.removeEventListener('wheel', handleWheel);
  }, []);

  // Apply transforms based on active index
  useEffect(() => {
    projectRefs.current.forEach((project, index) => {
      if (!project) return;

      // Distance from active index
      const distanceFromActive = index - activeIndex;

      // Front project: distanceFromActive = 0
      const isFront = distanceFromActive === 0;

      // Rotation: 60° per step away from active
      const rotationY = distanceFromActive * 60;

      // Depth: front at 0, others recede
      const depth = -Math.abs(distanceFromActive) * 150;

      // Scale: front project boosted, others reduced
      const scale = isFront ? 1.1 : 0.85;

      // Opacity: front is 1, others fade
      const opacity = isFront ? 1 : Math.max(0.3, 1 - Math.abs(distanceFromActive) * 0.3);

      // Z-index: front highest
      const zIndex = isFront ? 100 : Math.max(0, 50 - Math.abs(distanceFromActive) * 10);

      // Pointer events: ONLY front is clickable
      const pointerEvents = isFront ? 'auto' : 'none';

      requestAnimationFrame(() => {
        project.style.transform = `rotateY(${rotationY}deg) translateZ(${depth}px) scale(${scale})`;
        project.style.opacity = opacity;
        project.style.zIndex = zIndex;
        project.style.pointerEvents = pointerEvents;
      });
    });
  }, [activeIndex]);

  return (
    <section className="page work-page">
      <h1>Work</h1>

      <div ref={cylinderRef} className="projects-cylinder">
        {projects.map((project, index) => (
          <article
            key={project.slug}
            ref={(el) => (projectRefs.current[index] = el)}
            className="project-card"
            data-semantic={project.semantic}
          >
            <div className="project-category">{project.category}</div>
            <h2 className="project-title">
              <Link to={`/work/${project.slug}`} data-cursor="exploration">
                {project.title}
              </Link>
            </h2>
            <p className="project-summary">{project.oneLiner}</p>
          </article>
        ))}
      </div>

      <div className="page-cta">
        <Link to="/contact" data-cursor="action">Let's work together →</Link>
      </div>
    </section>
  );
}
