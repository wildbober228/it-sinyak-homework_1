import { readFileSync } from "node:fs";
import { basename, dirname, join, sep } from "node:path";

import { exportNames } from "./export-names.mjs";
import { isFeatureName } from "./feature-parts.mjs";

const UTILS_DIR = "utils";
const CORE_DIR = "core";
const HELPER_FILE = /^(\w+)\.ts$/;
const HOOK = /^use[A-Z]\w*$/;

const arrowExport = (name) =>
  new RegExp(
    `^export const ${name}\\s*=\\s*(?:async\\s*)?(?:<[^>]*>\\s*)?\\(`,
    "m",
  );

export const isHelper = (file) =>
  [UTILS_DIR, CORE_DIR].includes(basename(dirname(file)));

export const findHelperProblem = (srcDir, path, file) => {
  const name = HELPER_FILE.exec(file)?.[1];

  if (!name) return "утилита — файл .ts без разметки";
  if (HOOK.test(name)) return "хук — не утилита, хуки лежат в logic/";

  const source = readFileSync(join(srcDir, path), "utf8");
  const exports = exportNames(source);

  if (exports.length !== 1 || exports[0] !== name) {
    return `одна функция — один файл: экспортируй только «${name}»`;
  }

  return arrowExport(name).test(source)
    ? null
    : `утилита — функция: export const ${name} = (...) =>`;
};

export const findUtilsProblem = (srcDir, path) => {
  const parts = path.split(sep);
  const dirs = parts.slice(0, -1);
  const file = parts.at(-1);

  if (file === "utils.ts") {
    return "одна функция — один файл: utils/<функция>.ts";
  }

  if (!dirs.includes(UTILS_DIR)) return undefined;

  if (dirs.at(-1) !== UTILS_DIR) return "utils/ плоская: utils/<функция>.ts";

  const owner = dirs.at(-2) ?? "";

  if (owner !== "logic" && !isFeatureName(owner)) {
    return "utils/ лежит в logic/ или в корне фичи, у либы вместо неё ядро core/";
  }

  return findHelperProblem(srcDir, path, file);
};
