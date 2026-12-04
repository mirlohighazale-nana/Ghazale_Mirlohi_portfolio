"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import type { mountCatDesk } from "@/components/cat-desk-scene";
import styles from "@/styles/cat-desk.module.css";
import { withBasePath } from "@/data/site-path";

type Engine = ReturnType<typeof mountCatDesk>;
const description = "A white cat in a pink bow tie at a computer desk with a cactus, a cup of coffee, and bookshelves";

export function CatDesk() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const engine = useRef<Engine | null>(null);
  const motion = useRef({ paused: false, reduced: false, pointer: null as { x: number; y: number } | null });
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const target = canvas.current;
    if (!target) return;

    let active = true;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");

    function updatePreference() {
      motion.current.reduced = preference.matches;
      engine.current?.refresh();
    }

    function useFallback() {
      engine.current?.dispose();
      engine.current = null;
      setReady(false);
    }

    updatePreference();
    preference.addEventListener("change", updatePreference);
    target.addEventListener("webglcontextlost", useFallback);

    import("@/components/cat-desk-scene").then(({ mountCatDesk }) => {
      if (!active) return;
      engine.current = mountCatDesk(target, motion.current);
      setReady(true);
    }).catch(() => {
      if (active) useFallback();
    });

    return () => {
      active = false;
      preference.removeEventListener("change", updatePreference);
      target.removeEventListener("webglcontextlost", useFallback);
      engine.current?.dispose();
      engine.current = null;
    };
  }, []);

  function followPointer(event: PointerEvent<HTMLElement>) {
    if (event.pointerType === "touch" || !engine.current) return;

    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    motion.current.pointer = {
      x: 2 * (event.clientX - left) / width - 1,
      y: 1 - 2 * (event.clientY - top) / height,
    };
    engine.current.refresh();
  }

  function releasePointer() {
    motion.current.pointer = null;
    engine.current?.refresh();
  }

  function togglePause() {
    motion.current.paused = !motion.current.paused;
    setPaused(motion.current.paused);
    engine.current?.refresh();
  }

  const PauseIcon = paused ? Play : Pause;

  return (
    <figure
      className={styles.frame}
      onPointerEnter={followPointer}
      onPointerMove={followPointer}
      onPointerLeave={releasePointer}
      onPointerCancel={releasePointer}
    >
      <div className={styles.art} role="img" aria-label={description}>
        <Image src={withBasePath("/cat-desk-fallback.svg")} fill sizes="(max-width: 610px) 90vw, 450px" alt="" unoptimized />
        <canvas ref={canvas} className={styles.scene} data-ready={ready || undefined} aria-hidden="true" />
      </div>
      {ready && (
        <button
          type="button"
          className={styles.control}
          aria-label={paused ? "Resume cat animation" : "Pause cat animation"}
          onClick={togglePause}
        >
          <PauseIcon size={16} aria-hidden="true" />
        </button>
      )}
    </figure>
  );
}
