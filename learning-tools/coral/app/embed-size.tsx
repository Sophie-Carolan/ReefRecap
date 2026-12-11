"use client";
import { useEffect } from "react";
export default function EmbedSize() {
  useEffect(() => {
    if (window.parent === window) return;
    const content = document.getElementById("tool-content");
    if (!content) return;
    let frame = 0;
    const send = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const height = Math.ceil(content.getBoundingClientRect().height);
        for (const origin of ["https://reefrecap.com", "https://www.reefrecap.com"])
          window.parent.postMessage({ type: "reefrecap:resize", height }, origin);
      });
    };
    const observer = new ResizeObserver(send);
    observer.observe(content);
    window.addEventListener("load", send);
    send();
    return () => { observer.disconnect(); cancelAnimationFrame(frame); window.removeEventListener("load", send); };
  }, []);
  return null;
}
