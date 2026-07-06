import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import './Sidebar.css'

const navItems = [
  { to: '/', label: 'Dashboard', icon: 'dashboard' },
  { to: '/users', label: 'Users', icon: 'leaderboard' },
  { to: '/leaderboard', label: 'Leaderboard', icon: 'leaderboard' },
  { to: '/order', label: 'Order', icon: 'order' },
  { to: '/products', label: 'Products', icon: 'products' },
  { to: '/sales-report', label: 'Sales Report', icon: 'report' },
  { to: '/messages', label: 'Messages', icon: 'messages' },
  { to: '/settings', label: 'Settings', icon: 'settings' },
  { to: '/sign-out', label: 'Sign Out', icon: 'signout' },
]

function Icon({ name }) {
  switch (name) {
    case 'dashboard':
      return (
        <svg viewBox="0 0 20 20" width="18" height="18" fill="none">
          <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M10 10L13.5 6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )
    case 'leaderboard':
      return (
        <svg viewBox="0 0 20 20" width="18" height="18" fill="none">
          <rect x="3" y="10" width="3.5" height="7" rx="1" stroke="currentColor" strokeWidth="1.5" />
          <rect x="8.25" y="6" width="3.5" height="11" rx="1" stroke="currentColor" strokeWidth="1.5" />
          <rect x="13.5" y="3" width="3.5" height="14" rx="1" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      )
    case 'order':
      return (
        <svg viewBox="0 0 20 20" width="18" height="18" fill="none">
          <path d="M3 5h14l-1.2 8.5a2 2 0 01-2 1.7H6.2a2 2 0 01-2-1.7L3 5z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M6.5 5V4a3.5 3.5 0 017 0v1" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      )
    case 'products':
      return (
        <svg viewBox="0 0 20 20" width="18" height="18" fill="none">
          <path d="M3 6.5L10 3l7 3.5-7 3.5-7-3.5z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M3 6.5V13.5L10 17L17 13.5V6.5" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M10 10V17" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      )
    case 'report':
      return (
        <svg viewBox="0 0 20 20" width="18" height="18" fill="none">
          <path d="M3 15L7.5 9.5L11 12.5L17 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12.5 5H17V9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'messages':
      return (
        <svg viewBox="0 0 20 20" width="18" height="18" fill="none">
          <path d="M3 5.5A1.5 1.5 0 014.5 4h11A1.5 1.5 0 0117 5.5v7A1.5 1.5 0 0115.5 14H8l-4 3v-3H4.5A1.5 1.5 0 013 12.5v-7z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      )
    case 'settings':
      return (
        <svg viewBox="0 0 20 20" width="18" height="18" fill="none">
          <circle cx="10" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M10 3v1.5M10 15.5V17M17 10h-1.5M4.5 10H3M14.6 5.4l-1.1 1.1M6.5 13.5l-1.1 1.1M14.6 14.6l-1.1-1.1M6.5 6.5L5.4 5.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )
    case 'signout':
      return (
        <svg viewBox="0 0 20 20" width="18" height="18" fill="none">
          <path d="M8 17H4.5A1.5 1.5 0 013 15.5v-11A1.5 1.5 0 014.5 3H8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M13 13.5L17 10L13 6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M17 10H8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )
    default:
      return null
  }
}

export default function Sidebar() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        className="sidebar-toggle"
        aria-label="Toggle menu"
        onClick={() => setOpen((v) => !v)}
      >
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
          <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>

      {open && <div className="sidebar-backdrop" onClick={() => setOpen(false)} />}

      <aside className={`sidebar ${open ? 'sidebar--open' : ''}`}>
        <div className="sidebar-brand">
          <span className="sidebar-brand-icon">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
              <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" fill="white" />
            </svg>
          </span>
          <span className="sidebar-brand-name">Dabang</span>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? 'sidebar-link--active' : ''}`
              }
              onClick={() => setOpen(false)}
            >
              <span className="sidebar-link-icon">
                <Icon name={item.icon} />
              </span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-promo">
          <span className="sidebar-promo-icon">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
              <path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" fill="#6c5ce7" />
            </svg>
          </span>
          <p className="sidebar-promo-title">Dabang Pro</p>
          <p className="sidebar-promo-text">Get access to all features on trials</p>
          <button className="sidebar-promo-btn">Get Pro</button>
        </div>
      </aside>
    </>
  )
}
