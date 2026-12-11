// @ts-check

/**
 * Crée une promesse immédiatement résolue avec un message.
 */
/**
 *
 * @param {string} message
 * @returns {*}
 */
export function createSignal(message) {
  // TODO
  return new Promise((resolve) => {
    resolve(message);
  });
}

/**
 * Retourne une valeur après un délai.
 */
/**
 *
 * @param {string} value
 * @param {*} delay
 * @returns {*}
 */
export function delayValue(value, delay) {
  // TODO
  return new Promise((resolve) => {
    setTimeout(() => resolve(value), delay);
  });
}

/**
 * Vérifie un code temporel.
 */
/**
 *
 * @param {string} code
 * @returns {*}
 */
export function checkTemporalCode(code) {
  // TODO
  return new Promise((resolve, reject) => {
    if (code === "NYX") resolve("Code accepté");
    else reject(new Error("Code refusé"));
  });
}

/**
 * Prépare un message à partir d'un signal asynchrone.
 */
/**
 *
 * @param {string} message
 * @returns {*}
 */
export function prepareMessage(message) {
  // TODO
  return createSignal(message).then((message) => `Signal : ${message}`);
}

/**
 * Vérifie un code et transforme un rejet en message de refus.
 */
/**
 *
 * @param {string} code
 * @returns {*}
 */
export function safeTemporalCode(code) {
  // TODO
  return checkTemporalCode(code).catch(() => "Code refusé");
}
