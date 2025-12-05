import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import './ZoraPage.css'

function ZoraPage() {
  const leaderboardData = [
    { name: 'GPT 5.1', score: 78.2, variance: 3.1 },
    { name: 'Anthropic Claude Opus 4.5', score: 76.3, variance: 2.7 },
    {
      name: 'Gemini 3 Pro (utilising accelerated model as appropriate)',
      score: 74.6,
      variance: 2.3
    },
    { name: 'Grok 4', score: 68.9, variance: 2.5 },
    {
      name: 'Llama 4 (Scout/Maverick/Behemoth as appropriate)',
      score: 65.7,
      variance: 3.7
    }
  ]

  return (
    <div className="zora-page">
      <Navbar />

      <header className="zora-header">
        <div className="header-content">
          <div className="zora-hero-shell">
            <div className="zora-hero-pill">
              <span className="pill-dot" />
              <span className="pill-label">ZORA evaluation environment</span>
              <span className="pill-divider" />
              <span className="pill-meta">Deliverable-level · Domain-grounded · Auditable</span>
            </div>

            <div className="zora-hero-main">
              <h1 className="hero-headline">
                Domain-grounded evaluations for frontier models
              </h1>
              <p className="zora-hero-subtitle">
                From synthetic prompts to real artifacts – ZORA scores models on how well they produce
                work that professionals can actually use.
              </p>

              <div className="zora-hero-actions">
                <Link to="/book-demo" className="cta-button">
                  Get in touch
                </Link>
                <span className="zora-hero-secondary">
                  See how your stack performs on deliverable-level tasks across finance, law, science,
                  and engineering.
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="zora-main">
        <section className="intro-section">
          <div className="content-wrapper">
            <p className="intro-text">
              Vedron is building the operating layer for practical AI. We turn elite human judgment
              into structured signals that teach models how to perform better at scale. Our
              proprietary evaluation environment – ZORA – replaces synthetic tests with
              deliverable-level tasks, creating the gold standard for model competence. Every
              interaction compounds into alignment, safety, and agentic workflows that enterprises can
              trust. ZORA is where AI stops guessing and starts working – unlocking trillion-dollar
              productivity gains.
            </p>
          </div>
        </section>

        <section className="leaderboard-section">
          <div className="content-wrapper">
            <div className="leaderboard-header">
              <h2 className="section-title">ZORA – v2 leaderboard</h2>
              <p className="leaderboard-subtitle">
                Scores represent deliverable-level competence across finance, law, science, math, and
                engineering under calibrated rubric frameworks.
              </p>
            </div>

            <div className="leaderboard">
              {leaderboardData.map((model, index) => (
                <div key={index} className="leaderboard-item">
                  <div className="leaderboard-main-row">
                    <div className="model-meta">
                      <span className="model-rank">#{index + 1}</span>
                      <div className="model-name">{model.name}</div>
                    </div>
                    <div className="model-score">
                      <span className="score-value">{model.score}%</span>
                      <span className="score-variance">± {model.variance}%</span>
                    </div>
                  </div>

                  <div className="score-bar">
                    <div
                      className="score-fill"
                      style={{ width: `${model.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="positioning-section">
          <div className="content-wrapper">
            <h2 className="section-title">Positioning</h2>
            <p className="section-text">
              Most benchmarks measure generalized capability; ZORA measures decision-adjacent
              competence. We run domain-specific evaluations that reflect the artifacts professionals
              rely on – including valuation writeups, legal research notes, analytical proofs, design
              specifications – and score them within methodologically rigorous pipelines that
              emphasize provenance and auditability.
            </p>
          </div>
        </section>

        <section className="what-we-measure-section">
          <div className="content-wrapper">
            <h2 className="section-title">What we measure</h2>
            <div className="measure-grid">
              <div className="measure-item">
                <h3>Grounding &amp; Evidence Use</h3>
                <p>source adherence, citations, and factual integrity</p>
              </div>
              <div className="measure-item">
                <h3>Reasoning &amp; Structure</h3>
                <p>coherence, completeness, and logical traceability</p>
              </div>
              <div className="measure-item">
                <h3>Operational Utility</h3>
                <p>accept-amend-deploy fitness within real workflows</p>
              </div>
              <div className="measure-item">
                <h3>Risk &amp; Controls</h3>
                <p>proper surfacing of material risks and mitigation stance</p>
              </div>
            </div>
          </div>
        </section>

        <section className="domain-coverage-section">
          <div className="content-wrapper">
            <h2 className="section-title">Initial domain coverage</h2>
            <div className="domain-grid">
              <div className="domain-item">
                <h3>Finance</h3>
                <p>valuation memos, sensitivity analyses, market theses, diligence briefs</p>
              </div>
              <div className="domain-item">
                <h3>Law</h3>
                <p>research notes, client advisories, matter outlines, policy synopses</p>
              </div>
              <div className="domain-item">
                <h3>Science &amp; Math</h3>
                <p>proof sketches, experiment plans, error/sensitivity analyses</p>
              </div>
              <div className="domain-item">
                <h3>Engineering</h3>
                <p>architecture diagrams, protocol specs, reliability notes</p>
              </div>
            </div>
          </div>
        </section>

        <section className="method-highlights-section">
          <div className="content-wrapper">
            <h2 className="section-title">Method highlights</h2>
            <div className="method-grid">
              <div className="method-item">
                <h3>Task design</h3>
                <p>
                  deliverables defined with practitioner coauthors and mapped to real time/quality
                  constraints
                </p>
              </div>
              <div className="method-item">
                <h3>Source packs</h3>
                <p>
                  curated evidence to enforce grounded outputs and minimize hallucination risk
                </p>
              </div>
              <div className="method-item">
                <h3>Rubric frameworks</h3>
                <p>
                  multi-criterion scoring aligned to domain norms and inter-rater reliability
                  procedures
                </p>
              </div>
              <div className="method-item">
                <h3>Governance</h3>
                <p>
                  controlled environments, reviewer calibration, and disagreement auditing to surface
                  edge cases
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="trust-section">
          <div className="content-wrapper">
            <h2 className="section-title">Trust posture</h2>
            <div className="trust-items">
              <p>Privacy-preserving operations</p>
              <p>Human-supervised scoring</p>
              <p>Secure evaluation environments</p>
            </div>
          </div>
        </section>

        <section className="cta-section">
          <div className="content-wrapper">
            <div className="cta-buttons">
              <button className="cta-btn">Request results</button>
              <button className="cta-btn">Read methods</button>
              <button className="cta-btn">Collaborate on studies</button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default ZoraPage
