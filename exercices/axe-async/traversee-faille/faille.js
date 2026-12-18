// @ts-check

/**
 * Charge un fragment fourni par une fonction asynchrone.
 */
/**
 *
 * @param {*} loader
 * @returns {Promise<String>}
 */
export async function loadFragment(loader) {
  // TODO
  return await loader();
}

/**
 * Charge un fragment et construit son message de statut.
 */
/**
 *
 * @param {*} loader
 * @returns {Promise<String>}
 */
export async function fragmentStatus(loader) {
  // TODO
  return `Fragment reçu : ${await loader()}`;
}

/**
 * Charge un fragment et gère une éventuelle erreur.
 */
/**
 *
 * @param {*} loader
 * @returns {Promise<String>}
 */
export async function safeLoad(loader) {
  // TODO
  try {
    return await loader();
  } catch {
    return "Fragment indisponible";
  }
}

/**
 * Charge deux fragments successivement.
 */
/**
 *
 * @param {*} firstLoader
 * @param {*} secondLoader
 * @returns {Promise<*>}
 */
export async function loadSequence(firstLoader, secondLoader) {
  // TODO
  return [`${await firstLoader()}`, `${await secondLoader()}`];
}

/**
 * Vérifie l'état d'un portail distant et gère les erreurs.
 */
/**
 *
 * @param {*} loader
 * @returns {Promise<String>}
 */
export async function openPortal(loader) {
  // TODO
  try {
    if (await loader()) return "Portail ouvert";
    else return "Portail fermé";
  } catch {
    return "Erreur temporelle";
  }
}
