import { useState } from "react";
import { useJourneyTracker } from "../../components/useJourneyTracker";
import "./contact.css";

export default function Contact() {
  useJourneyTracker("contact");
  const [showContextInterface, setShowContextInterface] = useState(false);
  const [responses, setResponses] = useState({
    what: "",
    why: "",
    help: "",
  });

  const contactOptions = [
    {
      label: "Email",
      link: "mailto:pranav@example.com",
    },
    {
      label: "LinkedIn",
      link: "https://linkedin.com/in/pranav",
      external: true,
    },
    {
      label: "GitHub",
      link: "https://github.com/pranav",
      external: true,
    },
  ];

  const questions = [
    {
      id: "what",
      label: "What are you trying to build or solve?",
    },
    {
      id: "why",
      label: "Why does it matter now?",
    },
    {
      id: "help",
      label: "What kind of help are you looking for?",
    },
  ];

  const generateMessage = () => {
    const message = `What I'm building/solving:
${responses.what || "(Not specified)"}

Why it matters now:
${responses.why || "(Not specified)"}

Help I'm looking for:
${responses.help || "(Not specified)"}`;

    const mailtoLink = `mailto:pranav@example.com?subject=Context from portfolio&body=${encodeURIComponent(message)}`;
    window.location.href = mailtoLink;
  };

  const handleInputChange = (id, value) => {
    setResponses((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  return (
    <section className="page contact-page">
      <h1>Get in touch.</h1>

      <p className="contact-intro">
        Choose your preferred way to connect.
      </p>

      <div className="contact-list">
        {contactOptions.map((option, index) => (
          <div key={index} className="contact-option">
            <a
              href={option.link}
              target={option.external ? "_blank" : undefined}
              rel={option.external ? "noopener noreferrer" : undefined}
              className="contact-link"
              data-cursor="exploration"
            >
              {option.label}
            </a>
          </div>
        ))}

        <div className="contact-option">
          <button
            className={`contact-link context-toggle${showContextInterface ? " active" : ""}`}
            onClick={() => setShowContextInterface(!showContextInterface)}
            data-cursor={showContextInterface ? "focused" : "exploration"}
          >
            Send context, not a pitch
          </button>
        </div>
      </div>

      {showContextInterface && (
        <div className="context-interface">
          {questions.map((question) => (
            <div key={question.id} className="context-field">
              <label htmlFor={question.id}>{question.label}</label>
              <textarea
                id={question.id}
                value={responses[question.id]}
                onChange={(e) => handleInputChange(question.id, e.target.value)}
                rows={3}
              />
            </div>
          ))}

          <button onClick={generateMessage} className="context-action" data-cursor="action">
            Generate message
          </button>
        </div>
      )}
    </section>
  );
}
