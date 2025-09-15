import React, { useRef, useEffect, useState } from "react";
import { Camera, Play, Power, Wifi } from "lucide-react";

const BACKEND_URL = "http://161.132.54.35:5000"; // Ajusta si tu backend corre en otro host

const CameraBox: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hands, setHands] = useState<{ hand: number; letter: string }[]>([]);
  const [active, setActive] = useState(false);

  const handlePlay = () => setActive(true);
  const handleReset = () => {
    setActive(false);
    setHands([]);
  };

  useEffect(() => {
    if (!active) return;

    const startCamera = async () => {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) videoRef.current.srcObject = stream;
      videoRef.current?.play();
    };

    startCamera();
  }, [active]);

  useEffect(() => {
    if (!active) return;
    let interval = setInterval(async () => {
      if (!canvasRef.current || !videoRef.current) return;
      const ctx = canvasRef.current.getContext("2d");
      if (!ctx) return;

      // Dibujar frame del video en canvas
      ctx.drawImage(videoRef.current, 0, 0, canvasRef.current.width, canvasRef.current.height);

      // Convertir canvas a base64
      const frameData = canvasRef.current.toDataURL("image/jpeg");

      // Enviar al backend
      try {
        const response = await fetch(`${BACKEND_URL}/process_frame`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ frame: frameData })
        });
        const data = await response.json();
        setHands(data.hands);
      } catch (err) {
        console.error("Error enviando frame:", err);
      }
    }, 200); // 5 FPS
    return () => clearInterval(interval);
  }, [active]);

  const getHandName = (hand: number) => {
    if (hand === 1) return "Derecha";
    if (hand === 2) return "Izquierda";
    return `Mano ${hand}`;
  };

  return (
    <div
      className="w-[700px] h-[760px] rounded-2xl shadow-xl mt-8 border border-white/20 flex flex-col overflow-hidden"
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
          <button
            onClick={handlePlay}
            className={`w-10 h-10 rounded-full flex items-center justify-center shadow-md transition ${
              active ? "bg-gray-400" : "bg-green-500 hover:bg-green-400"
            }`}
            title="Activar cámara"
          >
            <Play className="w-5 h-5 text-white" />
          </button>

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
        {active ? (
          <>
            <video ref={videoRef} width="100%" height="100%" className="object-cover" />
            <canvas ref={canvasRef} width={640} height={480} style={{ display: "none" }} />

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

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/60 px-4 py-2 rounded-lg">
              {hands.length > 0 ? (
                hands.map((hand) => (
                  <p key={hand.hand} className="text-white text-lg">
                    {getHandName(hand.hand)}: <span className="font-bold">{hand.letter}</span>
                  </p>
                ))
              ) : (
                <p className="text-white text-sm">Detectando...</p>
              )}
            </div>
          </>
        ) : (
          <>
            <div
              className="mx-auto w-24 h-24 rounded-full flex items-center justify-center mb-4 transition-all duration-500 text-white/70"
              style={{
                background: "rgba(255, 255, 255, 0.1)",
                backdropFilter: "blur(5px)",
                WebkitBackdropFilter: "blur(5px)",
                border: "1px solid rgba(255, 255, 255, 0.2)"
              }}
            >
              <Camera className="w-12 h-12" />
            </div>
            <span className="text-white/80 font-medium text-xl">Cámara inactiva</span>
          </>
        )}
      </div>
    </div>
  );
};

export default CameraBox;
