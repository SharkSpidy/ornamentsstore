/**
 * generate-zip.js
 * ----------------
 * Zips the current project folder for sharing/delivery, excluding
 * node_modules, dist, .git and other local-only files.
 *
 * Uses the operating system's native `zip` command (pre-installed on
 * macOS/Linux; on Windows use WSL or Git Bash, or see the archiver
 * fallback below).
 *
 * Usage:
 *   node generate-zip.js
 *
 * Output:
 *   ../ornament-store.zip  (one level above this project folder)
 */

import { execFileSync } from "child_process";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectName = path.basename(__dirname);
const zipName = `${projectName}.zip`;
const outputPath = path.join("..", zipName);

const EXCLUDES = [
  "node_modules/*",
  "*/node_modules/*",
  "dist/*",
  "dist-ssr/*",
  ".git/*",
  "*/.git/*",
  "*.zip",
  "*.log",
  "*.DS_Store",
];

try {
  // Remove any previous zip so archives don't stack on top of old contents
  execFileSync("rm", ["-f", outputPath], { cwd: __dirname });

  const args = ["-r", outputPath, ".", "-x", ...EXCLUDES];
  execFileSync("zip", args, { cwd: __dirname, stdio: "inherit" });

  console.log(`\n✔ Created ${path.resolve(__dirname, outputPath)}`);
} catch (err) {
  console.error(
    "\n✖ Native `zip` command not found or failed. Options:\n" +
      "  1) macOS/Linux: install zip (e.g. `sudo apt install zip`) and re-run.\n" +
      "  2) Windows: run this script from WSL or Git Bash.\n" +
      "  3) Or install the 'archiver' npm package and zip the folder manually,\n" +
      "     excluding node_modules, dist, and .git.\n"
  );
  process.exit(1);
}
