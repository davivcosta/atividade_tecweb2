import React from 'react';
import { NavLink } from 'react-router-dom';
import '../styles/Navbar.css';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <h1>Gerenciador de Produtos</h1>
        </div>

        <ul className="navbar-menu">
          <li className="navbar-item">
            <NavLink
              to="/"
              className={({ isActive }) => isActive ? 'navbar-link active' : 'navbar-link'}
            >
              Início
            </NavLink>
          </li>

          <li className="navbar-item">
            <NavLink
              to="/cadastro"
              className={({ isActive }) => isActive ? 'navbar-link active' : 'navbar-link'}
            >
              Cadastro
            </NavLink>
          </li>

          <li className="navbar-item">
            <NavLink
              to="/listagem"
              className={({ isActive }) => isActive ? 'navbar-link active' : 'navbar-link'}
            >
              Listagem
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
}
