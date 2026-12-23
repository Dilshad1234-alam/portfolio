"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import AnimatedText from "@/components/AnimatedText";
import ContactButton from "@/components/ContactButton";
import FadeIn from "@/components/FadeIn";

const ABOUT_COPY =
  "I'm Md Dilshad Alam, a B.Tech CSE graduate from MACET Patna (7.9 CGPA) and former Full-Stack Developer Intern at Zystra Technologies. I build fast MERN and Next.js platforms for Zinmatt and independent founders — owning everything from MongoDB Atlas schemas and Razorpay checkouts to custom domain DNS. Let's build something incredible together!";

const MAX_PARTICLES = 60;
const EMIT_THROTTLE_MS = 55;

const ORB_CONFIGS = [
  {
    id: "purple",
    label: "Purple 3D sphere",
    startXRatio: 0.1,
    startYRatio: 0.18,
    sizeClass: "h-16 w-16 sm:h-28 sm:w-28 md:h-36 md:w-36",
    haloColor: "rgba(217, 70, 239, 0.34)",
    particleColors: ["#D946EF", "#F5D0FE"],
    orbClass: "glass-orb-violet opacity-90",
    ringed: false,
  },
  {
    id: "dark",
    label: "Dark steel 3D sphere",
    startXRatio: 0.88,
    startYRatio: 0.2,
    sizeClass: "h-14 w-14 sm:h-20 sm:w-20 md:h-28 md:w-28",
    haloColor: "rgba(226, 232, 240, 0.26)",
    particleColors: ["#E2E8F0", "#FFFFFF"],
    orbClass: "glass-orb-steel opacity-85",
    ringed: false,
  },
  {
    id: "sapphire",
    label: "Sapphire cyan 3D sphere",
    startXRatio: 0.08,
    startYRatio: 0.5,
    sizeClass: "h-12 w-12 sm:h-20 sm:w-20 md:h-24 md:w-24",
    haloColor: "rgba(56, 189, 248, 0.3)",
    particleColors: ["#38BDF8", "#BAE6FD"],
    orbClass: "glass-orb-sapphire opacity-90",
    ringed: false,
  },
  {
    id: "rose",
    label: "Crimson rose 3D sphere",
    startXRatio: 0.9,
    startYRatio: 0.52,
    sizeClass: "h-12 w-12 sm:h-20 sm:w-20 md:h-24 md:w-24",
    haloColor: "rgba(251, 113, 133, 0.3)",
    particleColors: ["#FB7185", "#FECDD3"],
    orbClass: "glass-orb-rose opacity-90",
    ringed: false,
  },
  {
    id: "bronze",
    label: "Warm bronze 3D sphere",
    startXRatio: 0.13,
    startYRatio: 0.82,
    sizeClass: "h-14 w-14 sm:h-16 sm:w-16 lg:h-24 lg:w-24",
    haloColor: "rgba(245, 158, 11, 0.32)",
    particleColors: ["#F59E0B", "#FDE68A"],
    orbClass: "glass-orb-ember opacity-85",
    ringed: false,
  },
  {
    id: "ringed-purple",
    label: "Purple-ringed 3D sphere",
    startXRatio: 0.86,
    startYRatio: 0.82,
    sizeClass: "h-16 w-16 sm:h-28 sm:w-28 lg:h-36 lg:w-36",
    haloColor: "rgba(217, 70, 239, 0.34)",
    particleColors: ["#D946EF", "#F5D0FE"],
    orbClass: "glass-orb-violet opacity-90",
    ringed: true,
  },
];

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function StardustParticle({ particle, onDone }) {
  const { x, y, size, color, glow, duration, isSparkle } = particle;

  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.4 }}
      animate={{
        opacity: [0, 1, 0.4, 0],
        scale: [0.4, 1.1, 0],
      }}
      exit={{ opacity: 0, scale: 0 }}
      transition={{ duration, ease: "easeInOut" }}
      onAnimationComplete={() => onDone(particle.id)}
      style={{
        left: x,
        top: y,
        willChange: "transform, opacity",
      }}
      className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
    >
      {isSparkle ? (
        <svg
          width={size + 3}
          height={size + 3}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
          style={{
            filter: `drop-shadow(0 0 5px ${glow})`,
          }}
        >
          <path
            d="M8 0.5L9.4 6.6L15.5 8L9.4 9.4L8 15.5L6.6 9.4L0.5 8L6.6 6.6L8 0.5Z"
            fill={color}
          />
        </svg>
      ) : (
        <span
          className="block rounded-full"
          style={{
            width: `${size}px`,
            height: `${size}px`,
            backgroundColor: color,
            boxShadow: `0 0 ${Math.round(size * 2.4)}px ${glow}, 0 0 ${Math.round(size * 1.2)}px ${color}`,
          }}
        />
      )}
    </motion.span>
  );
}

