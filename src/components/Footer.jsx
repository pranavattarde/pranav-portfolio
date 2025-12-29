import "./Footer.css";

export default function Footer() {
  return (
    <footer className="system-footer">
      <div className="footer-signal">
        <div className="signal-line"></div>
        <div className="completion-mark">●</div>
        <div className="signal-line"></div>
      </div>

      <div className="footer-identity">
        <div className="identity-mark">PRANAV ATTARDE</div>
        <div className="copyright-mark">
          © Pranav Attarde, 2025
        </div>
        <div className="system-timestamp">
          {new Date().getFullYear()} — SYSTEM ACTIVE
        </div>
      </div>

      <div className="footer-baseline">
        <div className="baseline-indicator"></div>
      </div>
    </footer>
  );
}
