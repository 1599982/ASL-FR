import React, { useState } from "react";
import { Camera, Play, Power, Wifi } from "lucide-react";

const CameraBox: React.FC = () => {
  const [active, setActive] = useState(false);

  // Simula activar y desactivar cámara
  const handlePlay = () => setActive(true);
  const handleReset = () => setActive(false);

  return (
    <div 
      className="w-[500px] h-[400px] rounded-2xl shadow-xl mt-8 border border-white/20 flex flex-col overflow-hidden"
      style={{
        background: "rgba(255, 255, 255, 0.1)",
        backdropFilter: "blur(15px)",
        WebkitBackdropFilter: "blur(15px)",
        boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)"
      }}
    >
      {/* Barra superior */}
      <div 
        className="flex items-center justify-between px-5 py-3 border-b border-white/20"
        style={{
          background: "rgba(139, 90, 135, 0.3)",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)"
        }}
      >
        <div className="flex items-center gap-2">
          <Camera className="w-6 h-6 text-white" />
          <span className="text-white font-semibold text-xl">Cámara</span>
        </div>
        <div className="flex items-center gap-3">
          {/* Botón play */}
          <button
            onClick={handlePlay}
            className={`w-10 h-10 rounded-full flex items-center justify-center shadow-md transition ${
              active ? "bg-gray-400" : "bg-green-500 hover:bg-green-400"
            }`}
            title="Activar cámara"
          >
            <Play className="w-5 h-5 text-white" />
          </button>

          {/* Botón reset */}
          <button
            onClick={handleReset}
            className={`w-10 h-10 rounded-full flex items-center justify-center shadow-md transition ${
              !active ? "bg-gray-400" : "bg-gray-700 hover:bg-gray-600"
            }`}
            title="Desactivar cámara"
          >
            <Power className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>

      {/* Área de cámara */}
      <div 
        className="flex-1 border border-dashed border-white/30 rounded-b-2xl flex flex-col items-center justify-center relative"
        style={{
          background: "rgba(255, 255, 255, 0.05)",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)"
        }}
      >
        <div
          className={`mx-auto w-24 h-24 rounded-full flex items-center justify-center mb-4 transition-all duration-500 ${
            active
              ? "text-red-400 animate-pulse"
              : "text-white/70"
          }`}
          style={{
            background: active 
              ? "rgba(239, 68, 68, 0.2)" 
              : "rgba(255, 255, 255, 0.1)",
            backdropFilter: "blur(5px)",
            WebkitBackdropFilter: "blur(5px)",
            border: "1px solid rgba(255, 255, 255, 0.2)"
          }}
        >
          <Camera className="w-12 h-12" />
        </div>
        <span className="text-white/80 font-medium text-xl">
          {active ? "Cámara activa" : "Cámara inactiva"}
        </span>

        {/* Indicador de conexión */}
        {active && (
          <div 
            className="absolute top-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1 rounded-full"
            style={{
              background: "rgba(0, 0, 0, 0.4)",
              backdropFilter: "blur(10px)",
              WebkitBackdropFilter: "blur(10px)",
              border: "1px solid rgba(255, 255, 255, 0.1)"
            }}
          >
            <Wifi className="w-4 h-4 text-green-400" />
            <span className="text-green-400 text-sm">Conectado</span>
          </div>
        )}

        {/* Efecto scan cuando está activa */}
        {active && (
          <>
            <div
              className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/10 to-transparent h-1 animate-ping"
              style={{ animation: "scan 2s linear infinite" }}
            />
            <style>{`
              @keyframes scan {
                0% {
                  top: 0;
                }
                100% {
                  top: 100%;
                }
              }
            `}</style>
          </>
        )}
      </div>
    </div>
  );
};

export default CameraBox;
