// One emoji for your wallet today — entry program.
//
// This tiny program delivers the bounty entry: it loads the
// neighbouring entry.txt file and writes its bytes to stdout
// exactly as stored, with no extra framing or decoration.

import { dirname, fromFileUrl, join } from "jsr:@std/path";

/** Resolve the path of entry.txt sitting next to this script. */
function entryFilePath(): string {
  const scriptDir = dirname(fromFileUrl(import.meta.url));
  return join(scriptDir, "entry.txt");
}

/** Read the entry file, reporting a friendly error if it is absent. */
async function loadEntryBytes(): Promise<Uint8Array> {
  const path = entryFilePath();
  try {
    return await Deno.readFile(path);
  } catch {
    console.error(`error: could not read the entry file at ${path}`);
    Deno.exit(1);
  }
}

// Emit the entry verbatim — stdout carries the emoji and nothing else.
const entryBytes = await loadEntryBytes();
Deno.stdout.writeSync(entryBytes);
