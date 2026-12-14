/**
 * Configuration saisonnière des fêtes de fin d'année (Noël & Nouvel An).
 * Active automatiquement les effets hivernaux (neige et accumulation de glace)
 * jusqu'au 15 janvier 2027 inclus, puis revient au design standard.
 */

export const HOLIDAY_SEASON_END_DATE = new Date("2027-01-15T23:59:59.999");

export const HOLIDAY_SNOW_STORAGE_KEY = "ansella_holiday_snow_enabled";

/**
 * Détermine si le thème saisonnier des fêtes est actuellement actif.
 */
export function isHolidaySeasonActive(referenceDate: Date = new Date()): boolean {
  return referenceDate.getTime() <= HOLIDAY_SEASON_END_DATE.getTime();
}
