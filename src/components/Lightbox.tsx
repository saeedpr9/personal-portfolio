"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { withBasePath } from "@/lib/assets";
import type { GameMediaItem } from "@/data/portfolio";

interface LightboxProps {
  items: GameMediaItem[];
  activeIndex: number | null;
  accentColor: string;
  gameTitle: string;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

/**
 * Full-screen animated media viewer for a game's Key Art and gameplay screenshots.
 */
export function Lightbox({
  items,
  activeIndex,
  accentColor,
  gameTitle,
  onClose,
  onChangeIndex,
}: LightboxProps) {
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowLeft") {
        onChangeIndex((activeIndex + 1) % items.length);
      } else if (event.key === "ArrowRight") {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex]);

  const current = isOpen && activeIndex !== null ? items[activeIndex] : null;
  const goPrev = () => {
    if (activeIndex === null) return;
    onChangeIndex((activeIndex - 1 + items.length) % items.length);
  };
  const goNext = () => {
    if (activeIndex === null) return;
    onChangeIndex((activeIndex + 1) % items.length);
  };

  return (
    <AnimatePresence>
      {isOpen && activeIndex !== null && current && (
        <motion.div
          key="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`گالری تصاویر بازی ${gameTitle}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-black/95 p-4 backdrop-blur-md md:p-8"
          onClick={onClose}
        >
          {/* Top bar */}
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              <span
                className="px-3 py-1 text-xs font-extrabold tracking-wide text-black"
                style={{ backgroundColor: accentColor }}
              >
                {gameTitle}
              </span>
              <span className="text-sm font-medium text-zinc-300">
                {activeIndex + 1} از {items.length}
              </span>
            </div>

            <motion.button
              type="button"
              whileHover={{ scale: 1.08, rotate: 90 }}
              whileTap={{ scale: 0.92 }}
              onClick={onClose}
              aria-label="بستن پیش‌نمایش"
              className="flex h-11 w-11 cursor-pointer items-center justify-center border border-white/20 bg-white/5 text-white transition-colors hover:border-white hover:bg-white hover:text-black"
            >
              <X className="h-5 w-5" />
            </motion.button>
          </motion.div>

          {/* Main viewport */}
          <div
            className="relative mx-auto my-4 flex w-full max-w-6xl flex-1 items-center justify-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            {items.length > 1 && (
              <motion.button
                type="button"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={goPrev}
                aria-label="تصویر قبلی"
                className="flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center border border-white/20 bg-black/70 text-white transition-colors hover:border-white hover:bg-white hover:text-black"
              >
                <ChevronRight className="h-6 w-6" />
              </motion.button>
            )}

            <div className="relative flex max-h-[72vh] w-full items-center justify-center overflow-hidden border border-white/15 bg-zinc-950">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.src}
                  src={withBasePath(current.src)}
                  alt={current.alt}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="max-h-[72vh] w-full object-contain"
                />
              </AnimatePresence>
              {current.isPlaceholder && (
                <span className="absolute top-3 left-3 border border-white/25 bg-black/80 px-3 py-1 text-xs font-semibold text-zinc-200">
                  اسکرین‌شات نمونه — آماده جایگزینی
                </span>
              )}
            </div>

            {items.length > 1 && (
              <motion.button
                type="button"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={goNext}
                aria-label="تصویر بعدی"
                className="flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center border border-white/20 bg-black/70 text-white transition-colors hover:border-white hover:bg-white hover:text-black"
              >
                <ChevronLeft className="h-6 w-6" />
              </motion.button>
            )}
          </div>

          {/* Caption & Thumbnail strip */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="mx-auto flex w-full max-w-6xl flex-col items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-center text-sm font-medium text-zinc-200 md:text-base">
              {current.caption}
            </p>
            {items.length > 1 && (
              <div className="flex flex-wrap items-center justify-center gap-2">
                {items.map((item, idx) => {
                  const isSelected = idx === activeIndex;
                  return (
                    <motion.button
                      key={item.src}
                      type="button"
                      whileHover={{ scale: 1.06, y: -2 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => onChangeIndex(idx)}
                      aria-label={`نمایش تصویر ${idx + 1}`}
                      className="h-14 w-24 cursor-pointer overflow-hidden border-2 transition-opacity"
                      style={{
                        borderColor: isSelected ? accentColor : "rgba(255,255,255,0.2)",
                        opacity: isSelected ? 1 : 0.55,
                      }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={withBasePath(item.src)}
                        alt={item.alt}
                        className="h-full w-full object-cover"
                      />
                    </motion.button>
                  );
                })}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
