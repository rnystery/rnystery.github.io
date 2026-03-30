import { useMemo, useState, useCallback } from "react";

interface Star {
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
}

interface Explosion {
  id: number;
  x: number;
  y: number;
  particles: { angle: number; speed: number; size: number; delay: number }[];
}

function FlyingCar({
  color,
  scale = 1,
  flip = false,
}: {
  color: string;
  scale?: number;
  flip?: boolean;
}) {
  return (
    <div
      style={{
        transform: `scale(${scale}) scaleX(${flip ? -1 : 1})`,
      }}
    >
      <svg width="52" height="22" viewBox="0 0 52 22" fill="none">
        <rect
          x="8"
          y="7"
          width="30"
          height="10"
          rx="2"
          fill={color + "33"}
          stroke={color}
          strokeWidth="0.8"
        />
        <rect
          x="16"
          y="3"
          width="14"
          height="5"
          rx="1"
          fill={color + "22"}
          stroke={color + "66"}
          strokeWidth="0.6"
        />
        <rect x="0" y="10" width="10" height="3" rx="1" fill={color} opacity="0.25">
          <animate
            attributeName="opacity"
            values="0.1;0.35;0.1"
            dur="0.6s"
            repeatCount="indefinite"
          />
        </rect>
        <circle cx="40" cy="12" r="1.5" fill={color} opacity="0.7">
          <animate
            attributeName="opacity"
            values="0.4;0.9;0.4"
            dur="1.2s"
            repeatCount="indefinite"
          />
        </circle>
        <rect x="14" y="17" width="3" height="1" rx="0.5" fill={color} opacity="0.3">
          <animate
            attributeName="opacity"
            values="0.15;0.4;0.15"
            dur="0.8s"
            repeatCount="indefinite"
          />
        </rect>
        <rect x="28" y="17" width="3" height="1" rx="0.5" fill={color} opacity="0.3">
          <animate
            attributeName="opacity"
            values="0.15;0.4;0.15"
            dur="0.8s"
            repeatCount="indefinite"
          />
        </rect>
      </svg>
    </div>
  );
}

let explosionId = 0;

