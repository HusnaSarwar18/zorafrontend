import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import './HomePage.css'

function HomePage() {
  return (
    <div className="home-page">
      <Navbar />

      <header className="home-header">
        <div className="header-content">
          <div className="hero-top-row">
            <div className="average-pay">Average pay: $79/hr</div>
            <div className="hero-tag">Remote only · Curated AI roles</div>
          </div>

          <h1 className="hero-headline">
            Engineer the next era of <span>AI</span>
          </h1>

          <h2 className="hero-subheadline">
            Find best-in-class AI roles where your expertise actually drives innovation.
            Fully remote. High-trust teams.
          </h2>

          <div className="cta-boxes">
            <Link to="/login" className="cta-box box-1">
              <div className="box-content">
                <div className="box-label">For engineers</div>
                <h3>Get started</h3>
                <p>Join Vedron and start contributing to real AI systems.</p>
              </div>
              <div className="box-arrow">→</div>
            </Link>

            <Link to="/search-roles" className="cta-box box-2">
              <div className="box-content">
                <div className="box-label">Browse roles</div>
                <h3>Search roles</h3>
                <p>Explore open positions across labs, infra and applied AI.</p>
              </div>
              <div className="box-arrow">→</div>
            </Link>
          </div>
        </div>
      </header>

      <section className="info-section">
        <p className="info-text">
          Vedron partners with generative AI labs, enterprise teams, and government agencies to
          connect top engineers with high-impact, long-horizon projects.
        </p>
      </section>

      <section className="demo-section">
        <Link to="/book-demo" className="demo-box">
          <div className="demo-box-content">
            <span className="demo-pill">For teams &amp; leaders</span>
            <h3>Book a demo</h3>
            <p>Shape tomorrow&apos;s AI infrastructure with us.</p>
          </div>
          <div className="demo-arrow">↗</div>
        </Link>
      </section>

      <section className="zora-section">
        <div className="zora-photo">
          <h2>ZORA</h2>
          <p className="zora-caption">Experimental agents for serious AI operations.</p>
        </div>
      </section>

      <section className="productivity-section">
        <h2>The productivity P&amp;L</h2>
        <p className="productivity-text">
          Understand how aligned AI systems compound output, not just headcount.
        </p>
      </section>

      <Footer />
    </div>
  )
}

export default HomePage
