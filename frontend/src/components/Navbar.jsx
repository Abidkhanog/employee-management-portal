// src/components/Navbar.jsx
import { NavLink } from 'react-router-dom';
import '../styles/navbar.css';

const links = [
  { to: '/', label: 'Dashboard', end: true },
  { to: '/employees', label: 'Employee List', end: true },
  { to: '/employees/add', label: 'Add Employee', end: false },
];

function Navbar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span className="mark">EMS · 01</span>
        <span className="name">Employee Records</span>
      </div>

      <nav className="sidebar-nav">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) => `sidebar-link${isActive ? ' active' : ''}`}
          >
            <span className="dot" />
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">Internal Tools · v1.0</div>
    </aside>
  );
}

export default Navbar;
