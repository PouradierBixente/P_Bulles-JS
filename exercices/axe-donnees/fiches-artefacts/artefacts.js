// @ts-check

/**
 * Crée une fiche d'artefact.
 */
/**
 *
 * @param {number} id
 * @param {string} name
 * @param {number} power
 * @returns {{}}
 */
export function createArtifact(id, name, power) {
  // TODO
  return { id, name, power };
}

/**
 * Construit le libellé d'un artefact.
 */
/**
 *
 * @param {*} artifact
 * @returns {string}
 */
export function artifactLabel(artifact) {
  // TODO
  return `${artifact.name} (${artifact.power})`;
}

/**
 * Crée une copie d'un artefact avec une puissance augmentée.
 */
/**
 *
 * @param {*} artifact
 * @param {number} bonus
 * @returns {string}
 */
export function upgradeArtifact(artifact, bonus) {
  // TODO
  return { ...artifact, power: artifact.power + bonus };
}

/**
 * Crée une copie archivée d'un artefact.
 */
/**
 *
 * @param {*} artifact
 * @returns {string}
 */
export function archiveArtifact(artifact) {
  // TODO
  return { ...artifact, archived: true };
}

/**
 * Convertit un artefact en chaîne JSON.
 */
/**
 *
 * @param {string} artifact
 * @returns {string}
 */
export function toJson(artifact) {
  // TODO
  return JSON.stringify(artifact);
}

/**
 * Recrée un artefact à partir d'une chaîne JSON.
 */
/**
 *
 * @param {string} text
 * @returns {string}
 */
export function fromJson(text) {
  // TODO
  return JSON.parse(text);
}
