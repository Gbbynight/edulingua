"use client";
import { useEffect } from "react";

/** Đăng ký service worker (chỉ bản production, https hoặc localhost) và giữ lời mời cài đặt (Android) để nút “Cài ứng dụng” dùng. */
export type InstallPromptEvent = Event & { prompt(): Promise<void>; userChoice: Promise<{ outcome: "accepted" | "dismissed" }> };
declare global {
  interface Window {
    __edulinguaInstall?: InstallPromptEvent | null;
  }
}

export function PwaRegister() {
  useEffect(() => {
    const onPrompt = (e: Event) => {
      e.preventDefault();
      window.__edulinguaInstall = e as InstallPromptEvent;
      window.dispatchEvent(new Event("edulingua:installable"));
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
      navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch((err) => console.warn("[pwa] không đăng ký được service worker", err));
    }
    return () => window.removeEventListener("beforeinstallprompt", onPrompt);
  }, []);
  return null;
}
