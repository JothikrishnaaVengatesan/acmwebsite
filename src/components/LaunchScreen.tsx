"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Deterministic pseudo-random using seed
function seededRandom(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 49297;
  return x - Math.floor(x);
}

export default function LaunchScreen() {
  const [phase, setPhase] = useState(0); // 0=idle, 1=countdown, 2=launching, 3=burst, 4=exit
  const [show, setShow] = useState(true);
  const [hasChecked, setHasChecked] = useState(false);
  const [countdown, setCountdown] = useState(3);
  const [buttonHovered, setButtonHovered] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("acm-launched")) {
      setShow(false);
    }
    setHasChecked(true);
  }, []);

  useEffect(() => {
    if (!show || !hasChecked) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [show, hasChecked]);

  const handleLaunch = useCallback(() => {
    if (phase !== 0) return;
    setPhase(1);

    let count = 3;
    setCountdown(count);

    const countdownInterval = setInterval(() => {
      count--;
      if (count > 0) {
        setCountdown(count);
      } else {
        clearInterval(countdownInterval);
        setCountdown(0);
        setPhase(2); // Launching

        setTimeout(() => setPhase(3), 500);  // Burst
        setTimeout(() => setPhase(4), 1500); // Exit split
        setTimeout(() => {
          setShow(false);
          sessionStorage.setItem("acm-launched", "true");
          document.body.style.overflow = "";
        }, 2200);
      }
    }, 700);
  }, [phase]);

  // ── Particles (deterministic) ──
  const burstParticles = useMemo(() => {
    const colors = ["#2563eb", "#38bdf8", "#93c5fd", "#60a5fa", "#818cf8", "#a78bfa", "#3b82f6", "#1d4ed8"];
    // Layer 1: Main burst (40 particles)
    const main = Array.from({ length: 40 }, (_, i) => {
      const angle = (i / 40) * 360 + seededRandom(i) * 20;
      const rad = (angle * Math.PI) / 180;
      const distance = 200 + seededRandom(i + 100) * 500;
      return {
        id: i,
        x: Math.cos(rad) * distance,
        y: Math.sin(rad) * distance,
        size: 4 + seededRandom(i + 200) * 12,
        delay: seededRandom(i + 300) * 0.15,
        color: colors[i % colors.length],
        duration: 0.7 + seededRandom(i + 400) * 0.6,
        shape: "circle" as const,
      };
    });

    // Layer 2: Inner sparkle ring (20 particles)
    const inner = Array.from({ length: 20 }, (_, i) => {
      const angle = (i / 20) * 360;
      const rad = (angle * Math.PI) / 180;
      const distance = 100 + seededRandom(i + 500) * 180;
      return {
        id: i + 100,
        x: Math.cos(rad) * distance,
        y: Math.sin(rad) * distance,
        size: 2 + seededRandom(i + 600) * 6,
        delay: seededRandom(i + 700) * 0.1 + 0.05,
        color: colors[(i + 3) % colors.length],
        duration: 0.5 + seededRandom(i + 800) * 0.5,
        shape: "circle" as const,
      };
    });

    // Layer 3: Outer sparkle trails (24 particles, longer travel)
    const outer = Array.from({ length: 24 }, (_, i) => {
      const angle = (i / 24) * 360 + seededRandom(i + 900) * 15;
      const rad = (angle * Math.PI) / 180;
      const distance = 400 + seededRandom(i + 1000) * 600;
      return {
        id: i + 200,
        x: Math.cos(rad) * distance,
        y: Math.sin(rad) * distance,
        size: 3 + seededRandom(i + 1100) * 8,
        delay: seededRandom(i + 1200) * 0.2 + 0.1,
        color: colors[(i + 5) % colors.length],
        duration: 0.9 + seededRandom(i + 1300) * 0.6,
        shape: "diamond" as const,
      };
    });

    // Layer 4: Confetti-style rectangles (16 particles)
    const confetti = Array.from({ length: 16 }, (_, i) => {
      const angle = (i / 16) * 360 + seededRandom(i + 1400) * 30;
      const rad = (angle * Math.PI) / 180;
      const distance = 150 + seededRandom(i + 1500) * 400;
      return {
        id: i + 300,
        x: Math.cos(rad) * distance,
        y: Math.sin(rad) * distance - 100 * seededRandom(i + 1600),
        size: 4 + seededRandom(i + 1700) * 10,
        delay: seededRandom(i + 1800) * 0.2,
        color: colors[(i + 1) % colors.length],
        duration: 0.8 + seededRandom(i + 1900) * 0.5,
        shape: "rect" as const,
      };
    });

    return [...main, ...inner, ...outer, ...confetti];
  }, []);

  // Hover sparkle ring positions (deterministic)
  const hoverSparkles = useMemo(() =>
    Array.from({ length: 12 }, (_, i) => ({
      id: i,
      angle: (i / 12) * 360,
      delay: (i / 12) * 0.8,
    })),
  []);

  if (!hasChecked || !show) return null;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden"
          style={{ background: "#fefefe" }}
          // Screen shake on burst
          animate={
            phase >= 3
              ? {
                  x: [0, -6, 5, -4, 3, -1, 0],
                  y: [0, 4, -5, 3, -2, 1, 0],
                }
              : {}
          }
          transition={phase >= 3 ? { duration: 0.5, ease: "easeOut" } : {}}
        >
          {/* Animated background gradient pulse */}
          <motion.div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(37,99,235,0.05) 0%, transparent 70%)",
            }}
            animate={{
              scale: phase >= 2 ? 4 : [1, 1.15, 1],
              opacity: phase >= 3 ? 0 : 1,
            }}
            transition={
              phase >= 2
                ? { duration: 0.6, ease: "easeOut" }
                : { duration: 3, repeat: Infinity, ease: "easeInOut" }
            }
          />

          {/* Floating ambient dots (idle state) */}
          {phase === 0 &&
            Array.from({ length: 6 }).map((_, i) => {
              const x = seededRandom(i + 2000) * 100 - 50;
              const y = seededRandom(i + 2100) * 100 - 50;
              return (
                <motion.div
                  key={`ambient-${i}`}
                  className="absolute w-1.5 h-1.5 rounded-full bg-primary/20"
                  style={{ left: `${45 + x * 0.3}%`, top: `${45 + y * 0.3}%` }}
                  animate={{
                    y: [0, -20, 0],
                    opacity: [0.2, 0.6, 0.2],
                  }}
                  transition={{
                    duration: 2 + seededRandom(i + 2200),
                    repeat: Infinity,
                    delay: seededRandom(i + 2300) * 2,
                  }}
                />
              );
            })}

          {/* Pulse rings behind button (idle state) */}
          {phase === 0 && (
            <>
              <motion.div
                className="absolute w-48 h-48 rounded-full border border-primary/10"
                animate={{ scale: [1, 1.8, 1.8], opacity: [0.6, 0, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
              />
              <motion.div
                className="absolute w-48 h-48 rounded-full border border-primary/10"
                animate={{ scale: [1, 1.8, 1.8], opacity: [0.6, 0, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut", delay: 0.7 }}
              />
              <motion.div
                className="absolute w-48 h-48 rounded-full border border-accent/10"
                animate={{ scale: [1, 2.0, 2.0], opacity: [0.3, 0, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut", delay: 1.4 }}
              />
            </>
          )}

          {/* Countdown ring with progress */}
          {phase === 1 && (
            <motion.div
              className="absolute w-56 h-56 rounded-full"
              style={{ border: "3px solid rgba(37,99,235,0.15)" }}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
                <motion.circle
                  cx="50"
                  cy="50"
                  r="48"
                  fill="none"
                  stroke="#2563eb"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray={Math.PI * 96}
                  initial={{ strokeDashoffset: Math.PI * 96 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 2.1, ease: "linear" }}
                />
              </svg>
              {/* Glow on the ring */}
              <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100" style={{ filter: "blur(4px)" }}>
                <motion.circle
                  cx="50"
                  cy="50"
                  r="48"
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray={Math.PI * 96}
                  initial={{ strokeDashoffset: Math.PI * 96 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 2.1, ease: "linear" }}
                />
              </svg>
            </motion.div>
          )}

          {/* ── BURST EFFECTS ── */}

          {/* Flash overlay */}
          {phase >= 3 && (
            <motion.div
              className="absolute inset-0 z-30"
              style={{ background: "white" }}
              initial={{ opacity: 0.9 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            />
          )}

          {/* Particle burst - all layers */}
          {phase >= 3 &&
            burstParticles.map((p) => (
              <motion.div
                key={p.id}
                className="absolute"
                style={{
                  width: p.size,
                  height: p.shape === "rect" ? p.size * 0.4 : p.size,
                  background: p.color,
                  borderRadius:
                    p.shape === "circle"
                      ? "50%"
                      : p.shape === "diamond"
                      ? "2px"
                      : "1px",
                  transform: p.shape === "diamond" ? "rotate(45deg)" : undefined,
                  boxShadow: `0 0 ${p.size * 2}px ${p.color}60`,
                }}
                initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                animate={{
                  x: p.x,
                  y: p.y,
                  opacity: 0,
                  scale: 0,
                  rotate: p.shape === "rect" ? 360 : p.shape === "diamond" ? 180 : 0,
                }}
                transition={{ duration: p.duration, delay: p.delay, ease: "easeOut" }}
              />
            ))}

          {/* Multiple shockwave rings */}
          {phase >= 3 && (
            <>
              <motion.div
                className="absolute rounded-full"
                style={{ border: "3px solid rgba(37,99,235,0.5)" }}
                initial={{ width: 0, height: 0, opacity: 1 }}
                animate={{ width: 900, height: 900, opacity: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
              />
              <motion.div
                className="absolute rounded-full"
                style={{ border: "2px solid rgba(56,189,248,0.4)" }}
                initial={{ width: 0, height: 0, opacity: 1 }}
                animate={{ width: 700, height: 700, opacity: 0 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.08 }}
              />
              <motion.div
                className="absolute rounded-full"
                style={{ border: "1.5px solid rgba(96,165,250,0.3)" }}
                initial={{ width: 0, height: 0, opacity: 1 }}
                animate={{ width: 1100, height: 1100, opacity: 0 }}
                transition={{ duration: 0.9, ease: "easeOut", delay: 0.15 }}
              />
              {/* Glow ring */}
              <motion.div
                className="absolute rounded-full"
                style={{
                  border: "6px solid rgba(37,99,235,0.2)",
                  boxShadow: "0 0 60px rgba(37,99,235,0.3), inset 0 0 60px rgba(37,99,235,0.1)",
                }}
                initial={{ width: 0, height: 0, opacity: 1 }}
                animate={{ width: 500, height: 500, opacity: 0 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.05 }}
              />
            </>
          )}

          {/* ── CENTER CONTENT ── */}
          <div className="relative flex flex-col items-center gap-8 z-10">
            {/* Logos */}
            <motion.div
              className="flex items-center gap-5"
              initial={{ opacity: 0, y: 20 }}
              animate={
                phase >= 2
                  ? { opacity: 0, scale: 1.5, y: -40 }
                  : { opacity: 1, y: 0, scale: 1 }
              }
              transition={
                phase >= 2
                  ? { duration: 0.3, ease: "easeIn" }
                  : { duration: 0.6, ease: "easeOut" }
              }
            >
              <img
                src="/saveetha-logo.png"
                alt="Saveetha Engineering College"
                className="h-14 sm:h-18 w-auto object-contain"
              />
              <div className="w-px h-12 bg-border" />
              <img
                src="/acm-logo.svg"
                alt="ACM Logo"
                className="h-12 sm:h-14 w-auto object-contain"
              />
            </motion.div>

            {/* Title */}
            <motion.div
              className="flex flex-col items-center gap-1"
              initial={{ opacity: 0, y: 15 }}
              animate={
                phase >= 2
                  ? { opacity: 0, y: -20 }
                  : { opacity: 1, y: 0 }
              }
              transition={
                phase >= 2
                  ? { duration: 0.2 }
                  : { duration: 0.5, delay: 0.2 }
              }
            >
              <h1
                className="text-2xl sm:text-3xl font-extrabold tracking-tight"
                style={{ fontFamily: "var(--font-outfit), sans-serif", color: "#1e293b" }}
              >
                SEC <span style={{ color: "#2563eb" }}>ACM</span>
              </h1>
              <p
                className="text-xs sm:text-sm font-medium tracking-[0.2em] uppercase"
                style={{ color: "#94a3b8" }}
              >
                Student Chapter
              </p>
            </motion.div>

            {/* Countdown number */}
            <AnimatePresence mode="wait">
              {phase === 1 && countdown > 0 && (
                <motion.div
                  key={countdown}
                  className="absolute"
                  style={{
                    fontFamily: "var(--font-outfit), sans-serif",
                    fontSize: "6rem",
                    fontWeight: 800,
                    color: "#2563eb",
                    lineHeight: 1,
                    top: "50%",
                    marginTop: "-3rem",
                    textShadow: "0 0 40px rgba(37,99,235,0.3)",
                  }}
                  initial={{ opacity: 0, scale: 0.3, rotate: -10 }}
                  animate={{ opacity: 0.18, scale: 1.4, rotate: 0 }}
                  exit={{ opacity: 0, scale: 2.5, rotate: 10 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                >
                  {countdown}
                </motion.div>
              )}
            </AnimatePresence>

            {/* ── LAUNCH BUTTON ── */}
            <AnimatePresence mode="wait">
              {phase === 0 && (
                <motion.button
                  key="launch-btn"
                  onClick={handleLaunch}
                  className="relative group cursor-pointer"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.6, y: -30 }}
                  transition={{ duration: 0.4, delay: 0.4 }}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.88 }}
                  onHoverStart={() => setButtonHovered(true)}
                  onHoverEnd={() => setButtonHovered(false)}
                >
                  {/* Glow aura behind button */}
                  <motion.div
                    className="absolute -inset-4 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      background: "radial-gradient(circle, rgba(37,99,235,0.15) 0%, transparent 70%)",
                      filter: "blur(12px)",
                    }}
                    animate={
                      buttonHovered
                        ? { scale: [1, 1.2, 1] }
                        : {}
                    }
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  />

                  {/* Hover sparkle ring */}
                  {buttonHovered &&
                    hoverSparkles.map((s) => {
                      const rad = (s.angle * Math.PI) / 180;
                      const r = 75;
                      return (
                        <motion.div
                          key={`sparkle-${s.id}`}
                          className="absolute w-1 h-1 rounded-full bg-primary"
                          style={{
                            left: "50%",
                            top: "50%",
                            marginLeft: -2,
                            marginTop: -2,
                            boxShadow: "0 0 6px #2563eb",
                          }}
                          animate={{
                            x: [Math.cos(rad) * r, Math.cos(rad + 0.5) * r, Math.cos(rad + 1) * r],
                            y: [Math.sin(rad) * r, Math.sin(rad + 0.5) * r, Math.sin(rad + 1) * r],
                            opacity: [0, 1, 0],
                            scale: [0.5, 1.2, 0.5],
                          }}
                          transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            delay: s.delay,
                            ease: "easeInOut",
                          }}
                        />
                      );
                    })}

                  {/* Button body */}
                  <div
                    className="relative px-12 py-4 rounded-full font-bold text-lg tracking-wide text-white shadow-lg transition-all duration-300 group-hover:shadow-2xl overflow-hidden"
                    style={{
                      fontFamily: "var(--font-outfit), sans-serif",
                      background: "linear-gradient(135deg, #2563eb 0%, #1d4ed8 50%, #3b82f6 100%)",
                    }}
                  >
                    {/* Shimmer sweep */}
                    <motion.div
                      className="absolute inset-0"
                      style={{
                        background: "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.15) 50%, transparent 60%)",
                      }}
                      animate={{ x: ["-100%", "200%"] }}
                      transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 1 }}
                    />
                    <span className="relative z-10">🚀 Launch</span>
                  </div>

                  {/* Subtle drag hint */}
                  <motion.p
                    className="absolute -bottom-8 left-0 right-0 text-center text-[10px] font-medium tracking-wider uppercase"
                    style={{ color: "#94a3b8" }}
                    animate={{ opacity: [0.3, 0.7, 0.3], y: [0, 2, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    Click to launch
                  </motion.p>
                </motion.button>
              )}

              {phase === 1 && (
                <motion.div
                  key="igniting"
                  className="flex flex-col items-center gap-3"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <motion.p
                    className="text-sm font-medium tracking-widest uppercase"
                    style={{ color: "#2563eb", fontFamily: "var(--font-outfit), sans-serif" }}
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    Igniting...
                  </motion.p>
                  {/* Vibration dots */}
                  <div className="flex gap-1.5">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        className="w-1.5 h-1.5 rounded-full bg-primary"
                        animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                      />
                    ))}
                  </div>
                </motion.div>
              )}

              {phase === 2 && (
                <motion.p
                  key="liftoff"
                  className="text-xl font-extrabold tracking-widest uppercase"
                  style={{
                    color: "#2563eb",
                    fontFamily: "var(--font-outfit), sans-serif",
                    textShadow: "0 0 30px rgba(37,99,235,0.4)",
                  }}
                  initial={{ opacity: 0, scale: 0.3 }}
                  animate={{ opacity: 1, scale: [1, 1.1, 1] }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                >
                  LIFTOFF! 🚀
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Exit: screen splits with diagonal cut */}
          {phase >= 4 && (
            <>
              <motion.div
                className="absolute inset-0 z-20"
                style={{ background: "#fefefe", clipPath: "inset(0 0 50% 0)" }}
                initial={{ y: 0 }}
                animate={{ y: "-100%" }}
                transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
              />
              <motion.div
                className="absolute inset-0 z-20"
                style={{ background: "#fefefe", clipPath: "inset(50% 0 0 0)" }}
                initial={{ y: 0 }}
                animate={{ y: "100%" }}
                transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
              />
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
