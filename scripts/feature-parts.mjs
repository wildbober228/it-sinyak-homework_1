import { basename, dirname, relative, sep } from "node:path";

const PRIVATE_DIR = "logic";
const PRIVATE_PARTS = new Set(["tasks", "utils"]);
const PUBLIC_PARTS = new Set(["stores", "tasks", "utils"]);

export const isFeatureName = (name) => /^[A-Z]/.test(name);

const isPrivatePart = (dir) =>
  PRIVATE_PARTS.has(basename(dir)) && basename(dirname(dir)) === PRIVATE_DIR;

const isPublicPart = (dir) =>
  PUBLIC_PARTS.has(basename(dir)) && isFeatureName(basename(dirname(dir)));

const isTasksDir = (dir) =>
  basename(dir) === "tasks" && (isPrivatePart(dir) || isPublicPart(dir));

export const isTaskFolder = (dir) => isTasksDir(dirname(dir));

export const featureOf = (dir) => {
  if (isTaskFolder(dir)) return featureOf(dirname(dir));
  if (isPrivatePart(dir)) return dirname(dirname(dir));
  if (isPublicPart(dir) || basename(dir) === PRIVATE_DIR) return dirname(dir);

  return dir;
};

export const layerOf = (dir) => relative(featureOf(dir), dir);

export const isPrivateLayer = (layer) => layer.split(sep)[0] === PRIVATE_DIR;

export const isTask = (file) => {
  const dir = dirname(file);

  return isTasksDir(dir) || isTaskFolder(dir);
};

export const privateLayer = (layer) => {
  if (layer === "" || isPrivateLayer(layer)) return layer;

  return layer === "stores" ? PRIVATE_DIR : `${PRIVATE_DIR}${sep}${layer}`;
};

export const publicLayer = (layer) => {
  if (!isPrivateLayer(layer)) return layer;
  if (layer === PRIVATE_DIR) return "stores";

  return layer.slice(PRIVATE_DIR.length + 1);
};
