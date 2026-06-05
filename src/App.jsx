import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Card from './components/Card';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <Hero />
      
      <main id="servicios" className="cards-section">
        <h2 className="section-title">Selecciones Favoritas</h2>
        <div className="cards-container">
          
          <Card 
            titulo="Argentina " 
            descripcion="Los actuales campeones del mundo buscan defender su corona con un plantel lleno de estrellas, experiencia y magia en el ataque." 
            datos=" Tres estrellas en el pecho. Historial impecable en tandas de penales y un juego enfocado en la posesión y efectividad en el área rival."
          />
          
          <Card 
            titulo="Ecuador" 
            descripcion="La Tri y su generación dorada. Un equipo que destaca por su increíble potencia física, velocidad por las bandas y una defensa implacable lista para hacer historia." 
            datos=" Clasificación histórica con la valla menos vencida. Promedio de edad de 23 años y un planteamiento táctico de contragolpe letal."
          />
          
          <Card 
            titulo="Brasil " 
            descripcion="El 'Joga Bonito' histórico. Una selección llena de alegría, regate impredecible y una plantilla diseñada para dominar cualquier escenario." 
            datos=" El único Pentacampeón del mundo. Máximo goleador histórico de las eliminatorias y un sistema ofensivo con 4 delanteros natos."
          />
          
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;