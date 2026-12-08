
import { useEffect, useState } from 'react'
import './App.css'

interface DashboardData {
  total_hospitals: number
  total_patients: number
  total_doctors: number
  total_beds: number
  available_beds: number
  occupied_beds: number
  active_admissions: number
  total_appointments: number
  appointments_today: number
}

function App() {
  const [data, setData] = useState<DashboardData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchDashboard = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await fetch(
        'http://127.0.0.1:8000/api/v1/dashboard'
      )

      if (!response.ok) {
        throw new Error('Unable to load dashboard data')
      }

      const result = await response.json()
      setData(result)
    } catch {
      setError('Backend connection failed. Please start the LIFEOS API.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDashboard()
  }, [])

  const occupancy = data && data.total_beds > 0
    ? Math.round((data.occupied_beds / data.total_beds) * 100)
    : 0

  const stats = [
    { label: 'Total Hospitals', value: data?.total_hospitals ?? '—', icon: '✚', color: 'pink' },
    { label: 'Total Patients', value: data?.total_patients ?? '—', icon: '♡', color: 'purple' },
    { label: 'Medical Staff', value: data?.total_doctors ?? '—', icon: '⚕', color: 'blue' },
    { label: 'Appointments', value: data?.total_appointments ?? '—', icon: '▦', color: 'peach' },
  ]

  return (
    <div className="app-shell">

      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">L</div>
          <div>
            <h2>LIFEOS</h2>
            <span>Healthcare Intelligence</span>
          </div>
        </div>

        <div className="menu-label">MAIN MENU</div>

        <nav className="navigation">
          <a className="nav-link active" href="#dashboard">
            <span>⌂</span> Dashboard
          </a>
          <a className="nav-link" href="#hospitals">
            <span>✚</span> Hospitals
          </a>
          <a className="nav-link" href="#patients">
            <span>♡</span> Patients
          </a>
          <a className="nav-link" href="#doctors">
            <span>⚕</span> Doctors
          </a>
          <a className="nav-link" href="#appointments">
            <span>▦</span> Appointments
          </a>
          <a className="nav-link" href="#beds">
            <span>▤</span> Bed Management
          </a>
          <a className="nav-link" href="#admissions">
            <span>⇄</span> Admissions
          </a>
        </nav>

        <div className="menu-label tools-label">INTELLIGENCE</div>

        <nav className="navigation">
          <a className="nav-link" href="#analytics">
            <span>◫</span> Analytics
          </a>
          <a className="nav-link" href="#predictions">
            <span>✧</span> AI Predictions
          </a>
          <a className="nav-link" href="#settings">
            <span>⚙</span> Settings
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="support-card">
            <div className="support-icon">✦</div>
            <strong>Need assistance?</strong>
            <p>We're here to help you.</p>
            <button>Contact Support</button>
          </div>

          <div className="profile">
            <div className="avatar">A</div>
            <div>
              <strong>Administrator</strong>
              <span>System Manager</span>
            </div>
            <span className="profile-dots">•••</span>
          </div>
        </div>
      </aside>

      <main className="main-content" id="dashboard">

        <header className="topbar">
          <div className="breadcrumb">Pages / <strong>Dashboard</strong></div>
          <div className="top-actions">
            <span className="live-indicator">
              <i /> System Live
            </span>
            <button className="refresh-button" onClick={fetchDashboard}>
              ↻ <span>Refresh</span>
            </button>
            <div className="top-avatar">A</div>
          </div>
        </header>

        <section className="welcome-section">
          <div>
            <div className="eyebrow">WEDNESDAY, DECEMBER 9</div>
            <h1>Good day, Administrator <span>♡</span></h1>
            <p>Here's what's happening across your healthcare network today.</p>
          </div>
          <div className="welcome-tag">✧ LIFEOS Intelligence</div>
        </section>

        {error && <div className="error-message">{error}</div>}

        {loading && (
          <div className="loading-message">Loading your LIFEOS dashboard...</div>
        )}

        <section className="stats-grid">
          {stats.map((stat) => (
            <div className="stat-card" key={stat.label}>
              <div className={`stat-icon ${stat.color}`}>{stat.icon}</div>
              <div className="stat-label">{stat.label}</div>
              <div className="stat-value">
                {loading ? '...' : stat.value.toLocaleString()}
              </div>
              <div className="stat-note">Live database data</div>
            </div>
          ))}
        </section>

        <section className="middle-grid">

          <div className="panel occupancy-panel">
            <div className="panel-heading">
              <div>
                <h3>Bed Occupancy</h3>
                <p>Hospital capacity overview</p>
              </div>
              <span className="small-badge">Live</span>
            </div>

            <div className="occupancy-content">
              <div
                className="occupancy-ring"
                style={{
                  background: `conic-gradient(#e85d9e ${occupancy * 3.6}deg, #f7e6ed 0deg)`
                }}
              >
                <div className="ring-inner">
                  <strong>{loading ? '—' : `${occupancy}%`}</strong>
                  <span>Occupied</span>
                </div>
              </div>

              <div className="occupancy-details">
                <div className="legend-item">
                  <i className="legend-pink" />
                  <div>
                    <strong>{data?.occupied_beds ?? '—'}</strong>
                    <span>Occupied beds</span>
                  </div>
                </div>
                <div className="legend-item">
                  <i className="legend-light" />
                  <div>
                    <strong>{data?.available_beds ?? '—'}</strong>
                    <span>Available beds</span>
                  </div>
                </div>
                <div className="total-beds">
                  Total capacity: <strong>{data?.total_beds ?? '—'}</strong>
                </div>
              </div>
            </div>
          </div>

          <div className="panel admissions-panel">
            <div className="panel-heading">
              <div>
                <h3>Admission Overview</h3>
                <p>Current hospital activity</p>
              </div>
              <div className="admission-symbol">♡</div>
            </div>

            <div className="admission-number">
              {loading ? '—' : data?.active_admissions ?? 0}
            </div>
            <div className="admission-caption">Active admissions</div>

            <div className="admission-footer">
              <span className="status-dot" />
              <span>Patients currently admitted</span>
            </div>
          </div>

        </section>

        <section className="bottom-grid">

          <div className="panel appointments-panel">
            <div className="panel-heading">
              <div>
                <h3>Appointments</h3>
                <p>Today's appointment activity</p>
              </div>
              <span className="calendar-icon">▦</span>
            </div>

            <div className="appointment-number">
              {loading ? '—' : data?.appointments_today ?? 0}
            </div>
            <p className="appointment-description">Appointments scheduled today</p>
            <div className="appointment-progress">
              <div />
            </div>
          </div>

          <div className="panel system-panel">
            <div className="panel-heading">
              <div>
                <h3>System Health</h3>
                <p>LIFEOS infrastructure status</p>
              </div>
              <span className="health-icon">✓</span>
            </div>

            <div className="system-row">
              <span>Backend API</span>
              <strong><i /> Operational</strong>
            </div>
            <div className="system-row">
              <span>PostgreSQL Database</span>
              <strong><i /> Connected</strong>
            </div>
            <div className="system-row">
              <span>Dashboard Service</span>
              <strong><i /> Active</strong>
            </div>
          </div>

        </section>

        <footer className="footer">
          <span>© 2026 LIFEOS Healthcare Intelligence</span>
          <span>One Platform. Every Hospital. Smarter Healthcare. ♡</span>
        </footer>

      </main>
    </div>
  )
}

export default App
