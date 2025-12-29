import { Link } from "react-router-dom";
import { useJourneyTracker } from "../../components/useJourneyTracker";
import { useEffect, useRef } from "react";
import "./about.css";

export default function About() {
  useJourneyTracker("about");
  const sectionsRef = useRef([]);
  const asideRef = useRef(null);

  // Scroll-driven depth progression with backtracking
  useEffect(() => {
    let rafId = null;

    const getSectionDepth = (scrollProgress, sectionIndex, totalSections) => {
      const sectionSpacing = -80; // Z spacing between sections
      const baseDepth = sectionIndex * sectionSpacing;
      const scrollDepth = scrollProgress * -200; // Dive up to -200px deep
      const totalDepth = baseDepth + scrollDepth;

      // Alternating X offset based on depth (not index)
      const xOffset = (sectionIndex % 2 === 0 ? -1 : 1) *
        Math.min(Math.abs(totalDepth) * 0.15, 60);

      return {
        translateZ: totalDepth,
        translateX: xOffset
      };
    };

    const handleScroll = () => {
      // Throttle to RAF (60fps max)
      if (rafId) return;

      rafId = requestAnimationFrame(() => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollProgress = Math.max(0, Math.min(1, scrollTop / docHeight));

        sectionsRef.current.forEach((section, index) => {
          if (!section) return;

          const depth = getSectionDepth(scrollProgress, index, sectionsRef.current.length);
          section.style.transform = `
            translateX(${depth.translateX}px)
            translateZ(${depth.translateZ}px)
          `;
        });

        rafId = null;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initialize

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section className="page about-page">
      <h1>About</h1>

      <div className="about-layout">
        <div className="narrative-content">
          <article
            ref={(el) => (sectionsRef.current[0] = el)}
            className="narrative-section"
            data-semantic="intelligence"
          >
            <h3>How I think about engineering</h3>
            <p>Engineering is understanding systems—not just how they work, but why.</p>

            <div className="thought-group">
              <p>Start by asking what problem actually needs solving. Work backwards to find the simplest path there.</p>
              <p>Complexity emerges naturally in software. The skill is managing it, not adding to it.</p>
            </div>

            <div className="thought-group offset">
              <p>Building things that last means choosing architectures that make sense six months from now.</p>
              <p>Good engineering isn't about perfection. It's about knowing which trade-offs matter.</p>
            </div>
          </article>

          <article
            ref={(el) => (sectionsRef.current[1] = el)}
            className="narrative-section"
            data-semantic="control"
          >
            <h3>Why AI/ML and systems matter to me</h3>
            <p>Machine learning is only as good as the systems around it.</p>

            <div className="thought-group">
              <p>Models work beautifully in notebooks. They fail in production when no one thought about pipelines, monitoring, or edge cases.</p>
              <p>The interesting problems aren't in the algorithms. They're in making those algorithms work reliably at scale.</p>
            </div>

            <div className="thought-group offset">
              <p>Infrastructure first—data validation, feature pipelines, deployment systems. Then the model trains.</p>
              <p>Less glamorous than cutting-edge research. What makes AI useful in practice.</p>
            </div>
          </article>

          <article
            ref={(el) => (sectionsRef.current[2] = el)}
            className="narrative-section"
            data-semantic="execution"
          >
            <h3>Building beyond code</h3>
            <p>Engineering happens in teams. Teams work best when people communicate clearly and challenge each other thoughtfully.</p>

            <div className="thought-group">
              <p>Leading means listening first. Understanding what's blocking people, what trade-offs they're wrestling with.</p>
            </div>

            <div className="thought-group offset">
              <p>Building for others to build on. Mentoring engineers, documenting architectural decisions, creating tools that multiply team effectiveness.</p>
              <p>The best code makes other people's work easier.</p>
            </div>
          </article>

          <article
            ref={(el) => (sectionsRef.current[3] = el)}
            className="narrative-section"
            data-semantic="intelligence"
          >
            <h3>What I value when working with others</h3>
            <p>Honesty over polish.</p>

            <div className="thought-group">
              <p>"I don't know, but I'll figure it out" beats pretending to have all the answers.</p>
              <p>The best collaborations: people who ask hard questions, push back on assumptions, care more about getting it right than being right.</p>
            </div>

            <div className="thought-group offset">
              <p>Code that explains itself. Decisions with clear reasoning. Upfront about constraints and trade-offs.</p>
              <p>Engineering is decision-making under uncertainty. Be thoughtful. Willing to revisit when new information emerges.</p>
            </div>
          </article>

          <div className="page-cta">
            <Link to="/contact">Get in touch →</Link>
          </div>
        </div>

        <aside ref={asideRef} className="signals-column">
          <div className="signal">Systems over solutions</div>
          <div className="signal">Question first, build second</div>
          <div className="signal">Simplicity is engineered</div>
          <div className="signal">Code for six months from now</div>
          <div className="signal">Production is the real test</div>
          <div className="signal">Infrastructure before models</div>
          <div className="signal">Listen before leading</div>
          <div className="signal">Build for others to build on</div>
          <div className="signal">Honest over polished</div>
          <div className="signal">Clarity over cleverness</div>
          <div className="signal">Decide, then adapt</div>
        </aside>
      </div>
    </section>
  );
}
