"use client";

import { useCallback, useSyncExternalStore } from "react";
import {
  HOLIDAY_SNOW_STORAGE_KEY,
  isHolidaySeasonActive,
} from "@/lib/holiday-theme";

interface HolidaySeasonState {
  /** Vrai uniquement jusqu'au 15 janvier 2027 inclus (côté client après hydratation). */
  isActive: boolean;
  /** Préférence utilisateur pour l'animation de chute de neige. */
  snowEnabled: boolean;
  /** Bascule l'animation de neige tout en conservant le design accessible. */
  toggleSnow: () => void;
}

const SNOW_CHANGE_EVENT = "ansella-holiday-snow-change";

const emptySubscribe = () => () => {};

function subscribeSnowStorage(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(SNOW_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(SNOW_CHANGE_EVENT, callback);
  };
}

function getSnowSnapshot(): boolean {
  try {
    return window.localStorage.getItem(HOLIDAY_SNOW_STORAGE_KEY) !== "false";
  } catch {
    return true;
  }
}

export function useHolidaySeason(): HolidaySeasonState {
  // Évite tout décalage d'hydratation SSR : false côté serveur, évalué côté client
  const isActive = useSyncExternalStore(
    emptySubscribe,
    () => isHolidaySeasonActive(),
    () => false
  );

  const snowEnabled = useSyncExternalStore(
    subscribeSnowStorage,
    getSnowSnapshot,
    () => true
  );

  const toggleSnow = useCallback(() => {
    const next = !getSnowSnapshot();
    try {
      window.localStorage.setItem(HOLIDAY_SNOW_STORAGE_KEY, String(next));
      window.dispatchEvent(new Event(SNOW_CHANGE_EVENT));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, []);

  return { isActive, snowEnabled, toggleSnow };
}
