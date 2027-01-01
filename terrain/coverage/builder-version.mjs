/**
 * Bump when the engine or the work-unit settings change (radials, step, tier, low-band pass, the app's batch rules): a resume file
 * written by another version holds results of another model and must not be mixed into this run. It is also written into
 * coverage/meta.json as `builder`, and make-manifest.mjs refuses to publish a pack made by an older one.
 */
export const BUILDER_VERSION = 6; // 6: nothing is drawn past the last ground a radial could read; 5: the ground is read every 30 m between results, so a narrow ridge blocks; 4: long sweeps are sized so the forest correction always fits; 3: building loss above 3 GHz holds the 3 GHz value; forest correction; pack.json read first
