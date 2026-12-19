"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Mesure d'audience OpexIA : compte les pages vues, sans cookie ni donnée
 * personnelle (chemin de la page + site référent uniquement).
 * Branche d'aperçu « mesure-audience » — pas en production.
 */
const ENDPOINT = "https://opexia-landing-git-admin-espace-pht001s-projects.vercel.app/api/stats/collect";

export function Audience() {
  const pathname = usePathname();
  useEffect(() => {
    try {
      const body = JSON.stringify({ s: "emajor", p: pathname, r: document.referrer });
      if (navigator.sendBeacon) navigator.sendBeacon(ENDPOINT, new Blob([body], { type: "text/plain" }));
      else fetch(ENDPOINT, { method: "POST", body, keepalive: true, mode: "no-cors" });
    } catch {
      /* jamais bloquant */
    }
  }, [pathname]);
  return null;
}
