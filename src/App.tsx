
import React, { useState } from "react";
import CameraBox from "./components/CameraBox.tsx";
import SignLanguageBox from "./components/SignLanguageBox.tsx";
import IdentifiedLetters from "./components/IdentifiedLetters.tsx";
import AnimatedBackground from "./components/AnimatedBackground.tsx";



// Componente principal de la aplicación

function App() {
  // Estado para controlar desenfoque
  const [blur, setBlur] = useState(false);

  // Alterna desenfoque/enfoque
  const toggleBlur = () => setBlur((b) => !b);

  return (
    // Contenedor general con fondo animado
    <div style={{ position: "relative", minHeight: "100vh", overflow: "hidden" }}>
      <AnimatedBackground />
      {/* Overlay suave para el modo noche */}
      {blur && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          zIndex: 5,
          pointerEvents: "none",
          background: "rgba(15, 25, 45, 0.25)",
          transition: "all 1s cubic-bezier(0.4, 0, 0.2, 1)"
        }} />
      )}
      {/* Botón de enfoque en la esquina superior derecha */}
      <button
        onClick={toggleBlur}
        style={{
          position: "fixed",
          top: 30,
          right: 40,
          zIndex: 20,
          padding: "12px 28px",
          fontSize: 16,
          fontWeight: 700,
          borderRadius: 25,
          border: "none",
          background: blur 
            ? "linear-gradient(135deg, #667eea, #764ba2)" 
            : "linear-gradient(135deg, #2c3e50, #34495e)",
          color: "#fff",
          cursor: "pointer",
          boxShadow: blur 
            ? "0 8px 25px rgba(102, 126, 234, 0.4), 0 3px 10px rgba(0,0,0,0.3)" 
            : "0 8px 25px rgba(44, 62, 80, 0.4), 0 3px 10px rgba(0,0,0,0.3)",
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          transform: "translateY(0)",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)"
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-2px)";
          e.currentTarget.style.boxShadow = blur 
            ? "0 12px 35px rgba(102, 126, 234, 0.5), 0 5px 15px rgba(0,0,0,0.4)" 
            : "0 12px 35px rgba(44, 62, 80, 0.5), 0 5px 15px rgba(0,0,0,0.4)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = blur 
            ? "0 8px 25px rgba(102, 126, 234, 0.4), 0 3px 10px rgba(0,0,0,0.3)" 
            : "0 8px 25px rgba(44, 62, 80, 0.4), 0 3px 10px rgba(0,0,0,0.3)";
        }}
      >
        {blur ? "🔓 Enfocar" : "🔒 Desenfocar"}
      </button>
      {/* Contenedor de contenido con centrado horizontal y padding */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          padding: "30px 50px",
          maxWidth: 1600,
          margin: "0 auto"
        }}
      >
        {/* Título principal */}
        <div style={{
          position: "relative",
          marginBottom: 15
        }}>
          <h1 style={{
            fontFamily: '"Inter", "Segoe UI", system-ui, sans-serif',
            fontWeight: 800,
            fontSize: 40,
            margin: 0,
            letterSpacing: 2,
            textAlign: "left",
            color: "#ffffff",
            textShadow: "0 4px 12px rgba(0, 0, 0, 0.7), 0 2px 6px rgba(0, 0, 0, 0.5)",
            lineHeight: 1.1,
            background: "linear-gradient(135deg, #ffffff 0%, #f1f3f4 40%, #e8eaed 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            filter: "drop-shadow(0 3px 6px rgba(0, 0, 0, 0.4))",
            position: "relative",
            zIndex: 2
          }}>
            RECONOCIMIENTO DE<br />
            LENGUAJE DE SEÑAS
          </h1>
          {/* Efecto de resplandor detrás del texto */}
          <div style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05))",
            filter: "blur(20px)",
            zIndex: 1,
            borderRadius: "12px"
          }} />
        </div>
        {/* Contenedor de la cámara y el cuadro de señas */}
        <div style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "flex-start",
          marginTop: 20,
          gap: 100,
          width: "100%"
        }}>
          {/* Caja de la cámara */}
          <div style={{ flex: "0 0 500px", display: "flex", flexDirection: "column", alignItems: "center", zIndex: 15, position: "relative" }}>
            <CameraBox />
          </div>
          {/* Contenedor de letras identificadas y cuadro de señas */}
          <div style={{ flex: "0 0 700px", display: "flex", flexDirection: "column", alignItems: "center", zIndex: 15, position: "relative", marginLeft: "50px", marginTop: "-40px" }}>
            <IdentifiedLetters />
            <SignLanguageBox />
          </div>
        </div>
      </div>
    </div>
  );
}


export default App;
