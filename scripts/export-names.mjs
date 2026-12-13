const EXPORT_DECLARATION =
  /^export\s+(?:async\s+)?(?:const|let|function|class|type|interface|enum)\s+([\w$]+)/gm;

export const exportNames = (source) => {
  return [...source.matchAll(EXPORT_DECLARATION)].map(([, name]) => name);
};
