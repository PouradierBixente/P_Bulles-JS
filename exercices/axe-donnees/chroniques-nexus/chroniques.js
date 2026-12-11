// @ts-check

/**
 * Représente une découverte conservée dans les Archives.
 */
export class Discovery {
  /**
   * Crée une nouvelle découverte.
   */
  /**
   *
   * @param {string} name
   * @param {Date} date
   * @param {number} importance
   */
  constructor(name, date, importance) {
    // TODO
    this.name = name;
    this.date = date instanceof Date ? date : new Date(date);
    this.importance = importance;
  }

  /**
   * Indique si la découverte est importante.
   */
  /**
   *
   * @returns {boolean}
   */
  isImportant() {
    // TODO
    return this.importance >= 4;
  }

  /**
   * Retourne l'année de la découverte.
   */
  /**
   *
   * @returns {number}
   */
  year() {
    // TODO
    return this.date.getFullYear();
  }
}

/**
 * Calcule le nombre de jours entre deux dates.
 */
/**
 *
 * @param {Date} date1
 * @param {Date} date2
 * @returns {number}
 */
export function daysBetween(date1, date2) {
  // TODO
  const Calcule = 1000 * 60 * 60 * 24;
  return Math.round(Math.abs(date1.getTime() - date2.getTime()) / Calcule);
}

/**
 * Recherche une découverte par son nom.
 */
/**
 *
 * @param {[*]} discoveries
 * @param {string} name
 * @returns {string}
 */
export function findDiscovery(discoveries, name) {
  // TODO
  return discoveries.find((discoveries) => discoveries.name === name);
}

/**
 * Construit un résumé d'une découverte.
 */
/**
 *
 * @param {*} discovery
 * @returns {string}
 */
export function discoverySummary(discovery) {
  // TODO
  return `${discovery.name} - ${discovery.year()}`;
}