export default function AboutSection() {
  const aboutRef = useRef(null);
  const orbRefs = useRef([]);
  const haloRefs = useRef([]);
  const physicsRef = useRef([]);
  const pointerRef = useRef({ active: false, x: 0, y: 0, prevX: 0, prevY: 0 });
  const particleIdRef = useRef(0);
  const prefersReducedMotion = useReducedMotion();
  const [particles, setParticles] = useState([]);

  const handleRemoveParticle = useCallback((id) => {
    setParticles((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const emitStars = useCallback(
    (centerX, centerY, spreadRadius, palette) => {
      if (prefersReducedMotion) return;

      const count = 2 + Math.floor(Math.random() * 2);
      const batch = [];

      for (let i = 0; i < count; i += 1) {
        particleIdRef.current += 1;
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.sqrt(Math.random()) * spreadRadius;
        const size = Number((2 + Math.random() * 3).toFixed(1));
        const color = palette[Math.floor(Math.random() * palette.length)];
        const glow = palette[0];
        const duration = Number((0.95 + Math.random() * 0.3).toFixed(2));
        const isSparkle = Math.random() < 0.35;

        batch.push({
          id: particleIdRef.current,
          x: centerX + Math.cos(angle) * radius,
          y: centerY + Math.sin(angle) * radius,
          size,
          color,
          glow,
          duration,
          isSparkle,
        });
      }

      setParticles((prev) => {
        const merged = [...prev, ...batch];
        return merged.length > MAX_PARTICLES
          ? merged.slice(merged.length - MAX_PARTICLES)
          : merged;
      });
    },
    [prefersReducedMotion]
  );

  // Initialize orb positions & run silky slow-glide 60fps zero-click physics loop
  useEffect(() => {
    const section = aboutRef.current;
    if (!section) return;

    const initOrClampBodies = (isFirstInit) => {
      const rect = section.getBoundingClientRect();
      const width = rect.width || window.innerWidth;
      const height = rect.height || window.innerHeight;
      const margin = 12;

      ORB_CONFIGS.forEach((cfg, index) => {
        const el = orbRefs.current[index];
        const diameter = el ? el.offsetWidth || 96 : 96;
        const radius = diameter / 2;

        if (isFirstInit || !physicsRef.current[index]) {
          const cx = clamp(
            width * cfg.startXRatio,
            radius + margin,
            Math.max(radius + margin, width - radius - margin)
          );
          const cy = clamp(
            height * cfg.startYRatio,
            radius + margin,
            Math.max(radius + margin, height - radius - margin)
          );
          physicsRef.current[index] = {
            x: cx,
            y: cy,
            vx: 0,
            vy: 0,
            radius,
            lastEmit: 0,
            phase: index * 1.15,
          };
        } else {
          const body = physicsRef.current[index];
          body.radius = radius;
          body.x = clamp(
            body.x,
            radius + margin,
            Math.max(radius + margin, width - radius - margin)
          );
          body.y = clamp(
            body.y,
            radius + margin,
            Math.max(radius + margin, height - radius - margin)
          );
        }
      });
    };

    initOrClampBodies(true);

    const handleResize = () => initOrClampBodies(false);
    window.addEventListener("resize", handleResize, { passive: true });

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now) => {
      const dtMs = Math.min(34, Math.max(8, now - lastTime));
      const dt = dtMs / 16.6667; // normalized to 60fps
      lastTime = now;

      const width = section.clientWidth || window.innerWidth;
      const height = section.clientHeight || window.innerHeight;
      const margin = 12;
      const bodies = physicsRef.current;

      // 1. Update each orb's velocity, drag, and boundary rebounds
      for (let i = 0; i < bodies.length; i += 1) {
        const body = bodies[i];
        if (!body) continue;

        if (!prefersReducedMotion) {
          // Gentle zero-gravity fluid drag for slow, dreamy coasting
          const drag = Math.pow(0.958, dt);
          body.vx *= drag;
          body.vy *= drag;

          // Clamp max speed so movement ALWAYS stays slow, calm, and smooth
          const maxSpeed = 4.8;
          const speed = Math.hypot(body.vx, body.vy);
          if (speed > maxSpeed) {
            const ratio = maxSpeed / speed;
            body.vx *= ratio;
            body.vy *= ratio;
          }

          if (Math.abs(body.vx) < 0.015) body.vx = 0;
          if (Math.abs(body.vy) < 0.015) body.vy = 0;

          body.x += body.vx * dt;
          body.y += body.vy * dt;

          // Soft boundary bounce strictly inside #about
          const minX = body.radius + margin;
          const maxX = Math.max(minX, width - body.radius - margin);
          const minY = body.radius + margin;
          const maxY = Math.max(minY, height - body.radius - margin);

          if (body.x < minX) {
            body.x = minX;
            body.vx = Math.abs(body.vx) * 0.55;
          } else if (body.x > maxX) {
            body.x = maxX;
            body.vx = -Math.abs(body.vx) * 0.55;
          }

          if (body.y < minY) {
            body.y = minY;
            body.vy = Math.abs(body.vy) * 0.55;
          } else if (body.y > maxY) {
            body.y = maxY;
            body.vy = -Math.abs(body.vy) * 0.55;
          }
        }
      }

      // 2. Soft orb-to-orb bounce so moving one ball gently glides others
      if (!prefersReducedMotion) {
        for (let i = 0; i < bodies.length; i += 1) {
          for (let j = i + 1; j < bodies.length; j += 1) {
            const a = bodies[i];
            const b = bodies[j];
            if (!a || !b) continue;

            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const dist = Math.hypot(dx, dy) || 0.001;
            const minDist = a.radius + b.radius + 6;

            if (dist < minDist) {
              const nx = dx / dist;
              const ny = dy / dist;
              const overlap = (minDist - dist) * 0.5;

              a.x -= nx * overlap;
              a.y -= ny * overlap;
              b.x += nx * overlap;
              b.y += ny * overlap;

              const rvx = b.vx - a.vx;
              const rvy = b.vy - a.vy;
              const velAlongNormal = rvx * nx + rvy * ny;

              if (velAlongNormal < 0) {
                const impulse = -0.78 * velAlongNormal;
                a.vx -= impulse * nx;
                a.vy -= impulse * ny;
                b.vx += impulse * nx;
                b.vy += impulse * ny;
              }
            }
          }
        }
      }

      // 3. Apply transforms, dynamic area glow, and stardust trail
      for (let i = 0; i < bodies.length; i += 1) {
        const body = bodies[i];
        const el = orbRefs.current[i];
        const haloEl = haloRefs.current[i];
        if (!body || !el) continue;

        const speed = Math.hypot(body.vx, body.vy);
        const bobY = prefersReducedMotion
          ? 0
          : Math.sin(now * 0.0014 + body.phase) * 5;
        const scale = 1 + Math.min(speed / 4.8, 1) * 0.07;

        const left = body.x - body.radius;
        const top = body.y - body.radius + bobY;
        el.style.transform = `translate3d(${left.toFixed(2)}px, ${top.toFixed(2)}px, 0) scale(${scale.toFixed(3)})`;
        el.style.opacity = "1";

        if (haloEl) {
          const glowStrength = Math.min(speed / 3.2, 1);
          const haloOpacity = 0.3 + glowStrength * 0.58;
          const haloScale = 0.96 + glowStrength * 0.28;
          haloEl.style.opacity = haloOpacity.toFixed(2);
          haloEl.style.transform = `translate(-50%, -50%) scale(${haloScale.toFixed(3)})`;
        }

        if (
          !prefersReducedMotion &&
          speed > 0.42 &&
          now - body.lastEmit >= EMIT_THROTTLE_MS
        ) {
          body.lastEmit = now;
          emitStars(
            body.x,
            body.y + bobY,
            Math.max(body.radius * 1.18, 34),
            ORB_CONFIGS[i].particleColors
          );
        }
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
    };
  }, [emitStars, prefersReducedMotion]);

  // Hover-only zero-click mouse interaction inside #about
  const handleSectionPointerMove = useCallback(
    (event) => {
      if (prefersReducedMotion || !aboutRef.current) return;

      const rect = aboutRef.current.getBoundingClientRect();
      const mx = event.clientX - rect.left;
      const my = event.clientY - rect.top;

      const prev = pointerRef.current;
      const rawDx = prev.active ? mx - prev.x : 0;
      const rawDy = prev.active ? my - prev.y : 0;

      pointerRef.current = {
        active: true,
        x: mx,
        y: my,
        prevX: prev.x,
        prevY: prev.y,
      };

      const mdx = clamp(rawDx, -24, 24);
      const mdy = clamp(rawDy, -24, 24);
      const bodies = physicsRef.current;

      for (let i = 0; i < bodies.length; i += 1) {
        const body = bodies[i];
        if (!body) continue;

        const dx = body.x - mx;
        const dy = body.y - my;
        const dist = Math.hypot(dx, dy) || 0.001;
        const hitRadius = body.radius + 36;

        if (dist < hitRadius) {
          const proximity = 1 - dist / hitRadius;
          const smoothWeight = 0.45 + proximity * 0.55;

          // Smoothly transfer cursor movement direction without clicking
          body.vx += mdx * 0.13 * smoothWeight;
          body.vy += mdy * 0.13 * smoothWeight;

          // Gentle outward zero-gravity nudge so slow cursor touch glides the ball cleanly
          const nx = dx / dist;
          const ny = dy / dist;
          body.vx += nx * 0.24 * proximity;
          body.vy += ny * 0.24 * proximity;
        }
      }
    },
    [prefersReducedMotion]
  );

  const handleSectionPointerLeave = useCallback(() => {
    pointerRef.current.active = false;
  }, []);

  return (
    <section
      id="about"
      ref={aboutRef}
      onPointerMove={handleSectionPointerMove}
      onPointerLeave={handleSectionPointerLeave}
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#0C0C0C] px-5 py-20 sm:px-8 md:px-10"
    >
      {/* Background Tiny Twinkling Stardust Trail Layer (z-0, strictly inside #about) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <AnimatePresence>
          {particles.map((particle) => (
            <StardustParticle
              key={particle.id}
              particle={particle}
              onDone={handleRemoveParticle}
            />
          ))}
        </AnimatePresence>
      </div>

      {/* 6 Hover-Interactive Slow-Glide 3D Orbs (z-10, zero click required) */}
      {ORB_CONFIGS.map((orb, index) => (
        <div
          key={orb.id}
          ref={(node) => {
            orbRefs.current[index] = node;
          }}
          aria-hidden="true"
          style={{ opacity: 0, willChange: "transform" }}
          className={`pointer-events-none absolute top-0 left-0 z-10 select-none ${orb.sizeClass}`}
        >
          <div className="relative h-full w-full">
            {/* Soft Diffuse Circular Area Glow Behind Each Ball */}
            <div
              ref={(node) => {
                haloRefs.current[index] = node;
              }}
              className="pointer-events-none absolute top-1/2 left-1/2 z-0 h-[195%] w-[195%] rounded-full blur-2xl"
              style={{
                opacity: 0.3,
                transform: "translate(-50%, -50%) scale(0.96)",
                background: `radial-gradient(circle, ${orb.haloColor} 0%, rgba(12, 12, 12, 0) 70%)`,
                willChange: "transform, opacity",
              }}
            />

            {/* 3D Glossy Sphere */}
            <div className="relative z-10 h-full w-full">
              {orb.ringed ? (
                <div className="flex h-full w-full items-center justify-center rounded-full border border-[#D7E2EA]/16 bg-white/[0.02] backdrop-blur-md">
                  <div
                    className={`${orb.orbClass} h-8 w-8 rounded-full sm:h-14 sm:w-14 lg:h-18 lg:w-18`}
                  />
                </div>
              ) : (
                <div className={`${orb.orbClass} h-full w-full rounded-full`} />
              )}
            </div>
          </div>
        </div>
      ))}

      {/* Centered Editorial Content (z-20 so text & CTA stay razor-sharp & always clickable) */}
      <div className="relative z-20 flex w-full max-w-4xl flex-col items-center text-center">
        <FadeIn y={30}>
          <h2 className="hero-heading text-[clamp(3rem,12vw,160px)] leading-none font-black tracking-tight uppercase">
            About me
          </h2>
        </FadeIn>

        <div className="mt-8 w-full max-w-[600px] sm:mt-12">
          <AnimatedText
            text={ABOUT_COPY}
            className="text-center text-lg leading-relaxed font-light text-[#D7E2EA] sm:text-xl md:text-2xl"
          />
        </div>

        <FadeIn delay={0.15} y={24} className="mt-12 sm:mt-14">
          <ContactButton href="/contact" label="Contact Me" />
        </FadeIn>
      </div>
    </section>
  );
}
