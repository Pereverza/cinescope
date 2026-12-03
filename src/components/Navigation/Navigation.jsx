import { NavLink, Link } from "react-router-dom";
import s from "./Navigation.module.css";

const linkClass = ({ isActive }) =>
  isActive ? `${s.link} ${s.active}` : s.link;

function Navigation() {
  return (
    <header className={s.header}>
      <div className={`container ${s.inner}`}>
        <Link to="/" className={s.logo}>
          <span className={s.logoMark}>▶</span>
          <span>
            Cine<span className={s.logoAccent}>Scope</span>
          </span>
        </Link>
        <nav className={s.nav}>
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/movies" className={linkClass}>
            Search
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navigation;
