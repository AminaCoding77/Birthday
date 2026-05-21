"use client";

import { useEffect, useRef, useState } from "react";
import { Fireworks } from "fireworks-js";

const CAKE_IMAGE =
  "https://i.pinimg.com/736x/73/8c/37/738c37148a146ac41c42d9d4e2a68608.jpg";

const Flame = () => (
  <div className="relative">
    <div className="w-3 h-4 bg-orange-400 rounded-full blur-[1px] animate-[flicker_0.15s_infinite]" />
  </div>
);

export default function Page() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const fireworksRef = useRef<any>(null);

  const [scene, setScene] = useState<"fireworks" | "cake">("fireworks");

  useEffect(() => {
    let timeout: any;

    const startFireworks = () => {
      if (!containerRef.current) return;

      // destroy old instance if any
      fireworksRef.current?.stop?.();

      const fireworks = new Fireworks(containerRef.current, {
        particles: 120,
        autoresize: true,
      });

      fireworksRef.current = fireworks;
      fireworks.start();

      timeout = setTimeout(() => {
        fireworks.stop();
        setScene("cake");
      }, 5000);
    };

    // 🔥 CRITICAL: wait for real render after navigation push
    const raf1 = requestAnimationFrame(() => {
      const raf2 = requestAnimationFrame(() => {
        startFireworks();
      });

      return () => cancelAnimationFrame(raf2);
    });

    return () => {
      fireworksRef.current?.stop?.();
      clearTimeout(timeout);
      cancelAnimationFrame(raf1);
    };
  }, []);

  return (
    <div className="w-screen h-screen overflow-hidden bg-black relative">
      <div
        ref={containerRef}
        className="absolute inset-0"
        style={{
          zIndex: 50,
          pointerEvents: "none",
        }}
      />

      <div
        className={`absolute inset-0 flex items-center justify-center transition-opacity duration-700 ${
          scene === "cake" ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-40">
          {Array.from({ length: 60 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-[2px] h-[2px] bg-white rounded-full opacity-0 animate-[flicker2_1.2s_infinite]"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
              }}
            />
          ))}
        </div>

        <div className="absolute top-3 left-1/2 -translate-x-1/2 z-20 animate-[sway_5s_ease-in-out_infinite]">
          <img
            src="https://i.pinimg.com/1200x/66/c4/5f/66c45fd7ed40c9f37cb575fdd40b9b11.jpg"
            className="w-[80vw] max-w-[1100px] object-contain drop-shadow-lg"
          />
        </div>
        <div className="relative w-[90vw] max-w-sm aspect-square rounded-2xl overflow-hidden shadow-2xl">
          <img src={CAKE_IMAGE} className="w-full h-full object-cover" />

          <div className="absolute inset-0 flex justify-center gap-4">
            <div
              className="relative flex flex-col items-center"
              style={{ top: "26%" }}
            >
              <Flame />
              <div className="w-2 h-8 bg-yellow-200 rounded-sm" />
            </div>

            <div
              className="relative flex flex-col items-center"
              style={{ top: "30%" }}
            >
              <Flame />
              <div className="w-2 h-8 bg-yellow-200 rounded-sm" />
            </div>

            <div
              className="relative flex flex-col items-center"
              style={{ top: "26%" }}
            >
              <Flame />
              <div className="w-2 h-8 bg-yellow-200 rounded-sm" />
            </div>
          </div>
        </div>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 mb-30">
          <div className="relative w-[100%] max-w-xs">
            {/* IMAGE */}
            <img
              src="https://i.pinimg.com/736x/7a/0f/76/7a0f768a2a1c0932ea79c6ef32f2eaa1.jpg"
              className="w-full rounded-xl shadow-2xl object-cover"
            />

            {/* TEXT OVERLAY */}
            <div className="absolute inset-0 flex items-center justify-center">
              <p className="text-black text-center font-semibold sm:text-base px-4">
                Happy Birthday 🎂✨
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
