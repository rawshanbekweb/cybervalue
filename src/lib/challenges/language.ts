/**
 * Competition texts are written in Uzbek and may carry an English version.
 * In English the English text is shown when there is one, else the Uzbek.
 */
export function inLanguage(english: boolean, uz: string, en: string) {
  return english && en.trim() ? en : uz;
}
