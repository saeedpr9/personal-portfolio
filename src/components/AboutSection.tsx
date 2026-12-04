"use client";

import { motion } from "framer-motion";
import { Clapperboard, Compass } from "lucide-react";
import type { CreatorProfile } from "@/data/portfolio";

interface AboutSectionProps {
  creator: CreatorProfile;
}

const EASE_CINEMATIC = [0.16, 1, 0.3, 1] as const;

/**
 * Creator bio, artistic education track, and directing approach section.
 */
export function AboutSection({ creator }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-b border-white/10 bg-[#08080e] py-20 md:py-28"
    >
      <div className="bg-hero-grid pointer-events-none absolute inset-0 opacity-45" />
      <div
        aria-hidden="true"
        className="animate-aura pointer-events-none absolute -top-24 left-12 h-[320px] w-[320px] rounded-full blur-[130px]"
        style={{ background: "rgba(212, 255, 0, 0.1)" }}
      />

      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Bio & Education Column */}
          <div className="lg:col-span-6">
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, ease: EASE_CINEMATIC }}
              className="inline-block bg-[#d4ff00] px-3 py-1 text-xs font-black text-[#07070b]"
            >
              درباره سازنده
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, x: 32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.68, delay: 0.08, ease: EASE_CINEMATIC }}
              className="mt-4 text-3xl font-black text-white md:text-5xl"
            >
              {creator.aboutHeading}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: 0.16, ease: EASE_CINEMATIC }}
              className="mt-5 text-base leading-loose text-zinc-300 md:text-lg"
            >
              {creator.aboutBio}
            </motion.p>

            {/* Artistic Education Track */}
            <div className="mt-8 border border-white/15 bg-white/[0.03] p-5 md:p-6">
              <div className="flex items-center gap-2.5 text-sm font-black text-[#d4ff00]">
                <Clapperboard className="h-4 w-4" />
                <span>پیشینه هنری و تحصیلی</span>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {creator.education.map((item, idx) => (
                  <motion.div
                    key={item.degree}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.22 + idx * 0.09,
                      ease: EASE_CINEMATIC,
                    }}
                    whileHover={{ y: -4, borderColor: "rgba(212,255,0,0.65)" }}
                    className="border border-white/10 bg-[#0d0d16] p-3.5 transition-colors"
                  >
                    <div className="text-sm font-extrabold text-white">
                      {item.degree}
                    </div>
                    <div className="mt-1.5 text-xs font-medium text-zinc-400">
                      {item.subtitle}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Directing Approach Pillars Column */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, ease: EASE_CINEMATIC }}
              className="border border-white/15 bg-white/[0.03] p-6 md:p-8"
            >
              <div className="flex items-center gap-2.5 text-sm font-black text-[#d4ff00]">
                <Compass className="h-4 w-4" />
                <span>رویکرد کارگردانی در بازی‌سازی</span>
              </div>

              <div className="mt-6 space-y-4">
                {creator.creativePillars.map((pillar, idx) => (
                  <motion.div
                    key={pillar.number}
                    initial={{ opacity: 0, x: -24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.14 + idx * 0.11,
                      ease: EASE_CINEMATIC,
                    }}
                    whileHover={{ x: -5, borderColor: "rgba(212,255,0,0.65)" }}
                    className="group relative overflow-hidden border border-white/10 bg-[#0d0d16] p-5 transition-colors"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="text-lg font-black text-[#d4ff00]">
                        {pillar.number}
                      </span>
                      <h3 className="text-base font-black text-white md:text-lg">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                      {pillar.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
