import { basename, extname, dirname, join, sep } from "node:path";
/**
 * Produces a new file path where the extension is replaced with the provided extension.
 *
 * @param {string} path The user-provided filepath.
 * @param {string} ext String to use as the extension.
 * @returns {string | undefined} The updated path if provided or `undefined` otherwise.
 */
export default function replaceExt(path, ext) {
  if (typeof path !== "string") {
    return path;
  }

  if (path.length === 0) {
    return path;
  }

  var fileName = basename(path, extname(path)) + ext;
  var filepath = join(dirname(path), fileName);

  // Because `join` removes the head './' from the given path.
  // This removal can cause a problem when passing the result to `require` or
  // `import`.
  if (startsWithSingleDot(path)) {
    return "." + sep + filepath;
  }

  return filepath;
}

/** *
 * @param {string} path provided filepath
 * @returns {boolean} Result if path starts with a dot.
 */
function startsWithSingleDot(path) {
  var first2chars = path.slice(0, 2);
  return first2chars === "." + sep || first2chars === "./";
}
