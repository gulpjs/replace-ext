import path from "node:path";

/**
 * Replaces the extension from `path` with `extension` and returns the updated path string.
 *
 * @param {string} npath The user-provided filepath.
 * @param {string} ext String to use as the extension.
 * @returns {string | undefined} The updated path if found.
 */
export default function replaceExt(npath, ext) {
  if (typeof npath !== "string") {
    return npath;
  }

  if (npath.length === 0) {
    return npath;
  }

  var nFileName = path.basename(npath, path.extname(npath)) + ext;
  var nFilepath = path.join(path.dirname(npath), nFileName);

  // Because `path.join` removes the head './' from the given path.
  // This removal can cause a problem when passing the result to `require` or
  // `import`.
  if (startsWithSingleDot(npath)) {
    return "." + path.sep + nFilepath;
  }

  return nFilepath;
}

/** *
 * @param {string} fpath provided filepath.
 * @returns {boolean} Result if path starts with a dot.
 */
function startsWithSingleDot(fpath) {
  var first2chars = fpath.slice(0, 2);
  return first2chars === "." + path.sep || first2chars === "./";
}
