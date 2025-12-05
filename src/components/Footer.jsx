import { Link } from 'react-router-dom'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo-mark">V</div>
            <div className="footer-brand-text">
              <span className="footer-brand-name">Vedron</span>
              <span className="footer-brand-tagline">
                Evaluation, alignment &amp; agentic workflows.
              </span>
            </div>
          </div>

          <div className="footer-columns">
            <div className="footer-section">
              <h3 className="footer-heading">For companies</h3>
              <div className="footer-links">
                <Link to="/for-businesses">Get in touch</Link>
                <Link to="/for-businesses">Support</Link>
                <a href="mailto:labs@vedron.ai">labs@vedron.ai</a>
              </div>
            </div>

            <div className="footer-section">
              <h3 className="footer-heading">Start working</h3>
              <div className="footer-links">
                <Link to="/start-working">Start working</Link>
                <Link to="/book-demo">Book a demo</Link>
              </div>
            </div>

            <div className="footer-section">
              <h3 className="footer-heading">Privacy-preserving data operations</h3>
              <div className="footer-meta">
                <p>Human-supervised workflows</p>
                <p>Secure evaluation environments</p>
              </div>
            </div>

            <div className="footer-section footer-section-single">
              <h3 className="footer-heading">Products</h3>
              <div className="footer-links">
                <Link to="/zora">ZORA</Link>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span className="footer-copy">
            © {new Date().getFullYear()} Vedron. All rights reserved.
          </span>
          <div className="footer-bottom-links">
            <button type="button" className="footer-pill">
              Evaluation science
            </button>
            <button type="button" className="footer-pill">
              Alignment methods
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
