import React, { useState, useEffect } from "react";

// Función para obtener la imagen de cada letra - usaremos rutas de public
const getSignImage = (letter: string) => {
  return `/assets/sign-language/${letter}.png`;
};

// Mapeo de letras a emojis como fallback
const emojiMap = {
  'A': '✊', 'B': '🤚', 'C': '👌', 'D': '👆', 'E': '✋',
  'F': '👌', 'G': '👉', 'H': '✌️', 'I': '🤙', 'J': '🤙',
  'K': '✌️', 'L': '👍', 'M': '✊', 'N': '✊', 'O': '👌',
  'P': '👉', 'Q': '👇', 'R': '✌️', 'S': '✊', 'T': '👍',
  'U': '✌️', 'V': '✌️', 'W': '🤟', 'X': '👆', 'Y': '🤙', 'Z': '👉'
};

const alphabet = Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i));

const BACKEND_URL = "http://161.132.54.35:5000"; // Ajusta si tu backend corre en otro host

const SignLanguageBox: React.FC = () => {
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [highlightedLetters, setHighlightedLetters] = useState<{ [key: string]: string }>({});

  // Polling continuo al backend
  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const res = await fetch(`${BACKEND_URL}/prediction`);
        const data = await res.json();

        // ✅ Guardamos cada letra con su color según mano
        const highlights: { [key: string]: string } = {};
        (data.hands || []).forEach((h: any) => {
          highlights[h.letter] = h.hand === 1 ? "red" : "blue";
        });
        setHighlightedLetters(highlights);
      } catch (err) {
        console.error("Error obteniendo predicciones:", err);
        setHighlightedLetters({});
      }
    }, 500); // consulta cada 0.5s para más fluidez

    return () => clearInterval(interval);
  }, []);

  const filteredAlphabet = alphabet.filter((letter) =>
    letter.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{
      background: "#7b819b",
      border: "4px solid #222",
      borderRadius: 28,
      marginTop: 20,
      padding: 0,
      width: 680,
      margin: "0 auto",
      position: "relative",
      boxShadow: "0 2px 12px rgba(0,0,0,0.10)",
      minHeight: 520,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "flex-start"
    }}>
      {/* Título y búsqueda */}
      <div style={{
        position: "absolute",
        top: -38,
        left: "50%",
        transform: "translateX(-50%)",
        background: "#7b819b",
        border: "4px solid #222",
        borderRadius: 18,
        padding: "8px 54px",
        fontSize: 32,
        fontWeight: 600,
        zIndex: 2,
        boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
        textAlign: "center",
        whiteSpace: "nowrap"
      }}>
        Lenguaje de señas
      </div>
      <div style={{ width: "90%", marginTop: 60, marginBottom: 18, display: "flex", justifyContent: "flex-end" }}>
        <input
          type="text"
          placeholder="Buscar letra..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          style={{
            padding: "8px 14px",
            borderRadius: 12,
            border: "2px solid #bfc2d6",
            fontSize: 16,
            outline: "none",
            width: 160,
            background: "#e3e4e8",
            color: "#222"
          }}
        />
      </div>
      {/* Grid del alfabeto */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(6, 1fr)",
        gap: 16,
        width: "92%",
        marginBottom: 20,
        maxHeight: "none",
        overflow: "visible",
        padding: "0 10px"
      }}>
        {filteredAlphabet.map((letter) => (
          <button
            key={letter}
            onClick={() => setSelectedLetter(selectedLetter === letter ? null : letter)}
            style={{
              aspectRatio: "1/1",
              borderRadius: 18,
              border: "none",
              background: highlightedLetters[letter]
                ? highlightedLetters[letter] === "red"
                  ? "rgba(239, 68, 68, 0.5)" // 🔴 mano izquierda
                  : "rgba(59, 130, 246, 0.5)" // 🔵 mano derecha
                : selectedLetter === letter
                ? "rgba(160, 132, 238, 0.3)"
                : "transparent",
              color: "#fff",
              fontWeight: 600,
              fontSize: 20,
              boxShadow: highlightedLetters[letter]
                ? highlightedLetters[letter] === "red"
                  ? "0 0 12px rgba(239, 68, 68, 0.7)"
                  : "0 0 12px rgba(59, 130, 246, 0.7)"
                : selectedLetter === letter
                ? "0 2px 8px rgba(160, 132, 238, 0.4)"
                : "none",
              cursor: "pointer",
              transition: "all 0.2s",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              minHeight: "80px",
              minWidth: "80px"
            }}
          >
            <div style={{
              width: "60px",
              height: "60px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 4,
              background: "rgba(255, 255, 255, 0.9)",
              borderRadius: "12px",
              padding: "4px"
            }}>
              <img
                src={getSignImage(letter)}
                alt={`Seña para la letra ${letter}`}
                style={{
                  width: "50px",
                  height: "50px",
                  objectFit: "contain"
                }}
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  const nextElement = e.currentTarget.nextElementSibling as HTMLElement;
                  if (nextElement) nextElement.style.display = 'block';
                }}
              />
              <span style={{ fontSize: 32, display: 'none' }}>{emojiMap[letter as keyof typeof emojiMap]}</span>
            </div>
            <span style={{ fontSize: "16px", color: highlightedLetters[letter] ? "#fff" : selectedLetter === letter ? "#fff" : "#333", fontWeight: "bold" }}>{letter}</span>
          </button>
        ))}
      </div>
      {/* Información de la letra seleccionada */}
      {selectedLetter && (
        <div style={{
          background: "linear-gradient(90deg, #a084ee22 0%, #bfc2d6 100%)",
          borderRadius: 18,
          padding: 18,
          border: "2px solid #a084ee",
          marginBottom: 18,
          width: "90%",
          animation: "fadeIn 0.3s ease-out"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div style={{
              width: 54,
              height: 54,
              background: "rgba(255, 255, 255, 0.95)",
              borderRadius: 16,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "2px solid rgba(160, 132, 238, 0.3)"
            }}>
              <img
                src={getSignImage(selectedLetter)}
                alt={`Seña para la letra ${selectedLetter}`}
                style={{
                  width: "40px",
                  height: "40px",
                  objectFit: "contain"
                }}
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  const nextElement = e.currentTarget.nextElementSibling as HTMLElement;
                  if (nextElement) nextElement.style.display = 'block';
                }}
              />
              <span style={{ fontSize: 32, display: 'none' }}>{emojiMap[selectedLetter as keyof typeof emojiMap]}</span>
            </div>
            <div>
              <h3 style={{ fontSize: 22, fontWeight: 700, color: "#222", margin: 0 }}>Letra: {selectedLetter}</h3>
              <p style={{ color: "#444", fontSize: 15, margin: 0 }}>
                Posición de mano para la letra {selectedLetter}
              </p>
            </div>
          </div>
        </div>
      )}
      {/* Animación fadeIn */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default SignLanguageBox;
