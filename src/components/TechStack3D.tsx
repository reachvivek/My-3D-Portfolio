"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import dynamic from "next/dynamic";
import { motion } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { TechIcon } from "./TechStackCanvas";

// three.js, fiber and drei are ~1.2 MB; load them only when a tech card nears the viewport.
const TechStackCanvas = dynamic(() => import("./TechStackCanvas"), { ssr: false });

gsap.registerPlugin(ScrollTrigger);

const techIcons: TechIcon[] = [
  { name: "Java", modelPath: "java", scale: 0.95, rotation: [0.25, -0.5, 0] },
  { name: ".NET / C#", modelPath: "/models/csharp.glb", scale: 1, rotation: [0, -Math.PI / 2, 0], hide: ["Plane"] },
  { name: "Node.js", modelPath: "/models/node-transformed.glb", scale: 2.8, rotation: [0, -Math.PI / 2, 0] },
  { name: "React", modelPath: "/models/react_logo-transformed.glb", scale: 0.55, rotation: [0, 0, 0] },
  { name: "Angular", modelPath: "/models/angular.glb", scale: 1, rotation: [0, -Math.PI / 2, 0], hide: ["Plane"] },
  { name: "Python", modelPath: "/models/python-transformed.glb", scale: 0.45, rotation: [0, 0, 0] },
  { name: "AWS", modelPath: "/models/aws.glb", scale: 0.55, rotation: [0, 0, 0], tint: { blue: "#ffffff" } },
  { name: "Docker", modelPath: "/models/docker.glb", scale: 5, rotation: [0, -0.3, 0] },
  { name: "Three.js", modelPath: "/models/three.js-transformed.glb", scale: 0.032, rotation: [0, 0, 0], tint: { material_0: "#f5f5f5" }, center: true },
  { name: "Git", modelPath: "/models/git.glb", scale: 3.5, rotation: [0, 0, 0] },
];

/**
 * Ten cards means ten WebGL contexts. Create each one only when its card nears
 * the viewport, and stop its render loop while it is off screen.
 */
function useNearViewport(ref: RefObject<HTMLElement | null>) {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (entry.isIntersecting) setMounted(true);
      },
      { rootMargin: "300px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);

  return { mounted, visible };
}

function TechCard({ model }: { model: TechIcon }) {
  const canvasBoxRef = useRef<HTMLDivElement>(null);
  const { mounted, visible } = useNearViewport(canvasBoxRef);
  // Browsers cap live WebGL contexts, and third-party embeds further down the page
  // (LinkedIn) open many. If this card's context was dropped, give it a fresh canvas
  // when it is back on screen, at most once a second.
  const [contextLost, setContextLost] = useState(false);
  const [generation, setGeneration] = useState(0);
  const lastRemount = useRef(0);

  useEffect(() => {
    if (!visible || !contextLost) return;
    const wait = Math.max(0, 1000 - (Date.now() - lastRemount.current));
    const timer = setTimeout(() => {
      lastRemount.current = Date.now();
      setContextLost(false);
      setGeneration((g) => g + 1);
    }, wait);
    return () => clearTimeout(timer);
  }, [visible, contextLost]);

  return (
    <div className="tech-stack-card glass rounded-xl overflow-hidden group hover:border-gold/15 transition-all">
      <div ref={canvasBoxRef} className="h-36 sm:h-40 relative">
        {mounted && (
          <TechStackCanvas key={generation} model={model} active={visible} onContextLost={setContextLost} />
        )}
      </div>
      <div className="px-4 py-3 text-center">
        <p className="text-sm font-medium text-white/60 group-hover:text-white transition-colors">
          {model.name}
        </p>
      </div>
    </div>
  );
}

export default function TechStack3D() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!gridRef.current) return;

    const cards = gridRef.current.querySelectorAll(".tech-stack-card");
    gsap.fromTo(
      cards,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 85%",
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section id="skills" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
            Tech <span className="gradient-text">Stack</span>
          </h2>
          <p className="mt-3 text-white/40 text-sm sm:text-base">
            Technologies I work with daily.
          </p>
        </motion.div>

        <div
          ref={gridRef}
          className="grid grid-cols-2 lg:grid-cols-5 gap-4"
        >
          {techIcons.map((icon) => (
            <TechCard key={icon.name} model={icon} />
          ))}
        </div>

        {/* GitHub Activity */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="mt-16"
        >
          <a
            href="https://github.com/reachvivek"
            target="_blank"
            rel="noopener noreferrer"
            className="block glass rounded-xl p-6 sm:p-8 group hover:border-gold/15 transition-all"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-white/60 group-hover:text-white transition-colors">
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                </svg>
                <div>
                  <p className="text-sm font-semibold text-white/80 group-hover:text-white transition-colors">
                    @reachvivek
                  </p>
                  <p className="text-xs text-white/30">
                    View my open source contributions
                  </p>
                </div>
              </div>
              <svg
                className="w-5 h-5 text-white/20 group-hover:text-gold group-hover:translate-x-1 transition-all"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </div>
            {/* GitHub contribution graph image */}
            <div className="rounded-lg overflow-hidden opacity-70 group-hover:opacity-100 transition-opacity">
              <img
                src="/images/github-contributions.png"
                alt="GitHub contribution history"
                className="w-full h-auto"
              />
            </div>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
