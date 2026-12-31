// Renders highlights.html to public/videos/custodi-highlights.mp4 plus its poster image.
//   node video/render.mjs                 full video (macOS only: uses the system H.264 encoder)
//   node video/render.mjs --stills 2,8,20 PNG stills at those seconds, written to $OUT (default: a temp folder)
// Needs Google Chrome, or set CHROME to another Chromium binary. No npm packages.
import { spawn, execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const FPS = 30;
const WORKERS = 6;
const POSTER_TIME = 20.5;
const here = dirname(fileURLToPath(import.meta.url));
const videos = join(here, "../public/videos");
const chromeBin = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const work = mkdtempSync(join(tmpdir(), "custodi-video-"));

async function openPage(id) {
  const proc = spawn(chromeBin, ["--headless", "--remote-debugging-port=0", `--user-data-dir=${join(work, `profile${id}`)}`,
    "--no-first-run", "--hide-scrollbars", "--force-color-profile=srgb", "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
  const wsUrl = await new Promise((resolve, reject) => {
    let log = "";
    proc.stderr.on("data", (d) => { log += d; const m = log.match(/ws:\/\/\S+/); if (m) resolve(m[0]); });
    proc.on("error", reject);
    proc.on("exit", () => reject(new Error(`Chrome exited early:\n${log}`)));
  });
  const targets = await (await fetch(`http://${new URL(wsUrl).host}/json`)).json();
  const ws = new WebSocket(targets.find((x) => x.type === "page").webSocketDebuggerUrl);
  await new Promise((resolve) => ws.addEventListener("open", resolve, { once: true }));
  let next = 0;
  const waiting = new Map();
  ws.addEventListener("message", ({ data }) => {
    const msg = JSON.parse(data);
    const w = waiting.get(msg.id);
    if (!w) return;
    waiting.delete(msg.id);
    if (msg.error) w.reject(new Error(msg.error.message)); else w.resolve(msg.result);
  });
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    waiting.set(++next, { resolve, reject });
    ws.send(JSON.stringify({ id: next, method, params }));
  });
  const evaluate = async (expression) => {
    const r = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
    return r.result.value;
  };
  await send("Emulation.setDeviceMetricsOverride", { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });
  await send("Page.navigate", { url: `${pathToFileURL(join(here, "highlights.html"))}#render` });
  for (let i = 0; !(await evaluate("document.readyState === 'complete' && typeof render === 'function'")); i++) {
    if (i > 200) throw new Error("highlights.html did not load");
    await new Promise((r) => setTimeout(r, 50));
  }
  const fonts = await evaluate("Promise.all(['400','500','600','700'].map((w) => document.fonts.load(w + ' 40px Inter'))).then((f) => f.flat().length)");
  if (!fonts) throw new Error("Could not load the Inter font. Check the internet connection.");
  return {
    duration: await evaluate("DURATION"),
    async shot(t, file, format = "jpeg", quality = 95) {
      await evaluate(`render(${t})`);
      const { data } = await send("Page.captureScreenshot", { format, ...(format === "jpeg" && { quality }) });
      writeFileSync(file, Buffer.from(data, "base64"));
    },
    close: () => new Promise((resolve) => { proc.removeAllListeners("exit"); proc.on("exit", resolve); ws.close(); proc.kill(); }),
  };
}

const pages = [];
try {
  const stills = process.argv.indexOf("--stills");
  if (stills > 0) {
    const out = process.env.OUT ?? mkdtempSync(join(tmpdir(), "custodi-stills-"));
    mkdirSync(out, { recursive: true });
    pages.push(await openPage(0));
    for (const t of process.argv[stills + 1].split(",")) await pages[0].shot(Number(t), join(out, `still-${t}.png`), "png");
    console.log(`Stills in ${out}`);
  } else {
    const frames = join(work, "frames");
    mkdirSync(frames);
    mkdirSync(videos, { recursive: true });
    execFileSync("swiftc", ["-O", join(here, "encode.swift"), "-o", join(work, "encode")], { stdio: "inherit" });
    pages.push(...(await Promise.all(Array.from({ length: WORKERS }, (_, i) => openPage(i)))));
    const count = Math.round(pages[0].duration * FPS);
    let cursor = 0;
    await Promise.all(pages.map(async (page) => {
      while (cursor < count) {
        const i = cursor++;
        await page.shot(i / FPS, join(frames, `${String(i).padStart(5, "0")}.jpg`));
      }
    }));
    await pages[0].shot(POSTER_TIME, join(work, "poster.jpg"), "jpeg", 82);
    execFileSync(join(work, "encode"), [frames, join(work, "out.mp4"), String(FPS), String(count)], { stdio: "inherit" });
    copyFileSync(join(work, "out.mp4"), join(videos, "custodi-highlights.mp4"));
    copyFileSync(join(work, "poster.jpg"), join(videos, "custodi-highlights-poster.jpg"));
    console.log(`Rendered ${count} frames to public/videos/custodi-highlights.mp4`);
  }
} finally {
  await Promise.all(pages.map((page) => page.close()));
  rmSync(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
