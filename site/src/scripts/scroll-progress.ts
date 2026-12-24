/** Avancement du défilement dans une section plus haute que l'écran, de 0 (en haut) à 1 (en bas). */
export function readScrollProgress(section: HTMLElement): number {
  const { top, height } = section.getBoundingClientRect();
  return Math.min(1, Math.max(0, -top / (height - innerHeight)));
}
