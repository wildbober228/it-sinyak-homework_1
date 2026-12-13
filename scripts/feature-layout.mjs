import { readdirSync } from "node:fs";
import { basename, dirname, join, sep } from "node:path";

import { layerOf } from "./feature-parts.mjs";
import { findTaskFolderProblem } from "./task-folder-layout.mjs";
import { findHelperProblem, findUtilsProblem } from "./utils-layout.mjs";

const LIBS_DIR = "libs";
const CORE_DIR = "core";
const ADAPTERS_DIR = "adapters";
const ROOT_MODULE = /^(types|constants)\.ts$/;
const HOOK_FILE = /^use\w+\.ts$/;
const STORE_FILE = /^\w+Store\.ts$/;
const SERVER_ADAPTER = /^(api|http)\.ts$/;

const libEntry = (lib) => new RegExp(`^${lib}\\.tsx?$`);

const findPartProblem = (name, layer) => {
  if (name.endsWith(".tsx")) return "разметка лежит в корне фичи";
  if (ROOT_MODULE.test(name))
    return "types.ts и constants.ts лежат в корне фичи";
  if (HOOK_FILE.test(name) && layer !== "logic") return "хуки лежат в logic/";

  if (STORE_FILE.test(name) && !["logic", "stores"].includes(layer)) {
    return "стор лежит в logic/ или в stores/";
  }

  return layer === "stores" && !STORE_FILE.test(name)
    ? "в stores/ только сторы"
    : null;
};

const findLayoutProblem = (file) => {
  const name = basename(file);

  if (name === "interface.ts") {
    return "interface.ts не используем: тип объявляется в файле, которому он нужен";
  }

  if (SERVER_ADAPTER.test(name)) {
    return "запросы к серверу и транспорт лежат в libs/api/";
  }

  if (name.endsWith(".d.ts")) return null;

  const layer = layerOf(dirname(file));

  if (layer !== "") return findPartProblem(name, layer);

  return name.endsWith(".ts") && !ROOT_MODULE.test(name)
    ? "код фичи лежит в logic/, общий для потомков — в stores/, tasks/, utils/"
    : null;
};

const findLibProblem = (srcDir, path) => {
  const [, lib, ...rest] = path.split(sep);

  if (rest.length === 2 && rest[0] === CORE_DIR) {
    return findHelperProblem(srcDir, path, rest[1]);
  }

  if (rest.length === 2 && rest[0] === ADAPTERS_DIR) return null;

  if (rest.length !== 1) {
    return "либа плоская: вход и функции в корне, ядро в core/, адаптеры в adapters/";
  }

  const entries = readdirSync(join(srcDir, LIBS_DIR, lib));
  const hasEntry = entries.some((entry) => libEntry(lib).test(entry));

  return hasEntry ? null : "у либы нет входа libs/<имя>/<имя>.ts";
};

const findProblem = (srcDir, path) => {
  const utilsProblem = findUtilsProblem(srcDir, path);

  if (utilsProblem !== undefined) return utilsProblem;

  const taskFolderProblem = findTaskFolderProblem(srcDir, path);

  if (taskFolderProblem !== undefined) return taskFolderProblem;

  return path.split(sep)[0] === LIBS_DIR
    ? findLibProblem(srcDir, path)
    : findLayoutProblem(join(srcDir, path));
};

export const collectLayoutProblems = (srcDir) => {
  return readdirSync(srcDir, { recursive: true })
    .filter((file) => /\.tsx?$/.test(file))
    .map((file) => [join(srcDir, file), findProblem(srcDir, file)])
    .filter(([, problem]) => problem);
};
