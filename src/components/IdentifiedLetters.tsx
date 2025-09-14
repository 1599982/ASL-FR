import React from "react";


// Muestra las letras identificadas, centrado y con el texto más arriba
const IdentifiedLetters = () => (
  <div style={{
    marginBottom: 10,
    marginTop: 0,
    minHeight: 70
  }}
    >   
    <div style={{ fontSize: 14, color: "#222", fontWeight: 400, marginBottom: 0 }}></div>
      <div style={{ fontSize: 42, fontWeight: 900, color: "#222", marginTop: 0, letterSpacing: 2 }}></div>
  </div>
);

export default IdentifiedLetters;