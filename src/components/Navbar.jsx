import { NavLink } from 'react-router-dom'

export function Navbar({ favouritesCount }) {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <NavLink to="/" className="brand">
          <span className="brand-mark" aria-hidden="true">
            CF
          </span>
          <span className="brand-name">CineFind</span>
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
