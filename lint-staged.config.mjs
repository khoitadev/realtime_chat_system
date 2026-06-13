/** @type {import('lint-staged').Configuration} */

/** Quote paths for Windows cmd (parentheses in Next.js routes e.g. `(chat)`). */
function quotePath(file) {
  return `"${file.replace(/\\/g, "/").replace(/"/g, '\\"')}"`;
}

function toFrontendRel(file) {
  const normalized = file.replace(/\\/g, "/");
  const marker = "/frontend/";
  const idx = normalized.indexOf(marker);
  return idx === -1
    ? normalized.replace(/^frontend\//, "")
    : normalized.slice(idx + marker.length);
}

export default {
  "frontend/**/*.{ts,tsx}": (filenames) =>
    filenames.map((file) => {
      const rel = toFrontendRel(file);
      return `pnpm -C frontend exec eslint --max-warnings=0 --fix ${quotePath(rel)}`;
    }),
  "backend/**/*.ts": () => "pnpm -C backend run lint",
};
