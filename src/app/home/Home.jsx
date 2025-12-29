import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useJourneyTracker } from "../../components/useJourneyTracker";
import { useTransition } from "../../components/TransitionProvider";
import RotatingRoleLine from "../../components/RotatingRoleLine";
import "./home.css";

export default function Home() {
  useJourneyTracker("home");
  const { isFirstLoad } = useTransition();
  const [selectedDecision, setSelectedDecision] = useState(null);
  const [hoveredDecision, setHoveredDecision] = useState(null);
  const [isPanelVisible, setIsPanelVisible] = useState(false);
  const [isLanding, setIsLanding] = useState(isFirstLoad);
  const panelRef = useRef(null);
  const heroTitleRef = useRef(null);
  const heroContentRef = useRef(null);
  const heroIntroRef = useRef(null);

  // Track cursor position for hero title hover effect
  useEffect(() => {
    const heroTitle = heroTitleRef.current;
    if (!heroTitle) return;

    const handleMouseMove = (e) => {
      const rect = heroTitle.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;

      heroTitle.style.setProperty('--cursor-x', x);
      heroTitle.style.setProperty('--cursor-y', y);
    };

    const handleMouseEnter = () => {
      heroTitle.classList.add('is-hovered');
    };

    const handleMouseLeave = () => {
      heroTitle.classList.remove('is-hovered');
    };

    heroTitle.addEventListener('mousemove', handleMouseMove);
    heroTitle.addEventListener('mouseenter', handleMouseEnter);
    heroTitle.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      heroTitle.removeEventListener('mousemove', handleMouseMove);
      heroTitle.removeEventListener('mouseenter', handleMouseEnter);
      heroTitle.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  // Landing animation - 3D calibration on first load
  useEffect(() => {
    if (isLanding && heroContentRef.current && heroIntroRef.current) {
      // Apply landing classes
      heroContentRef.current.classList.add('landing');
      heroIntroRef.current.classList.add('landing');

      // Remove after animation completes
      const cleanup = setTimeout(() => {
        heroContentRef.current?.classList.remove('landing');
        heroIntroRef.current?.classList.remove('landing');
        setIsLanding(false);
      }, 1200);

      return () => clearTimeout(cleanup);
    }
  }, [isLanding]);

  // Scroll effect - content rises from below with fade, removes empty space
  useEffect(() => {
    let rafId = null;

    const handleScroll = () => {
      // Throttle to RAF (60fps max)
      if (rafId) return;

      rafId = requestAnimationFrame(() => {
        const scrollY = window.scrollY;

        // Intro section rises to half screen, stops, then fades backward
        if (heroIntroRef.current) {
          const halfScreen = window.innerHeight / 2;

          // Slower speed: starts at 1.2x, slows to 0.3x
          const speed = Math.max(0.3, 1.2 - (scrollY / 800));
          const translateY = -scrollY * speed;

          // Stop at half screen (don't go beyond)
          const clampedY = Math.max(translateY, -halfScreen);

          // After reaching half screen, fade backward in 3D
          const reachedHalfScreen = translateY <= -halfScreen;
          const fadeProgress = reachedHalfScreen ? (scrollY - (halfScreen / speed)) / 400 : 0;
          const translateZ = Math.min(fadeProgress * 50, 50); // Moves backward max 50px
          const opacity = reachedHalfScreen
            ? Math.max(1 - (fadeProgress / 2), 0) // Fades slowly after stopping
            : Math.max(1 - (scrollY / 600), 0); // Normal fade while rising

          heroIntroRef.current.style.transform = `translateX(1.5vw) translateY(${clampedY}px) translateZ(${translateZ}px)`;
          heroIntroRef.current.style.opacity = opacity;
        }

        // Decision section rises even faster
        const decisionSection = document.querySelector('.decision-section');
        if (decisionSection) {
          const translateY = -scrollY * 0.8; // Much faster rise
          decisionSection.style.transform = `translateY(${translateY}px)`;
          // REMOVE EMPTY SPACE: Pull footer up as content rises
          decisionSection.style.marginBottom = `${scrollY * -0.8}px`;
        }

        rafId = null;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial call

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (selectedDecision) {
      setIsPanelVisible(false);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsPanelVisible(true);
        });
      });
    } else {
      setIsPanelVisible(false);
    }
  }, [selectedDecision]);

  const decisionPrompts = {
    fairness: {
      id: "SYS_01",
      prompt: "Should this system think fairly and intelligently?",
      label: "Fairness & Intelligence",
      text: "I prioritize systems that make decisions transparently and reduce bias. This means using causal inference over correlation, validating with explainability tools, and ensuring AI systems serve users equitably.",
      semantic: "intelligence"
    },
    scale: {
      id: "SYS_02",
      prompt: "Should this scale reliably under real usage?",
      label: "Reliability & Scale",
      text: "Systems must perform under real-world conditions. I design for scalability from the start—optimizing data structures, implementing efficient algorithms, and building architectures that handle growth gracefully.",
      semantic: "architecture"
    },
    control: {
      id: "SYS_03",
      prompt: "Should humans stay in control of the system?",
      label: "Human Control",
      text: "Technology should augment human judgment, not replace it. I build systems with clear decision points, interpretable outputs, and safeguards that keep humans in the loop for critical decisions.",
      semantic: "control"
    },
    maintainability: {
      id: "SYS_04",
      prompt: "Should this ship cleanly and be maintainable long-term?",
      label: "Maintainability",
      text: "Code is read more than it's written. I focus on clean architecture, clear documentation, and patterns that make systems easier to understand, modify, and extend over time.",
      semantic: "execution"
    }
  };

  return (
    <main className={`page home-page${selectedDecision ? " has-active-decision" : ""}${hoveredDecision && !selectedDecision ? " has-hovered-decision" : ""}`}>
      <header className="hero">
        <div className="hero-content" ref={heroContentRef}>
          <h1 ref={heroTitleRef}>Pranav Attarde</h1>
          <RotatingRoleLine />
        </div>
      </header>

      <section className="hero-intro" ref={heroIntroRef}>
        <p>
          I ship intelligent systems at scale—from ML models to distributed infrastructure.
          Every decision is deliberate. Every system is built to last.
        </p>
      </section>

      <section className="decision-section">
        <h2>How I decide what to build</h2>

        <div className="control-interface">
          {Object.entries(decisionPrompts).map(([key, decision]) => (
            <div
              key={key}
              className={`control-toggle${selectedDecision === key ? " active" : ""}${hoveredDecision === key ? " hovered" : ""}`}
              onClick={() => setSelectedDecision(selectedDecision === key ? null : key)}
              onMouseEnter={() => setHoveredDecision(key)}
              onMouseLeave={() => setHoveredDecision(null)}
              role="button"
              tabIndex={0}
              aria-pressed={selectedDecision === key}
              data-semantic={decision.semantic}
              data-cursor={selectedDecision === key ? "focused" : "exploration"}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedDecision(selectedDecision === key ? null : key);
                }
              }}
            >
              <div className="control-id">{decision.id}</div>
              <div className="control-prompt">{decision.prompt}</div>
              <div className="decision-line"></div>
            </div>
          ))}
        </div>

        {selectedDecision && (
          <div key={selectedDecision} className="decision-panel-container">
            <article
              ref={panelRef}
              className={`decision-panel ${isPanelVisible ? "visible" : ""}`}
            >
              <p>
                <strong>{decisionPrompts[selectedDecision].label}:</strong>
              </p>
              <p>
                {decisionPrompts[selectedDecision].text}
              </p>
              <p>
                <Link to="/work" data-cursor="action">See my work</Link>
              </p>
            </article>
          </div>
        )}
      </section>
    </main>
  );
}
