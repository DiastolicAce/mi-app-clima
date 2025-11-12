import React, { useState, useEffect } from 'react';
import './App.css';

function App() {

  const [clima, setClima] = useState(null); 
  const [cargando, setCargando] = useState(true); 
  const [ciudad, setCiudad] = useState("Hermosillo"); 

  
  useEffect(() => {
    
    const obtenerClima = async () => {
    
      if (!ciudad) return;

      setCargando(true); 
      try {
        const apiKey = '6026f23afa1745a9b8d171249251211'; 
        const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${ciudad}&lang=es`;

        const respuesta = await fetch(url);
        const datos = await respuesta.json(); 

        if (datos.error) {
          alert(datos.error.message);
          setClima(null); 
        } else {
          
          setClima(datos);
        }
      } catch (error) {
        console.error("Error al obtener datos:", error);
        alert("No se pudo conectar al servidor del clima.");
      } finally {
        
        setCargando(false);
      }
    };

    obtenerClima(); 
  }, []); 

  
  return (
    <div className="App">
      <header className="App-header">
        <h1>App del Clima con React</h1>

        {cargando && <p>Cargando datos...</p>}

        {!cargando && clima && (
          <div className="tarjeta-clima">
            <h2>{clima.location.name}, {clima.location.country}</h2>
            <div className="info-clima">
                <img src={clima.current.condition.icon} alt={clima.current.condition.text} />
                <p className="temperatura">{clima.current.temp_c}°C</p>
            </div>
            <p>Condición: {clima.current.condition.text}</p>
            <p>Humedad: {clima.current.humidity}%</p>
          </div>
        )}
      </header>
    </div>
  );
}

export default App;
