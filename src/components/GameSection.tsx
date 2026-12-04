"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Expand, Layers, Monitor, Palette, Sparkles } from "lucide-react";
import { withBasePath } from "@/lib/assets";
import type { GameWork } from "@/data/portfolio";
import { Lightbox } from "./Lightbox";

interface GameSectionProps {
  game: GameWork;
  reverseLayout?: boolean;
}

const EASE_CINEMATIC = [0.16, 1, 0.3, 1] as const;

// Deterministic ember particles for pixel medieval fantasy atmosphere
const EMBER_PARTICLES = [
  { left: "8%", size: 6, duration: "6.4s", delay: "0s", color: "#f59e0b" },
  { left: "16%", size: 4, duration: "8.2s", delay: "1.4s", color: "#ff2e54" },
  { left: "26%", size: 7, duration: "7.1s", delay: "0.6s", color: "#fde047" },
  { left: "35%", size: 5, duration: "9.0s", delay: "2.3s", color: "#ff2e54" },
  { left: "46%", size: 6, duration: "6.8s", delay: "1.1s", color: "#f59e0b" },
  { left: "58%", size: 4, duration: "7.8s", delay: "3.0s", color: "#fde047" },
  { left: "67%", size: 7, duration: "8.5s", delay: "0.3s", color: "#ff2e54" },
  { left: "78%", size: 5, duration: "6.2s", delay: "2.1s", color: "#f59e0b" },
  { left: "87%", size: 6, duration: "7.5s", delay: "1.7s", color: "#fde047" },
  { left: "93%", size: 4, duration: "8.8s", delay: "0.9s", color: "#ff2e54" },
];

/**
 * Full-bleed showcase section rendering a single Game with rich scroll choreography and atmospheric motion.
 */
