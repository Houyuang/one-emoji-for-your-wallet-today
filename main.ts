// One emoji for your wallet today — Node 22 entry program.
//
// Purpose: output the contents of entry.txt without changing a
// single byte. The file sits beside this script, so we resolve its
// location from this module's own URL rather than trusting the
// caller's working directory — the program behaves the same no
// matter where it is invoked from.

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Work out the folder that holds this script, then point at the
// entry file that lives in that same folder.
const scriptFolder = dirname(fileURLToPath(import.meta.url));
const entryPath = join(scriptFolder, "entry.txt");

let payload: Buffer;

try {
  // Pull the file in as raw bytes so nothing gets re-encoded,
  // trimmed, or otherwise altered along the way.
  payload = readFileSync(entryPath);
} catch (error) {
  // Keep stdout clean on failure: explain on stderr, exit nonzero,
  // so a caller can tell a failed run apart from a successful one.
  const detail = error instanceof Error ? error.message : String(error);
  console.error(`Unable to read the entry file at ${entryPath}: ${detail}`);
  process.exit(1);
}

// Send the bytes straight to stdout — no trailing newline added,
// no banner, no extra output of any kind.
process.stdout.write(payload);
