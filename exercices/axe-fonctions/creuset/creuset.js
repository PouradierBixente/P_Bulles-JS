// @ts-check

import { averageFragments, sumFragments } from "../fragments-energie/fragments";

// TODO : importer sumFragments et averageFragments depuis ../fragments-energie/fragments.js

/**
 * Crée une formule à partir d'un nom et d'un nombre variable d'ingrédients.
 */
/**
 *
 * @param {string} name
 * @param  {...number} ingredients
 * @returns {*}
 */
export function createFormula(name, ...ingredients) {
  // TODO
  let formula = {
    name: name,
    ingredients: ingredients,
    energy: sumFragments(...ingredients),
  };
  return formula;
}

/**
 * Répartit une énergie en parts égales.
 */
/**
 *
 * @param {number} energy
 * @param {number} parts
 * @returns {*}
 */
export function splitEnergy(energy, parts) {
  // TODO
  let split = {
    remainder: energy % parts,
    share: (energy - (energy % parts)) / parts,
  };
  return split;
}

/**
 * Analyse les ingrédients d'une formule.
 */
/**
 *
 * @param {*} formula
 * @returns {*}
 */
export function analyzeFormula(formula) {
  // TODO
  let min = null;
  let max = null;
  let average = null;
  for (let i of formula.ingredients) {
    if (min > i || min === null) min = i;
    if (max < i) max = i;
  }
  if (!isNaN(averageFragments(...formula.ingredients)))
    average = averageFragments(...formula.ingredients);

  let analyse = {
    name: formula.name,
    count: formula.ingredients.length,
    min: min,
    max: max,
    average: average,
  };
  return analyse;
}

/**
 * Compare l'énergie de deux formules.
 */
/**
 *
 * @param {*} first
 * @param {*} second
 * @returns {*}
 */
export function compareFormulas(first, second) {
  // TODO
  let gap = sumFragments(first.energy) - sumFragments(second.energy);
  let strongest = null;

  if (gap > 0) {
    strongest = first.name;
  }

  if (gap < 0) {
    strongest = second.name;
    gap = gap * -1;
  }

  if (gap === 0) {
    strongest = null;
  }

  let compare = {
    strongest,
    gap,
  };

  return compare;
}

/**
 * Fusionne deux formules en une nouvelle formule, sans modifier les originales.
 */
/**
 *
 * @param {string} name
 * @param {*} first
 * @param {*} second
 * @returns {*}
 */
export function fuseFormulas(name, first, second) {
  // TODO
  return createFormula(name, ...first.ingredients.concat(second.ingredients));
}
