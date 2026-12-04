"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, ExternalLink, Mail } from "lucide-react";
import type { CreatorProfile } from "@/data/portfolio";

interface ContactFooterProps {
  creator: CreatorProfile;
}

const EASE_CINEMATIC = [0.16, 1, 0.3, 1] as const;

/**
 * Closing contact footer with animated reveal, one-click email copy, and LinkedIn link.
 */
export function ContactFooter({ creator }: ContactFooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(creator.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${creator.email}`;
    }
  };

  return (
    <footer id="contact" className="relative overflow-hidden bg-[#050508] py-20 md:py-24">
      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 36, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.7, ease: EASE_CINEMATIC }}
          className="border-2 border-[#d4ff00] bg-[#0b0b12] p-8 shadow-[8px_8px_0_#d4ff00] md:p-12"
        >
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-black tracking-widest text-[#d4ff00]">
                <span className="h-2 w-2 animate-ping rounded-full bg-[#d4ff00]" />
                راه‌های ارتباطی
              </span>
              <h2 className="mt-2 text-3xl font-black text-white md:text-5xl">
                گفتگو درباره بازی‌ها
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-300 md:text-base">
                برای تبادل نظر درباره کارگردانی و طراحی بازی‌های مستقل، بازخورد روی آثار یا آشنایی بیشتر، از طریق ایمیل یا لینکدین در ارتباط باشید.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <motion.button
                type="button"
                onClick={handleCopyEmail}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="group relative inline-flex cursor-pointer items-center justify-center gap-2.5 overflow-hidden bg-[#d4ff00] px-6 py-4 text-sm font-black text-[#07070b] transition-colors hover:bg-[#e4ff4d]"
              >
                <span
                  aria-hidden="true"
                  className="animate-sheen pointer-events-none absolute inset-y-0 w-1/2 bg-white/40 blur-sm"
                />
                {copied ? (
                  <>
                    <Check className="relative h-4 w-4" />
                    <span className="relative">ایمیل کپی شد!</span>
                  </>
                ) : (
                  <>
                    <Copy className="relative h-4 w-4" />
                    <span className="relative" dir="ltr">
                      {creator.email}
                    </span>
                  </>
                )}
              </motion.button>

              <motion.a
                href={`mailto:${creator.email}`}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center justify-center gap-2 border border-white/25 bg-white/5 px-5 py-4 text-sm font-bold text-white transition-colors hover:border-white"
              >
                <Mail className="h-4 w-4" />
                <span>ارسال ایمیل</span>
              </motion.a>

              <motion.a
                href={creator.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center justify-center gap-2 border border-[#38bdf8]/60 bg-[#38bdf8]/10 px-5 py-4 text-sm font-bold text-[#38bdf8] transition-colors hover:bg-[#38bdf8] hover:text-[#050508]"
              >
                <span>{creator.linkedinLabel}</span>
                <ExternalLink className="h-4 w-4" />
              </motion.a>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs font-medium text-zinc-500"
        >
          <span>
            {creator.name} — {creator.roleTitle}
          </span>
          <span>ساخته‌شده با Next.js و فونت آراد</span>
        </motion.div>
      </div>
    </footer>
  );
}
