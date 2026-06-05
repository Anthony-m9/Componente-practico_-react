import React from 'react';

function Footer() {
  const anioActual = new Date().getFullYear();

  return (
    <footer id="contacto" className="footer">
      <p>&copy; {anioActual} Guía del Mundial. Datos actualizados en tiempo real con React.</p>
    </footer>
  );
}

export default Footer;