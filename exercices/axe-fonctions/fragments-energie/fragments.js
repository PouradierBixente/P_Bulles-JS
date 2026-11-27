// @ts-check

/**
 * Additionne un nombre variable de fragments d'énergie.
 */
/**
 *
 * @param  {...number} fragments
 * @returns {number}
 */
export function sumFragments(...fragments) {
  // TODO
  let number = 0;
  for (let i of fragments) number += i;
  return number;
}

/**
 * Compte le nombre de fragments reçus.
 */
/**
 *
 * @param  {...number} fragments
 * @returns {number}
 */
export function countFragments(...fragments) {
  // TODO
  return fragments.length;
}

/**
 * Calcule la moyenne des fragments reçus.
 */
/**
 *
 * @param  {...number} fragments
 * @returns {number}
 */
export function averageFragments(...fragments) {
  // TODO
  let number = 0;
  for (let i of fragments) number = number + i;
  return number / fragments.length;
}

/**
 * Ajoute la somme des fragments à une valeur de base.
 */
/**
 *
 * @param {number} base
 * @param  {...number} fragments
 * @returns {number}
 */
export function totalWithBase(base, ...fragments) {
  // TODO
  let number = 0;
  for (let i of fragments) number = number + i;
  return number + base;
}

/**
 * Construit un libellé indiquant le nombre de valeurs.
 */
/**
 *
 * @param {string} name
 * @param  {...number} values
 * @returns {string}
 */
export function formulaLabel(name, ...values) {
  // TODO
  return `${name} : ${values.length} valeurs`;
}

/**
 * Prépare un résumé contenant la somme des valeurs.
 */
/**
 *
 * @param {string} name
 * @param  {...number} values
 * @returns {string}
 */
export function prepareMixture(name, ...values) {
  // TODO
  let total = 0;
  for (let i of values) total += i;
  return `${name} = ${total}`;
}
