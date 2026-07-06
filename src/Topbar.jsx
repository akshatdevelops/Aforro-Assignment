import { useLocation } from 'react-router-dom'
import './Topbar.css'

export default function Topbar() {
  const location = useLocation()
  const title = location.pathname === '/users' ? 'Users' : 'Dashboard'

  return (
    <header className="topbar">
      <h1 className="topbar-title">{title}</h1>

      <div className="topbar-search">
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none">
          <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.6" />
          <path d="M13.5 13.5L17 17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
        <input type="text" placeholder="Search here..." />
      </div>

      <div className="topbar-actions">
        <button className="topbar-flag" aria-label="Language">
         {/*  <span className="topbar-flag-emoji">🇺🇸</span> */}
          <span className="topbar-flag-text">Eng (US)</span>
          <svg viewBox="0 0 12 8" width="10" height="7" fill="none">
            <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <button className="topbar-bell" aria-label="Notifications">
          <svg viewBox="0 0 20 20" width="18" height="18" fill="none">
            <path d="M10 3a4.5 4.5 0 00-4.5 4.5v2.6c0 .5-.18.97-.5 1.35L4 12.8c-.6.7-.12 1.8.8 1.8h10.4c.92 0 1.4-1.1.8-1.8l-1-1.35a2.1 2.1 0 01-.5-1.35V7.5A4.5 4.5 0 0010 3z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M8.2 16a1.9 1.9 0 003.6 0" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
          <span className="topbar-bell-dot" />
        </button>

        <div className="topbar-profile">
          <div className="topbar-avatar">M</div>
          <div className="topbar-profile-text">
            <span className="topbar-profile-name">Musfiq</span>
            <span className="topbar-profile-role">Admin</span>
          </div>
          <svg viewBox="0 0 12 8" width="10" height="7" fill="none">
            <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </header>
  )
}
