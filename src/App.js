import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [texto, setTexto] = useState('');

  useEffect(() => {
    document.title = texto || 'Título Dinâmico';
  }, [texto]);

  return (
    <div className="container">
      <h2>Título Dinâmico da Página</h2>

      <input
        type="text"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Digite algo..."
        className="input-texto"
      />

      <p className="texto-digitado">Texto digitado: {texto}</p>
    </div>
  );
}

export default App;
