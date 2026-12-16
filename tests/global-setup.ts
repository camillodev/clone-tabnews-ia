import { spawn, type ChildProcess } from "node:child_process";
import { setTimeout as sleep } from "node:timers/promises";
import { BASE_URL, PORT } from "./server";

const NEXT_BIN = "node_modules/next/dist/bin/next";
const STARTUP_TIMEOUT_MS = 30_000;

let server: ChildProcess | undefined;

async function isServerUp(): Promise<boolean> {
  try {
    await fetch(BASE_URL, { signal: AbortSignal.timeout(1000) });
    return true;
  } catch {
    return false;
  }
}

async function waitForServer(): Promise<void> {
  const deadline = Date.now() + STARTUP_TIMEOUT_MS;
  while (Date.now() < deadline) {
    if (server?.exitCode !== null) {
      throw new Error(
        "next start exited early. Run `npm run build` before the tests.",
      );
    }
    if (await isServerUp()) return;
    await sleep(250);
  }
  throw new Error(`Server did not answer at ${BASE_URL} in time.`);
}

/** Serves the production build for the tests, then stops it. */
export async function setup(): Promise<() => Promise<void>> {
  server = spawn(
    process.execPath,
    [NEXT_BIN, "start", "--port", String(PORT), "--hostname", "127.0.0.1"],
    { stdio: "inherit" },
  );
  await waitForServer();

  return async () => {
    if (!server || server.exitCode !== null) return;
    const exited = new Promise((resolve) => server?.once("exit", resolve));
    server.kill();
    await exited;
  };
}
