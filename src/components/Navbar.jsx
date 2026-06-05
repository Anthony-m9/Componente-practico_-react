import React, { useState } from 'react';

function Navbar() {
  const [menuAbierto, setMenuAbierto] = useState(false);

  const toggleMenu = () => {
    setMenuAbierto(!menuAbierto);
  };

  return (
    <nav className="navbar">
      <div className="logo">Mundial de Fútbol 🌍</div>
      
      <button className="menu-toggle" onClick={toggleMenu}>
        {menuAbierto ? '✖' : '☰'}
      </button>

      <ul className={`nav-links ${menuAbierto ? 'nav-active' : ''}`}>
        <li><a href="#">Inicio</a></li>
        <li><a href="#servicios">Selecciones</a></li>
        <li><a href="#contacto">Contacto</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;