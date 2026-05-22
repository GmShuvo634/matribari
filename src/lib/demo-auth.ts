import { useEffect, useState } from "react";

export type DemoUser = { name: string; email: string };

const KEY = "matrilab_demo_user";

export function getUser(): DemoUser | null {
  if (typeof window === "undefined") return null;
  try { return JSON.parse(localStorage.getItem(KEY) || "null"); } catch { return null; }
}

export function setUser(u: DemoUser | null) {
  if (typeof window === "undefined") return;
  if (u) localStorage.setItem(KEY, JSON.stringify(u));
  else localStorage.removeItem(KEY);
  window.dispatchEvent(new Event("matrilab-auth"));
}

export function useDemoAuth() {
  const [user, set] = useState<DemoUser | null>(null);
  useEffect(() => {
    set(getUser());
    const h = () => set(getUser());
    window.addEventListener("matrilab-auth", h);
    window.addEventListener("storage", h);
    return () => {
      window.removeEventListener("matrilab-auth", h);
      window.removeEventListener("storage", h);
    };
  }, []);
  return user;
}
