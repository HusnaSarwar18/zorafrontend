import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import './ForBusinessesPage.css'

function ForBusinessesPage() {
  return (
    <div className="for-businesses-page">
      <Navbar />

      {/* HERO SECTION */}
      <header className="for-businesses-header">
        <div className="fb-header-inner">
          <div className="fb-hero-copy">
            <div className="fb-hero-eyebrow">
              <span className="fb-dot" />
              For AI labs, infra teams & enterprise leaders
            </div>

            <h1 className="hero-headline">
              Build <span>practical intelligence</span> with Vedron.
            </h1>

            <p className="fb-hero-subtitle">
              We design evaluation programs, alignment workflows, and agent orchestration
              that turn experimental models into production-grade systems.
            </p>

            <div className="fb-hero-cta-row">
              <Link to="/book-demo" className="fb-cta-primary">
                Book a demo <span>↗</span>
              </Link>
              <p className="fb-cta-note">No slides. Live product walkthrough tailored to your stack.</p>
            </div>

            <div className="fb-hero-meta-row">
              <div className="fb-meta-pill">
                <span>📊</span> Model &amp; system-level evaluation
              </div>
              <div className="fb-meta-pill">
                <span>🛡️</span> Alignment &amp; safety centric
              </div>
              <div className="fb-meta-pill">
                <span>🤝</span> Partner, not just a vendor
              </div>
            </div>
          </div>

          <div className="fb-hero-card">
            <div className="fb-hero-card-header">
              <p className="fb-hero-card-label">Sample engagement snapshot</p>
              <span className="fb-hero-card-badge">4–8 weeks</span>
            </div>
            <ul className="fb-hero-card-list">
              <li>
                <span className="fb-hero-card-dot" />
                Map critical tasks &amp; model touchpoints across your workflows.
              </li>
              <li>
                <span className="fb-hero-card-dot" />
                Stand up evaluation suites with calibrated human reviewers.
              </li>
              <li>
                <span className="fb-hero-card-dot" />
                Ship alignment signals + governance checkpoints into production.
              </li>
            </ul>
          </div>
        </div>
      </header>

      {/* SUBHEAD / NARRATIVE */}
      <section className="subhead-section">
        <div className="content-wrapper">
          <div className="subhead-card">
            <p className="subhead-text">
              Vedron partners with frontier AI labs and enterprise teams to design domain-grounded
              pilots, execute evaluation programs, and provide benchmark access. Our deliverables
              help leaders understand model readiness, alignment gaps, and deployment-adjacent risks –
              and close them with structured signals.
            </p>
          </div>
        </div>
      </section>

      {/* ENGAGEMENT MODES */}
      <section className="engagement-modes-section">
        <div className="content-wrapper">
          <h2 className="section-title">Engagement modes</h2>
          <p className="section-kicker">
            Start focused, then scale across lines of business as confidence grows.
          </p>
          <div className="modes-grid">
            <div className="mode-item">
              <div className="mode-icon">📈</div>
              <h3>Benchmark access</h3>
              <p>
                Domain-specific performance views for finance, law, science, math, engineering,
                academia and more. Compare models on the metrics that actually matter for your org.
              </p>
              <ul className="mode-bullets">
                <li>Production-adjacent task design</li>
                <li>Cross-model comparison views</li>
                <li>Slice &amp; dice by domain, difficulty, or risk</li>
              </ul>
            </div>
            <div className="mode-item">
              <div className="mode-icon">🧪</div>
              <h3>Evaluation pilots</h3>
              <p>
                Scoped task suites, rubric scoring, variance analysis, and action recommendations
                that connect evaluation to roadmap decisions.
              </p>
              <ul className="mode-bullets">
                <li>Rubric design &amp; reviewer calibration</li>
                <li>Variance and error pattern analysis</li>
                <li>Prioritized remediation plan</li>
              </ul>
            </div>
            <div className="mode-item">
              <div className="mode-icon">🤖</div>
              <h3>Alignment &amp; agents</h3>
              <p>
                Feedback loops and supervised workflows that raise operational reliability and keep
                agents aligned with policy, safety and business constraints.
              </p>
              <ul className="mode-bullets">
                <li>Alignment signal and reward shaping</li>
                <li>Agent orchestration blueprints</li>
                <li>Guardrails &amp; governance integration</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT YOU GET */}
      <section className="what-you-get-section">
        <div className="content-wrapper">
          <h2 className="section-title">What you get</h2>
          <p className="section-kicker">
            Concrete artifacts you can plug into both research and production workflows.
          </p>
          <div className="deliverables-grid">
            <div className="deliverable-item">
              <span className="deliverable-tag">Design</span>
              <h3>Methods note</h3>
              <p>
                Task definitions, sources, rubric criteria, and reviewer calibration plan—capturing
                the full methodology so results are reproducible and auditable.
              </p>
            </div>
            <div className="deliverable-item">
              <span className="deliverable-tag">Insight</span>
              <h3>Analytics report</h3>
              <p>
                Scoring distributions, error taxonomy, risk summaries, and remediation paths that
                connect model behavior to product, infra and policy decisions.
              </p>
            </div>
            <div className="deliverable-item">
              <span className="deliverable-tag">Execution</span>
              <h3>Operational guidance</h3>
              <p>
                Alignment signal design, agent orchestration patterns, and governance checkpoints
                that can be wired into your existing stack.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST / GUARANTEES */}
      <section className="trust-section">
        <div className="content-wrapper trust-inner">
          <div className="trust-items">
            <span className="trust-pill">Privacy-preserving operations</span>
            <span className="trust-pill">Human-supervised methods</span>
            <span className="trust-pill">Secure, isolated environments</span>
          </div>
          <div className="trust-cta-block">
            <p className="trust-copy">
              Share your current AI stack and risk constraints. We&apos;ll map a path from
              experimentation to reliable deployment.
            </p>
            <Link to="/book-demo" className="cta-button-large">
              Book a demo
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default ForBusinessesPage