export function GameSection({ game, reverseLayout = false }: GameSectionProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const stageParallaxY = useTransform(scrollYProgress, [0, 1], [32, -32]);
  const backdropParallaxY = useTransform(scrollYProgress, [0, 1], [-24, 24]);

  const { atmosphere } = game;
  const isComic = atmosphere.frameStyle === "comic";
  const extraArtworks = game.extraArtworks ?? [];
  const allMedia = [game.keyArt, ...game.screenshots, ...extraArtworks];

  const frameBoxStyle = isComic
    ? {
        border: "3px solid #000000",
        boxShadow: `8px 8px 0px #000000, 12px 12px 0px ${atmosphere.primaryAccent}`,
      }
    : {
        border: `2px solid ${atmosphere.primaryAccent}`,
        boxShadow: `0 0 0 4px #0b0410, 0 0 0 6px ${atmosphere.secondaryAccent}`,
      };

  return (
    <section
      ref={sectionRef}
      id={game.id}
      className="relative overflow-hidden border-b border-white/10 py-20 md:py-28"
      style={{ background: atmosphere.sectionBg }}
    >
      {/* Atmosphere texture & glowing backdrop */}
      <motion.div
        aria-hidden="true"
        style={{ y: backdropParallaxY }}
        className={`pointer-events-none absolute inset-0 opacity-75 ${atmosphere.overlayClass}`}
      />
      <div
        aria-hidden="true"
        className="animate-aura pointer-events-none absolute top-1/2 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[160px]"
        style={{ background: atmosphere.glowColor }}
      />

      {/* Per-game living ambient effects */}
      {isComic ? (
        <>
          {/* Sweeping lighthouse amber beam cone */}
          <div
            aria-hidden="true"
            className="animate-lighthouse-beam pointer-events-none absolute top-1/3 left-1/2 h-[760px] w-[420px] blur-2xl"
            style={{
              background:
                "conic-gradient(from 165deg at 50% 0%, transparent 0deg, rgba(255, 214, 10, 0.24) 18deg, rgba(255, 214, 10, 0.08) 32deg, transparent 48deg)",
            }}
          />
          {/* Subtle storm lightning cyan ambient pulse */}
          <div
            aria-hidden="true"
            className="animate-storm-flash pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 20% 15%, rgba(0, 229, 255, 0.22), transparent 55%)",
            }}
          />
        </>
      ) : (
        <>
          {/* Pixel corner markers */}
          <motion.div
            aria-hidden="true"
            animate={{ opacity: [0.6, 1, 0.6], scale: [1, 1.25, 1] }}
            transition={{ duration: 2.6, repeat: Infinity }}
            className="pointer-events-none absolute top-6 right-6 h-4 w-4"
            style={{ backgroundColor: atmosphere.secondaryAccent }}
          />
          <motion.div
            aria-hidden="true"
            animate={{ opacity: [0.6, 1, 0.6], scale: [1, 1.25, 1] }}
            transition={{ duration: 2.6, delay: 1.3, repeat: Infinity }}
            className="pointer-events-none absolute bottom-6 left-6 h-4 w-4"
            style={{ backgroundColor: atmosphere.primaryAccent }}
          />

          {/* Rising dragonfire pixel embers */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            {EMBER_PARTICLES.map((ember, idx) => (
              <span
                key={idx}
                className="animate-ember absolute bottom-0"
                style={
                  {
                    left: ember.left,
                    width: `${ember.size}px`,
                    height: `${ember.size}px`,
                    backgroundColor: ember.color,
                    boxShadow: `0 0 10px ${ember.color}`,
                    "--ember-duration": ember.duration,
                    "--ember-delay": ember.delay,
                  } as React.CSSProperties
                }
              />
            ))}
          </div>
        </>
      )}

      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        <div
          className={`grid items-start gap-10 lg:grid-cols-12 lg:gap-12 ${
            reverseLayout ? "lg:[&>*:first-child]:order-2" : ""
          }`}
        >
          {/* Narrative & Metadata Column */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.5, ease: EASE_CINEMATIC }}
              className="flex flex-wrap items-center gap-3"
            >
              <span
                className="px-3 py-1 text-xs font-black tracking-wider"
                style={{
                  backgroundColor: atmosphere.primaryAccent,
                  color: atmosphere.accentTextOnPrimary,
                }}
              >
                {game.orderLabel}
              </span>
              <span
                className="inline-flex items-center gap-1.5 border px-3 py-1 text-xs font-bold"
                style={{
                  borderColor: atmosphere.secondaryAccent,
                  color: atmosphere.secondaryAccent,
                  backgroundColor: atmosphere.panelBg,
                }}
              >
                <motion.span
                  animate={{ rotate: [0, 15, -15, 0] }}
                  transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                </motion.span>
                {game.releaseStatus}
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: reverseLayout ? -36 : 36 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.7, delay: 0.08, ease: EASE_CINEMATIC }}
              className="mt-5"
            >
              <p
                className="text-xs font-extrabold tracking-[0.28em] uppercase"
                style={{ color: atmosphere.secondaryAccent }}
              >
                {game.subtitleEn}
              </p>
              <h2 className="mt-1 text-5xl font-black tracking-tight text-white md:text-6xl">
                {game.title}
              </h2>
            </motion.div>

            {/* Metadata Badges */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.55, delay: 0.16, ease: EASE_CINEMATIC }}
              className="mt-6 flex flex-wrap gap-2.5 text-xs font-bold text-zinc-100"
            >
              <motion.span
                whileHover={{ y: -2, scale: 1.03 }}
                className="inline-flex items-center gap-1.5 border border-white/15 px-3 py-1.5"
                style={{ backgroundColor: atmosphere.panelBg }}
              >
                <Layers className="h-3.5 w-3.5" style={{ color: atmosphere.primaryAccent }} />
                {game.genre}
              </motion.span>
              <motion.span
                whileHover={{ y: -2, scale: 1.03 }}
                className="inline-flex items-center gap-1.5 border border-white/15 px-3 py-1.5"
                style={{ backgroundColor: atmosphere.panelBg }}
              >
                <Palette className="h-3.5 w-3.5" style={{ color: atmosphere.secondaryAccent }} />
                {game.artStyle}
              </motion.span>
              <motion.span
                whileHover={{ y: -2, scale: 1.03 }}
                className="inline-flex items-center gap-1.5 border border-white/15 px-3 py-1.5"
                style={{ backgroundColor: atmosphere.panelBg }}
              >
                <Monitor className="h-3.5 w-3.5" style={{ color: atmosphere.primaryAccent }} />
                {game.platform}
              </motion.span>
            </motion.div>

            {/* Hook quote */}
            <motion.blockquote
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.65, delay: 0.22, ease: EASE_CINEMATIC }}
              className="mt-7 border-r-4 py-1 pr-4 text-lg leading-relaxed font-bold text-white md:text-xl"
              style={{ borderColor: atmosphere.primaryAccent }}
            >
              {game.hook}
            </motion.blockquote>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.6, delay: 0.28, ease: EASE_CINEMATIC }}
              className="mt-4 text-base leading-relaxed text-zinc-200/90"
            >
              {game.description}
            </motion.p>

            {/* Key highlights */}
            <ul className="mt-6 space-y-2.5">
              {game.highlights.map((item, idx) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.34 + idx * 0.08,
                    ease: EASE_CINEMATIC,
                  }}
                  className="flex items-start gap-3 text-sm text-zinc-200"
                >
                  <span
                    className="mt-2 h-2 w-2 shrink-0"
                    style={{ backgroundColor: atmosphere.secondaryAccent }}
                  />
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>

            {extraArtworks.length > 0 && (
              <div className="mt-7 grid grid-cols-2 gap-3.5">
                {extraArtworks.map((art, idx) => {
                  const mediaIndex = 1 + game.screenshots.length + idx;
                  return (
                    <motion.button
                      key={art.src}
                      type="button"
                      onClick={() => setLightboxIndex(mediaIndex)}
                      initial={{ opacity: 0, y: 24, scale: 0.94 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true, amount: 0.12 }}
                      transition={{
                        duration: 0.55,
                        delay: 0.42 + idx * 0.1,
                        ease: EASE_CINEMATIC,
                      }}
                      whileHover={{ y: -5, scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="group relative block aspect-video w-full cursor-pointer overflow-hidden bg-black text-right"
                      style={{
                        border: isComic
                          ? "2px solid #000000"
                          : `2px solid ${atmosphere.secondaryAccent}`,
                        boxShadow: isComic
                          ? `5px 5px 0px #000000`
                          : `0 0 0 2px ${atmosphere.panelBg}`,
                      }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={withBasePath(art.src)}
                        alt={art.alt}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
                      <span
                        className="absolute top-2 left-2 flex h-7 w-7 items-center justify-center opacity-0 transition group-hover:opacity-100"
                        style={{
                          backgroundColor: atmosphere.secondaryAccent,
                          color: "#050508",
                        }}
                      >
                        <Expand className="h-3.5 w-3.5" />
                      </span>
                      <span className="absolute right-2.5 bottom-2 left-2.5 truncate text-[11px] font-bold text-zinc-100">
                        {art.caption}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Visual Stage Column: Key Art + Gameplay Screenshots */}
          <motion.div
            style={{ y: stageParallaxY }}
            className="space-y-4 lg:col-span-7"
          >
            {/* Key Art button */}
            <motion.button
              type="button"
              onClick={() => setLightboxIndex(0)}
              initial={{ opacity: 0, y: 40, scale: 0.93 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.75, ease: EASE_CINEMATIC }}
              whileHover={{ y: -5, scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className="group relative block aspect-video w-full cursor-pointer overflow-hidden bg-black text-right"
              style={frameBoxStyle}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={withBasePath(game.keyArt.src)}
                alt={game.keyArt.alt}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/15" />

              <span
                className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-black shadow-md transition group-hover:scale-105"
                style={{
                  backgroundColor: atmosphere.primaryAccent,
                  color: atmosphere.accentTextOnPrimary,
                }}
              >
                <Expand className="h-3.5 w-3.5" />
                بزرگ‌نمایی
              </span>

              <div className="absolute right-4 bottom-3 left-4 flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-white/95 md:text-sm">
                  {game.keyArt.caption}
                </span>
              </div>
            </motion.button>

            {/* Screenshots strip */}
            <div
              className={
                game.screenshotAspect === "portrait"
                  ? "grid grid-cols-2 gap-4 sm:grid-cols-3"
                  : "grid gap-4 sm:grid-cols-2"
              }
            >
              {game.screenshots.map((shot, idx) => {
                const mediaIndex = idx + 1;
                const aspectClass =
                  game.screenshotAspect === "portrait"
                    ? "aspect-[9/16]"
                    : "aspect-video";
                return (
                  <motion.button
                    key={shot.src}
                    type="button"
                    onClick={() => setLightboxIndex(mediaIndex)}
                    initial={{ opacity: 0, y: 34, scale: 0.94 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{
                      duration: 0.58,
                      delay: 0.18 + idx * 0.1,
                      ease: EASE_CINEMATIC,
                    }}
                    whileHover={{ y: -7, scale: 1.025 }}
                    whileTap={{ scale: 0.98 }}
                    className={`group relative ${aspectClass} w-full cursor-pointer overflow-hidden border border-white/20 bg-black text-right`}
                    style={{
                      borderColor: isComic ? "#000000" : "rgba(255,255,255,0.22)",
                      boxShadow: isComic
                        ? `5px 5px 0px #000000`
                        : `0 0 0 2px rgba(255,255,255,0.08)`,
                    }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={withBasePath(shot.src)}
                      alt={shot.alt}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />

                    {shot.isPlaceholder && (
                      <span className="absolute top-2.5 right-2.5 border border-white/20 bg-black/80 px-2 py-0.5 text-[11px] font-bold text-zinc-200">
                        اسکرین‌شات نمونه
                      </span>
                    )}

                    <span
                      className="absolute top-2.5 left-2.5 flex h-8 w-8 items-center justify-center opacity-0 transition group-hover:opacity-100"
                      style={{
                        backgroundColor: atmosphere.secondaryAccent,
                        color: "#050508",
                      }}
                    >
                      <Expand className="h-4 w-4" />
                    </span>

                    <p className="absolute right-3 bottom-2.5 left-3 truncate text-xs font-semibold text-zinc-100">
                      {shot.caption}
                    </p>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>

      <Lightbox
        items={allMedia}
        activeIndex={lightboxIndex}
        accentColor={atmosphere.primaryAccent}
        gameTitle={game.title}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(next) => setLightboxIndex(next)}
      />
    </section>
  );
}
