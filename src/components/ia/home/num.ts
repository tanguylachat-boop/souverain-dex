/** Le numéro décoratif d'une ligne : 01, 02, 03... */
export function num(index: number): string {
  return String(index + 1).padStart(2, "0");
}
