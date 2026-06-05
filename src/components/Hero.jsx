import React, { useState } from 'react';

function Hero() {
  const [mensaje, setMensaje] = useState("Analiza las estadísticas de los favoritos y vota por tu candidato a levantar la Copa del Mundo.");
  const [interesado, setInteresado] = useState(false);

  const manejarInteres = () => {
    setInteresado(!interesado);
    if (!interesado) {
      setMensaje("¡Suscripción activa! Te enviaremos las alertas de los partidos y resultados en vivo.");
    } else {
      setMensaje("Analiza las estadísticas de los favoritos y vota por tu candidato a levantar la Copa del Mundo.");
    }
  };

  return (
    <header className="hero">
      <div className="hero-content">
        <h1>La Fiesta Máxima del Fútbol</h1>
        <p className="hero-text">{mensaje}</p>
        <button 
          className={`hero-btn ${interesado ? 'btn-success' : ''}`} 
          onClick={manejarInteres}
        >
          {interesado ? '¡Alertas Activadas! 🔔' : 'Recibir Alertas del Mundial'}
        </button>
      </div>
    </header>
  );
}

export default Hero;