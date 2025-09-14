import React from "react";

const AnimatedBackground: React.FC = () => (
  <div style={{
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    zIndex: 0,
    background: "linear-gradient(180deg, #0f0f23 0%, #1a1a2e 15%, #16213e 30%, #3b2f63 50%, #664d7a 70%, #8b5a87 85%, #a0616a 100%)",
    overflow: "hidden"
  }}>
    
    {/* Luna */}
    <div style={{
      position: "absolute",
      top: "20%",
      right: "25%",
      width: "70px",
      height: "70px",
      borderRadius: "50%",
      background: "radial-gradient(circle, #f8f9fa 0%, #e9ecef 40%, #ced4da 80%, #adb5bd 100%)",
      boxShadow: "0 0 40px rgba(248, 249, 250, 0.8), 0 0 80px rgba(248, 249, 250, 0.4), 0 0 120px rgba(248, 249, 250, 0.2)",
      animation: "moonGlow 4s ease-in-out infinite alternate"
    }} />

    {/* Estrellas */}
    <div style={{
      position: "absolute",
      top: "10%",
      left: "15%",
      width: "3px",
      height: "3px",
      background: "#fff",
      borderRadius: "50%",
      boxShadow: "0 0 10px #fff",
      animation: "twinkle 2s ease-in-out infinite alternate"
    }} />
    <div style={{
      position: "absolute",
      top: "8%",
      left: "25%",
      width: "2px",
      height: "2px",
      background: "#fff",
      borderRadius: "50%",
      boxShadow: "0 0 8px #fff",
      animation: "twinkle 3s ease-in-out infinite alternate"
    }} />
    <div style={{
      position: "absolute",
      top: "12%",
      left: "35%",
      width: "2px",
      height: "2px",
      background: "#fff",
      borderRadius: "50%",
      boxShadow: "0 0 6px #fff",
      animation: "twinkle 2.5s ease-in-out infinite alternate"
    }} />
    <div style={{
      position: "absolute",
      top: "6%",
      left: "45%",
      width: "3px",
      height: "3px",
      background: "#fff",
      borderRadius: "50%",
      boxShadow: "0 0 12px #fff",
      animation: "twinkle 1.8s ease-in-out infinite alternate"
    }} />
    <div style={{
      position: "absolute",
      top: "14%",
      left: "60%",
      width: "2px",
      height: "2px",
      background: "#fff",
      borderRadius: "50%",
      boxShadow: "0 0 7px #fff",
      animation: "twinkle 2.2s ease-in-out infinite alternate"
    }} />

    {/* Nubes nocturnas */}
    <div style={{
      position: "absolute",
      top: "18%",
      left: "15%",
      width: "180px",
      height: "50px",
      background: "rgba(40, 40, 60, 0.7)",
      borderRadius: "40px",
      opacity: 0.6,
      animation: "floatCloud1 28s linear infinite",
      filter: "blur(1px)"
    }} />
    
    <div style={{
      position: "absolute",
      top: "12%",
      right: "30%",
      width: "140px",
      height: "40px",
      background: "rgba(35, 35, 55, 0.6)",
      borderRadius: "35px",
      opacity: 0.5,
      animation: "floatCloud2 32s linear infinite reverse",
      filter: "blur(1px)"
    }} />

    <div style={{
      position: "absolute",
      top: "8%",
      left: "60%",
      width: "120px",
      height: "35px",
      background: "rgba(45, 45, 65, 0.5)",
      borderRadius: "30px",
      opacity: 0.4,
      animation: "floatCloud1 35s linear infinite",
      filter: "blur(1px)"
    }} />

    {/* Montañas/Cerros - Capa más lejana */}
    <div style={{
      position: "absolute",
      bottom: 0,
      left: 0,
      width: "100%",
      height: "45%",
      background: "linear-gradient(180deg, #1a1a2e 0%, #0f0f23 100%)",
      clipPath: "polygon(0 100%, 0 65%, 8% 55%, 15% 60%, 22% 45%, 28% 50%, 35% 40%, 42% 45%, 48% 35%, 55% 40%, 62% 30%, 68% 35%, 75% 25%, 82% 30%, 88% 20%, 94% 25%, 100% 15%, 100% 100%)",
      opacity: 0.9
    }} />

    {/* Montañas/Cerros - Capa media */}
    <div style={{
      position: "absolute",
      bottom: 0,
      left: 0,
      width: "100%",
      height: "38%",
      background: "linear-gradient(180deg, #0f0f23 0%, #000000 100%)",
      clipPath: "polygon(0 100%, 0 70%, 12% 55%, 18% 65%, 25% 50%, 32% 55%, 38% 45%, 45% 50%, 52% 40%, 58% 45%, 65% 35%, 72% 40%, 78% 30%, 85% 35%, 92% 25%, 100% 30%, 100% 100%)",
      opacity: 0.95
    }} />

    {/* Montañas/Cerros - Capa frontal (silueta) */}
    <div style={{
      position: "absolute",
      bottom: 0,
      left: 0,
      width: "100%",
      height: "32%",
      background: "#000000",
      clipPath: "polygon(0 100%, 0 75%, 10% 60%, 16% 70%, 23% 55%, 30% 60%, 36% 50%, 43% 55%, 50% 45%, 57% 50%, 64% 40%, 71% 45%, 77% 35%, 84% 40%, 91% 30%, 97% 35%, 100% 25%, 100% 100%)"
    }} />

    <style>{`
      @keyframes moonGlow {
        0% { 
          transform: scale(1);
          filter: brightness(1) saturate(0.8);
        }
        100% { 
          transform: scale(1.04);
          filter: brightness(1.1) saturate(0.9);
        }
      }
      
      @keyframes twinkle {
        0% { 
          opacity: 0.4;
          transform: scale(1);
        }
        50% { 
          opacity: 1;
          transform: scale(1.3);
        }
        100% { 
          opacity: 0.4;
          transform: scale(1);
        }
      }
      
      @keyframes floatCloud1 {
        0% { transform: translateX(-220px); }
        100% { transform: translateX(calc(100vw + 70px)); }
      }
      
      @keyframes floatCloud2 {
        0% { transform: translateX(calc(100vw + 70px)); }
        100% { transform: translateX(-220px); }
      }
    `}</style>
  </div>
);

export default AnimatedBackground;
