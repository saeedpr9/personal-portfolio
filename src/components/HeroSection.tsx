"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownLeft, Gamepad2, Sparkles } from "lucide-react";
import type { CreatorProfile, GameWork } from "@/data/portfolio";

interface HeroSectionProps {
  creator: CreatorProfile;
  games: GameWork[];
}

const EASE_CINEMATIC = [0.16, 1, 0.3, 1] as const;

/**
 * Bold dark-canvas introduction section with choreographed load animations and scroll parallax.
 */
export function HeroSection({ creator, games }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgParallaxY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const contentParallaxY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  return (
    <header
      ref={sectionRef}
      className="relative overflow-hidden border-b border-white/10 bg-[#07070b]"
    >
      {/* Initial top accent sweep */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.9, ease: EASE_CINEMATIC }}
        className="pointer-events-none absolute top-0 right-0 left-0 h-[2px] origin-right bg-gradient-to-l from-[#d4ff00] via-[#ffd60a] to-transparent"
      />

      {/* Atmospheric grid & bold high-contrast parallax glows */}
      <motion.div
        style={{ y: bgParallaxY }}
        className="bg-hero-grid pointer-events-none absolute inset-0 opacity-85"
      />
      <motion.div
        aria-hidden="true"
        style={{ y: bgParallaxY, background: "rgba(212, 255, 0, 0.18)" }}
        className="animate-aura pointer-events-none absolute -top-32 -right-24 h-[460px] w-[460px] rounded-full blur-[140px]"
      />
      <motion.div
        aria-hidden="true"
        style={{ y: bgParallaxY, background: "rgba(124, 58, 237, 0.24)" }}
        className="animate-aura pointer-events-none absolute -bottom-40 left-0 h-[440px] w-[440px] rounded-full blur-[150px]"
      />

      <motion.div
        style={{ y: contentParallaxY, opacity: contentOpacity }}
        className="relative mx-auto flex min-h-[92vh] max-w-6xl flex-col justify-between px-6 py-12 md:px-10 md:py-16"
      >
        {/* Top identity strip (not a sticky navbar) */}
        <motion.div
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE_CINEMATIC }}
          className="flex flex-wrap items-center justify-between gap-4"
        >
          <motion.div
            whileHover={{ scale: 1.04 }}
            className="inline-flex items-center gap-2.5 border border-[#d4ff00]/40 bg-[#d4ff00]/10 px-4 py-1.5 text-sm font-bold text-[#d4ff00]"
          >
            <motion.span
              animate={{ rotate: [0, -10, 10, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, repeatDelay: 2.5 }}
            >
              <Gamepad2 className="h-4 w-4" />
            </motion.span>
            <span>{creator.roleTitle}</span>
          </motion.div>

          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-zinc-400"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#d4ff00]" />
            ویترین شخصی — ۲ اثر مستقل
          </motion.span>
        </motion.div>

        {/* Center hero typography */}
        <div className="my-auto py-14 md:py-20">
          <motion.p
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: EASE_CINEMATIC }}
            className="mb-4 text-lg font-extrabold tracking-tight text-[#d4ff00] md:text-2xl"
          >
            {creator.name}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 38 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.78, delay: 0.2, ease: EASE_CINEMATIC }}
            className="max-w-4xl text-4xl leading-[1.18] font-black tracking-tight text-white sm:text-5xl md:text-7xl"
          >
            {creator.heroHeadline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.34, ease: EASE_CINEMATIC }}
            className="mt-6 max-w-2xl text-base leading-relaxed font-normal text-zinc-300 md:text-xl"
          >
            {creator.heroTagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.46, ease: EASE_CINEMATIC }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <motion.a
              href={`#${games[0]?.id ?? "fanoos"}`}
              whileHover={{ scale: 1.03, y: -3 }}
              whileTap={{ scale: 0.97 }}
              className="group relative inline-flex items-center gap-3 overflow-hidden bg-[#d4ff00] px-7 py-4 text-base font-black text-[#07070b] shadow-[6px_6px_0_rgba(255,255,255,0.22)] transition-colors hover:bg-[#e4ff4d]"
            >
              <span
                aria-hidden="true"
                className="animate-sheen pointer-events-none absolute inset-y-0 w-1/2 bg-white/40 blur-sm"
              />
              <span className="relative">ورود به دنیای بازی‌ها</span>
              <motion.span
                animate={{ y: [0, 3, 0], x: [0, -2, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                className="relative"
              >
                <ArrowDownLeft className="h-5 w-5" />
              </motion.span>
            </motion.a>

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 border border-white/25 bg-white/5 px-6 py-4 text-base font-bold text-white transition-colors hover:border-[#d4ff00] hover:text-[#d4ff00]"
            >
              <span>ارتباط مستقیم</span>
            </motion.a>
          </motion.div>
        </div>

        {/* Dual-world preview strip at bottom of hero */}
        <div className="grid gap-4 border-t border-white/10 pt-8 sm:grid-cols-2">
          {games.map((game, idx) => (
            <motion.a
              key={game.id}
              href={`#${game.id}`}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.56 + idx * 0.12,
                ease: EASE_CINEMATIC,
              }}
              whileHover={{ y: -5, scale: 1.015 }}
              whileTap={{ scale: 0.99 }}
              className="group relative flex items-center justify-between gap-4 overflow-hidden border border-white/15 bg-white/[0.03] p-4 transition-colors hover:bg-white/[0.08]"
              style={{
                borderInlineStartWidth: "4px",
                borderInlineStartColor: game.atmosphere.primaryAccent,
              }}
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-zinc-400">
                  <span>{game.orderLabel}</span>
                  <span>•</span>
                  <span>{game.artStyle}</span>
                </div>
                <div className="mt-1 flex items-baseline gap-2.5">
                  <span className="text-xl font-black text-white">{game.title}</span>
                  <span
                    className="text-xs font-bold tracking-widest opacity-80"
                    style={{ color: game.atmosphere.primaryAccent }}
                  >
                    {game.subtitleEn}
                  </span>
                </div>
              </div>

              <motion.span
                whileHover={{ rotate: 18 }}
                className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/15 text-white transition-transform group-hover:scale-110"
                style={{
                  backgroundColor: game.atmosphere.primaryAccent,
                  color: game.atmosphere.accentTextOnPrimary,
                }}
              >
                <Sparkles className="h-4 w-4" />
              </motion.span>
            </motion.a>
          ))}
        </div>
      </motion.div>
    </header>
  );
}
