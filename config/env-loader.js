/**
 * Zero-dependency .env loader for local Node.js runs (node server.js / npm start).
 * Populates process.env from /.env only when variables are not already set in the environment.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ENV_PATH = path.resolve(__dirname, "..", ".env");

if (fs.existsSync(ENV_PATH)) {
  try {
    const raw = fs.readFileSync(ENV_PATH, "utf8");
    for (const rawLine of raw.split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line || line.startsWith("#")) continue;

      const cleaned = line.startsWith("export ") ? line.slice(7).trim() : line;
      const eqIdx = cleaned.indexOf("=");
      if (eqIdx <= 0) continue;

      const key = cleaned.slice(0, eqIdx).trim();
      if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(key)) continue;
      if (process.env[key] !== undefined) continue;

      let val = cleaned.slice(eqIdx + 1).trim();
      if (
        (val.startsWith('"') && val.endsWith('"') && val.length >= 2) ||
        (val.startsWith("'") && val.endsWith("'") && val.length >= 2)
      ) {
        val = val.slice(1, -1);
      } else {
        const inlineComment = val.indexOf(" #");
        if (inlineComment !== -1) {
          val = val.slice(0, inlineComment).trim();
        }
      }
      process.env[key] = val;
    }
  } catch (_err) {
    // Fail safely without exposing environment file contents
  }
}
