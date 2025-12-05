import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import './StartWorkingPage.css'

function StartWorkingPage() {
  return (
    <div className="start-working-page">
      <Navbar />

      <header className="start-working-header">
        <div className="header-content">
          <div className="start-hero-shell">
            <div className="start-hero-pill">
              <span className="pill-dot" />
              <span className="pill-label">Vedron contributors</span>
              <span className="pill-divider" />
              <span className="pill-meta">Finance · Law · Science · Math · Engineering</span>
            </div>

            <div className="start-hero-main">
              <h1 className="hero-headline">
                Operate at the frontier of evaluation science
              </h1>
              <p className="hero-subtitle">
                Turn real-domain judgment into the signals that teach and govern AI systems.
              </p>

              <div className="hero-actions">
                <Link to="/login" className="cta-button">
                  Start working
                </Link>
                <span className="hero-secondary-text">
                  Join a curated network of reviewers, educators, and practitioners.
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="start-working-main">
        <section className="subhead-section">
          <div className="content-wrapper">
            <p className="subhead-text">
              Vedron engages practitioners and educators to convert lived domain judgment into
              structured evaluation signals. Contribute across finance, law, science, math, and
              engineering by reviewing artifacts, issuing rubric-based scores, and supplying
              alignment feedback that improves model reliability.
            </p>
          </div>
        </section>

        <section className="role-archetypes-section">
          <div className="content-wrapper">
            <h2 className="section-title">Role archetypes</h2>
            <p className="section-subtitle">
              Concrete slices of work where your expertise becomes a teachable signal.
            </p>

            <div className="roles-grid">
              <article className="role-card">
                <header className="role-card-header">
                  <h3>Legal</h3>
                  <span className="role-tag">Transactional · Regulatory</span>
                </header>
                <ul className="role-list">
                  <li>
                    Structuring intercreditor waterfalls to reconcile lender and sponsor priorities
                    in a distressed recap.
                  </li>
                  <li>
                    Drafting covenant carve-outs that survive change-of-control triggers.
                  </li>
                </ul>
                <p className="linguistic-cue">
                  (Linguistic cue: modal verbs for obligation, nested clauses for precision.)
                </p>
              </article>

              <article className="role-card">
                <header className="role-card-header">
                  <h3>Financial</h3>
                  <span className="role-tag">Modeling · Advisory</span>
                </header>
                <ul className="role-list">
                  <li>
                    Building a bespoke preferred equity LBO model with toggle mechanics for PIK
                    accrual and sponsor-friendly waterfalls.
                  </li>
                  <li>
                    Pressure-testing assumptions against management&apos;s hockey-stick projections
                    under layered sensitivity tables.
                  </li>
                </ul>
                <p className="linguistic-cue">
                  (Linguistic cue: numeric-heavy syntax, embedded conditionality, jargon
                  compression.)
                </p>
              </article>

              <article className="role-card">
                <header className="role-card-header">
                  <h3>Scientific / Mathematical</h3>
                  <span className="role-tag">Clinical · Quant</span>
                </header>
                <ul className="role-list">
                  <li>
                    Designing a Bayesian inference framework to quantify posterior uncertainty in
                    multi-arm clinical trials.
                  </li>
                  <li>
                    Ensuring convergence diagnostics meet reproducibility standards for regulatory
                    compliance.
                  </li>
                </ul>
                <p className="linguistic-cue">
                  (Linguistic cue: probabilistic hedging, symbolic references, logical operators.)
                </p>
              </article>

              <article className="role-card">
                <header className="role-card-header">
                  <h3>Engineering</h3>
                  <span className="role-tag">Systems · SRE</span>
                </header>
                <ul className="role-list">
                  <li>
                    Defining zero-downtime failover architecture for multi-region Kubernetes
                    clusters.
                  </li>
                  <li>
                    Embedding deterministic rollback protocols in SRE runbooks for SLA compliance.
                  </li>
                </ul>
                <p className="linguistic-cue">
                  (Linguistic cue: imperative tone, hierarchical structuring, acronym density.)
                </p>
              </article>

              <article className="role-card">
                <header className="role-card-header">
                  <h3>Academic</h3>
                  <span className="role-tag">Teaching · Assessment</span>
                </header>
                <ul className="role-list">
                  <li>
                    Constructing multi-tier rubrics for capstones on stochastic optimization
                    calibrated to Bloom&apos;s taxonomy.
                  </li>
                  <li>
                    Embedding peer-review checkpoints for iterative grading consistency and rubric
                    alignment.
                  </li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section className="workstreams-section">
          <div className="content-wrapper">
            <h2 className="section-title">Workstreams</h2>
            <p className="section-subtitle">
              Different ways your judgment shows up inside the product.
            </p>

            <div className="workstreams-grid">
              <div className="workstream-item">
                <h3>Evaluations</h3>
                <p>rubric application, structured commentary, score justification</p>
              </div>
              <div className="workstream-item">
                <h3>Alignment signals</h3>
                <p>exemplar corrections, references, and rationale maps for fine-tuning</p>
              </div>
              <div className="workstream-item">
                <h3>Agent workflows</h3>
                <p>
                  supervised sequences that exercise tool-use, multi-step reasoning, and escalation
                  rules
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="contributor-experience-section">
          <div className="content-wrapper">
            <h2 className="section-title">Contributor experience</h2>
            <p className="section-subtitle">
              A clear, structured path from application to ongoing collaboration.
            </p>

            <div className="experience-steps">
              <div className="step">
                <div className="step-badge">01</div>
                <h3>Apply</h3>
                <p>share domains, experience, and availability</p>
              </div>
              <div className="step">
                <div className="step-badge">02</div>
                <h3>Methods onboarding</h3>
                <p>rubric frameworks, reviewer calibration, governance brief</p>
              </div>
              <div className="step">
                <div className="step-badge">03</div>
                <h3>Contribute</h3>
                <p>steady project cadence, transparent scoping, recognized participation</p>
              </div>
            </div>
          </div>
        </section>

        <section className="assurances-section">
          <div className="content-wrapper">
            <h2 className="section-title">Assurances &amp; recognition</h2>
            <p className="section-subtitle">
              Guardrails for how we work with experts and the data they help us curate.
            </p>

            <div className="assurances-list">
              <p>Transparent scoping</p>
              <p>Ethical data handling</p>
              <p>Human supervision</p>
              <p>Recognition subject to consent</p>
            </div>

            <div className="assurances-cta">
              <Link to="/login" className="cta-button-large">
                Start working
              </Link>
              <span className="assurances-note">
                You&apos;ll create an account or sign in before accessing workspaces.
              </span>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default StartWorkingPage
