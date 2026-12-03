// DPM.LOL n'a pas d'API publique (le site s'appuie lui-même sur l'API Riot).
// On s'en sert uniquement pour mettre un lien vers le profil du joueur dans le résumé.

/** Lien vers le profil DPM du joueur (format dpm.lol/Pseudo-TAG). */
export function dpmProfileUrl(gameName, tagLine) {
  return `https://dpm.lol/${encodeURIComponent(gameName)}-${encodeURIComponent(tagLine)}`;
}
