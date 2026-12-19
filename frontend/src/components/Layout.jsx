import React, { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { LayoutDashboard, List, PlusCircle, Menu, X, ShieldCheck } from 'lucide-react'

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/incidents', label: 'All Incidents', icon: List },
  { to: '/incidents/new', label: 'Create Incident', icon: PlusCircle }
]

// Title shown in the top bar for each route
const getPageTitle = (pathname) => {
  if (pathname === '/') return 'Dashboard'
  if (pathname === '/incidents') return 'All Incidents'
  if (pathname === '/incidents/new') return 'Create Incident'
  if (/^\/incidents\/[^/]+\/edit$/.test(pathname)) return 'Edit Incident'
  if (/^\/incidents\/[^/]+$/.test(pathname)) return 'Incident Details'
  return 'IncidentIQ'
}

const Layout = ({ children }) => {
  const { pathname } = useLocation()
  const [navOpen, setNavOpen] = useState(false)

  // Close the mobile menu whenever the page changes
  useEffect(() => {
    setNavOpen(false)
  }, [pathname])

  return (
    <div className={`app-shell ${navOpen ? 'nav-open' : ''}`}>
      <aside className="sidebar">
        <Link to="/" className="sidebar-brand" style={{ textDecoration: 'none' }}>
          <span className="brand-mark">
            <ShieldCheck size={18} />
          </span>
          <span>IncidentIQ</span>
        </Link>

        <div className="nav-section-label">Workspace</div>
        <nav className="sidebar-nav">
          {navItems.map(item => (
            <NavLink key={item.to} to={item.to} end={item.end} className="nav-link">
              <item.icon size={18} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">Engineering incident tracker</div>
      </aside>

      {navOpen && <div className="sidebar-overlay" onClick={() => setNavOpen(false)} />}

      <div className="app-main">
        <header className="topbar">
          <button
            className="icon-button menu-toggle"
            onClick={() => setNavOpen(open => !open)}
            aria-label={navOpen ? 'Close navigation' : 'Open navigation'}
          >
            {navOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
          <div className="topbar-title">{getPageTitle(pathname)}</div>
          <div className="topbar-actions">
            <Link to="/incidents/new" className="btn btn-primary btn-sm">
              <PlusCircle size={16} />
              <span className="hide-sm">New incident</span>
            </Link>
            <span className="avatar" aria-hidden="true">IE</span>
          </div>
        </header>

        <main className="page">{children}</main>
      </div>
    </div>
  )
}

export default Layout
