// @ts-check

/**
 * Ajoute un artefact à l'inventaire.
 */
/**
 *
 * @param {string[]} inventory
 * @param {string} artifact
 * @returns {string[]}
 */
export function addArtifact(inventory, artifact) {
  // TODO
  inventory.push(artifact);
  return inventory;
}

/**
 * Retire le dernier artefact de l'inventaire.
 */
/**
 *
 * @param {string[]} inventory
 * @returns {*}
 */
export function removeLastArtifact(inventory) {
  // TODO
  return inventory.pop();
}

/**
 * Remplace un artefact à une position donnée.
 */
/**
 *
 * @param {string[]} inventory
 * @param {number} index
 * @param {string} artifact
 * @returns {string[]}
 */
export function replaceArtifact(inventory, index, artifact) {
  // TODO
  inventory.splice(index, 1, artifact);
  return inventory;
}

/**
 * Recherche un artefact par son nom.
 */
/**
 *
 * @param {string[]} inventory
 * @param {string} name
 * @returns {*}
 */
export function findArtifact(inventory, name) {
  // TODO
  return inventory.find((value) => value === name);
}

/**
 * Normalise le nom d'un artefact.
 */
/**
 *
 * @param {string} name
 * @returns {string}
 */
export function normalizeArtifactName(name) {
  // TODO
  return name.trim().toLowerCase();
}

/**
 * Indique si un code commence par le préfixe des Archives.
 */
/**
 *
 * @param {string} code
 * @returns {boolean}
 */
export function isArchiveCode(code) {
  // TODO
  return code.startsWith("ARC-");
}
