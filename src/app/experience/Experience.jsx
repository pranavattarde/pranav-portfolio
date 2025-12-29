import { useJourneyTracker } from "../../components/useJourneyTracker";
import Scene from "./Scene";
import "./experience.css";

export default function Experience() {
    useJourneyTracker("experience");

    // Temporarily bypass performance check
    return (
        <section className="page experience-page">
            <div className="experience-content">
                <p className="experience-intro">
                    Interactive 3D visualization of system architecture and engineering principles.
                </p>

                {/* Three.js Scene - loads only on this route */}
                <Scene />
            </div>
        </section>
    );
}
