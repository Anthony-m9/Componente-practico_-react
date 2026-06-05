import React, { useState } from 'react';

// 1. Añadimos 'datos' a las Props que recibe la tarjeta
function Card({ titulo, descripcion, datos }) {
  const [likes, setLikes] = useState(0);
  const [verMas, setVerMas] = useState(false);

  return (
    <div className="card">
      <h3>{titulo}</h3>
      <p>{descripcion}</p>
      
      {/* 2. Ahora este párrafo mostrará el texto único de cada país */}
      {verMas && (
        <p className="extra-info">
          {datos}
        </p>
      )}

      <div className="card-actions">
        <button className="btn-secondary" onClick={() => setVerMas(!verMas)}>
          {verMas ? 'Ocultar datos' : 'Ver Estadísticas'}
        </button>

        <button className="btn-like" onClick={() => setLikes(likes + 1)}>
          🏆 Votar: {likes}
        </button>
      </div>
    </div>
  );
}

export default Card;