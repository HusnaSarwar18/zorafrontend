import { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import './SearchRolesPage.css'

function SearchRolesPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDomain, setSelectedDomain] = useState('all')

  const roles = [
    {
      id: 1,
      title: 'Legal Evaluator',
      domain: 'Legal',
      pay: '$85/hr',
      description: 'Review legal documents and provide structured evaluations'
    },
    {
      id: 2,
      title: 'Financial Analyst',
      domain: 'Finance',
      pay: '$90/hr',
      description: 'Evaluate financial models and valuation memos'
    },
    {
      id: 3,
      title: 'Scientific Reviewer',
      domain: 'Science',
      pay: '$80/hr',
      description: 'Assess scientific proofs and experiment plans'
    },
    {
      id: 4,
      title: 'Engineering Specialist',
      domain: 'Engineering',
      pay: '$88/hr',
      description: 'Review architecture diagrams and protocol specs'
    },
    {
      id: 5,
      title: 'Academic Evaluator',
      domain: 'Academic',
      pay: '$75/hr',
      description: 'Grade academic work using rubric frameworks'
    },
    {
      id: 6,
      title: 'Math Proof Reviewer',
      domain: 'Science',
      pay: '$82/hr',
      description: 'Evaluate mathematical proofs and analyses'
    }
  ]

  const domains = ['all', 'Legal', 'Finance', 'Science', 'Engineering', 'Academic']

  const filteredRoles = roles.filter((role) => {
    const query = searchTerm.toLowerCase()
    const matchesSearch =
      role.title.toLowerCase().includes(query) ||
      role.description.toLowerCase().includes(query)

    const matchesDomain = selectedDomain === 'all' || role.domain === selectedDomain

    return matchesSearch && matchesDomain
  })

  return (
    <div className="search-roles-page">
      <Navbar />

      <header className="search-roles-header">
        <div className="header-content">
          <div className="search-hero-shell">
            <div className="search-hero-pill">
              <span className="pill-dot" />
              <span className="pill-label">Expert networks for AI evaluation</span>
            </div>

            <div className="search-hero-main">
              <h1 className="hero-headline">Search roles</h1>
              <p className="header-subtitle">
                Find best-in-class AI roles where your expertise shapes how models are built,
                evaluated, and deployed.
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="search-main">
        <section className="search-section">
          <div className="content-wrapper">
            <div className="search-filters">
              <div className="search-bar">
                <label htmlFor="role-search" className="search-label">
                  Search by title or keywords
                </label>
                <div className="search-input-shell">
                  <input
                    id="role-search"
                    type="text"
                    placeholder="Search roles (e.g. legal, finance, rubric)..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="search-input"
                  />
                </div>
              </div>

              <div className="filters-row">
                <div className="filters-label">Filter by domain</div>
                <div className="domain-filters">
                  {domains.map((domain) => (
                    <button
                      key={domain}
                      type="button"
                      className={`domain-filter ${
                        selectedDomain === domain ? 'active' : ''
                      }`}
                      onClick={() => setSelectedDomain(domain)}
                    >
                      {domain.charAt(0).toUpperCase() + domain.slice(1)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="results-meta">
                <span className="results-count">
                  {filteredRoles.length} role{filteredRoles.length !== 1 ? 's' : ''} found
                </span>
              </div>
            </div>

            <div className="roles-grid">
              {filteredRoles.map((role) => (
                <article key={role.id} className="role-card">
                  <header className="role-header">
                    <div>
                      <h3 className="role-title">{role.title}</h3>
                      <span className="role-domain-tag">{role.domain}</span>
                    </div>
                    <span className="role-pay">{role.pay}</span>
                  </header>

                  <p className="role-description">{role.description}</p>

                  <div className="role-footer">
                    <button type="button" className="apply-button">
                      Apply now
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {filteredRoles.length === 0 && (
              <div className="no-results">
                <p>No roles found matching your criteria.</p>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default SearchRolesPage
