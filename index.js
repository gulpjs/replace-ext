import { basename, extname, dirname, join, sep } from "node:path";
/**
 * Replaces the extension from `path` with `extension` and returns the updated path string.
 *
 * @param {string} path The user-provided file
 * @param {string} ext String to use as the extension.
 * @returns {string | undefined} The updated path if found.
 */
export default function replaceExt(path, ext) {
  if (typeof path !== "string") {
    return path;
  }

  if (path.length === 0) {
    return path;
  }

  var nFileName = basename(path, extname(path)) + ext;
  var nFilepath = join(dirname(path), nFileName);

  // Because `join` removes the head './' from the given
  // This removal can cause a problem when passing the result to `require` or
  // `import`.
  if (startsWithSingleDot(path)) {
    return "." + sep + nFilepath;
  }

  return nFilepath;
}

/** *
 * @param {string} path provided file
 * @returns {boolean} Result if path starts with a dot.
 */
function startsWithSingleDot(path) {
  var first2chars = path.slice(0, 2);
  return first2chars === "." + sep || first2chars === "./";
}
