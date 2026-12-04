"use client";

import { useEffect } from "react";

export function PawCursor() {
  useEffect(() => {
    const root = document.documentElement;
    const pointer = window.matchMedia("(hover: hover) and (pointer: fine)");

    function reset() {
      root.removeAttribute("data-paw-down");
    }

    function update(event: PointerEvent) {
      if (event.pointerType !== "mouse" || !pointer.matches) {
        root.removeAttribute("data-paw-cursor");
        reset();
        return;
      }

      root.setAttribute("data-paw-cursor", "");
      root.toggleAttribute("data-paw-down", event.buttons !== 0);
    }

    function leave(event: PointerEvent) {
      if (!event.relatedTarget) reset();
    }

    function syncPointer() {
      root.toggleAttribute("data-paw-cursor", pointer.matches);
      reset();
    }

    const listeners = new AbortController();
    const options = { capture: true, signal: listeners.signal };
    window.addEventListener("pointermove", update, options);
    window.addEventListener("pointerdown", update, options);
    window.addEventListener("pointerup", reset, options);
    window.addEventListener("pointercancel", reset, options);
    window.addEventListener("pointerout", leave, options);
    window.addEventListener("lostpointercapture", reset, options);
    window.addEventListener("click", reset, options);
    window.addEventListener("contextmenu", reset, options);
    window.addEventListener("blur", reset, options);
    window.addEventListener("pagehide", reset, options);
    document.addEventListener("visibilitychange", reset, options);
    pointer.addEventListener("change", syncPointer, options);
    syncPointer();

    return () => {
      listeners.abort();
      root.removeAttribute("data-paw-cursor");
      reset();
    };
  }, []);

  return null;
}