export default function WorldBackground() {
  const [explodedStars, setExplodedStars] = useState<Set<number>>(new Set());
  const [explosions, setExplosions] = useState<Explosion[]>([]);

  const stars = useMemo<Star[]>(() => {
    const result: Star[] = [];
    let seed = 42;
    const rand = () => {
      seed = (seed * 16807 + 0) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < 180; i++) {
      result.push({
        x: rand() * 100,
        y: rand() * 100,
        size: rand() * 2 + 0.5,
        delay: rand() * 6,
        duration: 2 + rand() * 5,
      });
    }
    return result;
  }, []);

  const particles = useMemo(() => {
    const result: { x: number; delay: number; duration: number; size: number }[] = [];
    let seed = 101;
    const rand = () => {
      seed = (seed * 16807 + 0) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < 20; i++) {
      result.push({
        x: rand() * 100,
        delay: rand() * 15,
        duration: 8 + rand() * 12,
        size: rand() * 2 + 1,
      });
    }
    return result;
  }, []);

  const handleStarClick = useCallback((starIndex: number, e: React.MouseEvent) => {
    e.stopPropagation();

    if (explodedStars.has(starIndex)) return;

    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    // Mark star as exploded
    setExplodedStars((prev) => {
      const next = new Set(prev);
      next.add(starIndex);
      return next;
    });

    // Create explosion particles — 14 particles radiating outward
    const particleCount = 14;
    const newExplosion: Explosion = {
      id: explosionId++,
      x,
      y,
      particles: Array.from({ length: particleCount }, (_, i) => ({
        angle: (360 / particleCount) * i + (Math.random() * 20 - 10),
        speed: 40 + Math.random() * 60,
        size: 1.5 + Math.random() * 2.5,
        delay: Math.random() * 0.08,
      })),
    };

    setExplosions((prev) => [...prev, newExplosion]);

    // Remove explosion after animation
    setTimeout(() => {
      setExplosions((prev) => prev.filter((ex) => ex.id !== newExplosion.id));
    }, 1200);

    // Restore star after 3 seconds
    setTimeout(() => {
      setExplodedStars((prev) => {
        const next = new Set(prev);
        next.delete(starIndex);
        return next;
      });
    }, 3000);
  }, [explodedStars]);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden">
      {/* Sky gradient — no pointer events */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#030308] via-[#080820] to-[#0c0c1a] pointer-events-none" />

      {/* Nebula glow spots */}
      <div
        className="absolute w-[500px] h-[500px] rounded-full opacity-[0.03] pointer-events-none"
        style={{
          top: "10%",
          left: "15%",
          background: "radial-gradient(circle, #00f0ff, transparent 70%)",
        }}
      />
      <div
        className="absolute w-[400px] h-[400px] rounded-full opacity-[0.025] pointer-events-none"
        style={{
          top: "40%",
          right: "10%",
          background: "radial-gradient(circle, #ff00ff, transparent 70%)",
        }}
      />
      <div
        className="absolute w-[300px] h-[300px] rounded-full opacity-[0.02] pointer-events-none"
        style={{
          bottom: "20%",
          left: "40%",
          background: "radial-gradient(circle, #00ff88, transparent 70%)",
        }}
      />

      {/* Stars — clickable! */}
      {stars.map((star, i) => {
        const isExploded = explodedStars.has(i);
        return (
          <button
            key={i}
            onClick={(e) => handleStarClick(i, e)}
            className="absolute rounded-full bg-white border-none p-0 cursor-pointer"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: Math.max(star.size * 3, 8),
              height: Math.max(star.size * 3, 8),
              background: "transparent",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 5,
              outline: "none",
            }}
            aria-label="Star"
          >
            <span
              className="rounded-full bg-white block transition-all duration-300"
              style={{
                width: isExploded ? 0 : star.size,
                height: isExploded ? 0 : star.size,
                opacity: isExploded ? 0 : undefined,
                animation: isExploded
                  ? "none"
                  : `twinkle ${star.duration}s ease-in-out ${star.delay}s infinite`,
                boxShadow: isExploded
                  ? "none"
                  : `0 0 ${star.size * 2}px rgba(255,255,255,0.4)`,
              }}
            />
          </button>
        );
      })}

      {/* Explosion effects — rendered at fixed position */}
      {explosions.map((ex) => (
        <div
          key={ex.id}
          className="fixed pointer-events-none"
          style={{
            left: ex.x,
            top: ex.y,
            zIndex: 60,
          }}
        >
          {/* Central flash */}
          <div className="star-explosion-flash" />

          {/* Particles flying outward */}
          {ex.particles.map((p, pi) => {
            const rad = (p.angle * Math.PI) / 180;
            const tx = Math.cos(rad) * p.speed;
            const ty = Math.sin(rad) * p.speed;
            return (
              <div
                key={pi}
                className="star-explosion-particle"
                style={{
                  width: p.size,
                  height: p.size,
                  animationDelay: `${p.delay}s`,
                  ["--tx" as string]: `${tx}px`,
                  ["--ty" as string]: `${ty}px`,
                }}
              />
            );
          })}

          {/* Soft expanding ring */}
          <div className="star-explosion-ring" />
        </div>
      ))}

      {/* Floating particles — no pointer events */}
      <div className="pointer-events-none">
        {particles.map((p, i) => (
          <div
            key={`p-${i}`}
            className="absolute rounded-full bg-neon-cyan"
            style={{
              left: `${p.x}%`,
              bottom: "0%",
              width: p.size,
              height: p.size,
              opacity: 0,
              animation: `float-particle ${p.duration}s linear ${p.delay}s infinite`,
            }}
          />
        ))}
      </div>

      {/* Flying vehicles — no pointer events */}
      <div className="pointer-events-none">
        <div
          className="absolute"
          style={{ top: "14%", animation: "fly-right 22s linear 0s infinite" }}
        >
          <FlyingCar color="#00f0ff" scale={1} />
        </div>
        <div
          className="absolute"
          style={{ top: "28%", animation: "fly-left 17s linear 6s infinite" }}
        >
          <FlyingCar color="#ff00ff" scale={0.8} flip />
        </div>
        <div
          className="absolute"
          style={{ top: "8%", animation: "fly-right 28s linear 14s infinite" }}
        >
          <FlyingCar color="#00ff88" scale={0.5} />
        </div>
        <div
          className="absolute"
          style={{ top: "20%", animation: "fly-left 20s linear 10s infinite" }}
        >
          <FlyingCar color="#ff8800" scale={0.65} flip />
        </div>
      </div>

      {/* Distant city silhouette */}
      <svg
        className="absolute bottom-0 left-0 w-full opacity-[0.06] pointer-events-none"
        style={{ height: "180px" }}
        preserveAspectRatio="none"
        viewBox="0 0 1400 180"
      >
        <rect x="40" y="100" width="35" height="80" fill="#2a2a5e" />
        <rect x="90" y="60" width="50" height="120" fill="#1a1a4e" />
        <rect x="90" y="55" width="10" height="8" fill="#1a1a4e" />
        <rect x="160" y="120" width="30" height="60" fill="#2a2a5e" />
        <rect x="230" y="40" width="40" height="140" fill="#1a1a4e" />
        <rect x="245" y="30" width="12" height="15" fill="#1a1a4e" />
        <rect x="300" y="80" width="55" height="100" fill="#222252" />
        <rect x="390" y="50" width="35" height="130" fill="#1a1a4e" />
        <rect x="460" y="90" width="45" height="90" fill="#2a2a5e" />
        <rect x="540" y="30" width="60" height="150" fill="#1a1a4e" />
        <rect x="555" y="20" width="8" height="15" fill="#1a1a4e" />
        <rect x="640" y="70" width="40" height="110" fill="#222252" />
        <rect x="720" y="100" width="35" height="80" fill="#2a2a5e" />
        <rect x="790" y="45" width="50" height="135" fill="#1a1a4e" />
        <rect x="880" y="80" width="40" height="100" fill="#222252" />
        <rect x="950" y="55" width="55" height="125" fill="#1a1a4e" />
        <rect x="1040" y="95" width="35" height="85" fill="#2a2a5e" />
        <rect x="1110" y="40" width="45" height="140" fill="#1a1a4e" />
        <rect x="1190" y="70" width="50" height="110" fill="#222252" />
        <rect x="1280" y="100" width="40" height="80" fill="#2a2a5e" />
        <rect x="1350" y="60" width="50" height="120" fill="#1a1a4e" />
        <circle cx="251" cy="28" r="2" fill="#ff0044" opacity="0.5">
          <animate attributeName="opacity" values="0.2;0.7;0.2" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle cx="559" cy="18" r="2" fill="#ff0044" opacity="0.5">
          <animate
            attributeName="opacity"
            values="0.2;0.7;0.2"
            dur="2.5s"
            repeatCount="indefinite"
          />
        </circle>
      </svg>
    </div>
  );
}
