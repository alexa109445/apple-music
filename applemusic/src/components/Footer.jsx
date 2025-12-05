import "../index.css";

function Footer() {
  return (
    <footer className="footer py-4 px-3 text-white">
      <div className="d-flex justify-content-center flex-wrap gap-2 mb-3">
        <span>Italia</span>
        <span className="divider">|</span>
        <span>English (UK)</span>
      </div>
      <div className="text-center small mb-3">
        Copyright © 2024 Apple Inc. Tutti i diritti riservati.
      </div>
      <div className="d-flex justify-content-center flex-wrap gap-3 small">
        <span>Condizioni dei servizi internet</span>
        <span>|</span>
        <span>Apple Music e privacy</span>
        <span>|</span>
        <span>Avviso sui cookie</span>
        <span>|</span>
        <span>Supporto</span>
        <span>|</span>
        <span>Feedback</span>
      </div>
    </footer>
  );
}

export default Footer;
