import { NavLink } from 'react-router-dom'

export function Navbar({ favouritesCount }) {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <NavLink to="/" className="brand" aria-label="CineFind Home">
          <span className="brand-icon" aria-hidden="true">
            <svg
              viewBox="0 0 36 36"
              width="34"
              height="34"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient
                  id="cinefind-logo-grad"
                  x1="2"
                  y1="2"
                  x2="34"
                  y2="34"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#fde68a" />
                  <stop offset="55%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#d97706" />
                </linearGradient>
              </defs>
              <rect
                x="1.5"
                y="1.5"
                width="33"
                height="33"
                rx="9"
                fill="#0b1020"
                stroke="url(#cinefind-logo-grad)"
                strokeWidth="1.75"
              />
              <circle
                cx="18"
                cy="18"
                r="9.5"
                stroke="url(#cinefind-logo-grad)"
                strokeWidth="1.75"
                strokeDasharray="3.5 2.5"
              />
              <path
                d="M15.5 13.8L22.5 18L15.5 22.2V13.8Z"
                fill="url(#cinefind-logo-grad)"
              />
            </svg>
          </span>
          <span className="brand-wordmark">
            Cine<span className="brand-accent">Find</span>
          </span>
        </NavLink>

        <nav className="nav-links" aria-label="Main navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `nav-link ${isActive ? 'is-active' : ''}`
            }
          >
            Discover
          </NavLink>
          <NavLink
            to="/favourites"
            className={({ isActive }) =>
              `nav-link ${isActive ? 'is-active' : ''}`
            }
          >
            Favourites
            <span className="nav-badge">{favouritesCount}</span>
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
