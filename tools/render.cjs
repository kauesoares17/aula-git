#!/usr/bin/env node
/*
 * Renderiza um short.html quadro a quadro (sem gravação de tela) e entrega:
 *   short.mp4  — 1080x1920, H.264, 30 fps, yuv420p, faststart (formato de Short)
 *   capa.png   — a capa da tecla C, 1080x1920
 *
 * Uso:
 *   node tools/render.cjs shorts/<pasta>/short.html [--out pasta] [--fps 30] [--from 0] [--to 10]
 *                        [--preview]   (quadros-chave em PNG, sem vídeo: um por cena)
 *                        [--scenes]    (só grava scenes.json, para tools/narrar.py)
 *                        [--audio narracao.wav]  (junta a narração ao MP4)
 *
 * O short.html precisa expor window.SHORT = { fps, duration, scenes, render(t), renderCover() }
 * (o template/short.html já faz isso).
 */
const path = require("path");
const fs = require("fs");
const { spawn } = require("child_process");
const { chromium } = require("playwright");

const args = process.argv.slice(2);
const input = args.find(a => !a.startsWith("--"));
const opt = (k, d) => { const i = args.indexOf("--" + k); return i >= 0 ? args[i + 1] : d; };
const flag = k => args.includes("--" + k);
if (!input) { console.error("uso: node tools/render.cjs caminho/short.html [--out pasta] [--preview]"); process.exit(1); }

const file = path.resolve(input);
const outDir = path.resolve(opt("out", path.dirname(file)));
fs.mkdirSync(outDir, { recursive: true });

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  page.on("console", m => { if (m.type() === "error" && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
  await page.goto("file://" + file + "?render=1");
  await page.waitForFunction(() => window.SHORT && typeof window.SHORT.render === "function", null, { timeout: 10000 });
  if (errors.length) { console.error("Erros na página:\n" + errors.join("\n")); process.exit(2); }

  const info = await page.evaluate(() => ({ fps: SHORT.fps, duration: SHORT.duration, scenes: SHORT.scenes }));
  const fps = +opt("fps", info.fps || 30);
  const from = +opt("from", 0), to = +opt("to", info.duration);
  const clip = { x: 0, y: 0, width: 1080, height: 1920 };
  console.log(`duração ${info.duration.toFixed(2)} s · ${info.scenes.length} cenas · ${fps} fps`);
  if (flag("scenes")) {                       // para tools/narrar.py
    fs.writeFileSync(path.join(outDir, "scenes.json"), JSON.stringify(info.scenes, null, 1));
    console.log("cenas →", path.join(outDir, "scenes.json"));
    await browser.close(); return;
  }

  // capa
  await page.evaluate(() => SHORT.renderCover());
  await page.screenshot({ path: path.join(outDir, "capa.png"), clip });
  console.log("capa →", path.join(outDir, "capa.png"));

  if (flag("preview")) {
    const dir = path.join(outDir, "preview"); fs.mkdirSync(dir, { recursive: true });
    for (const [i, s] of info.scenes.entries()) {
      for (const [tag, k] of [["a", 0.25], ["b", 0.75]]) {
        const t = s.start + s.dur * k;
        await page.evaluate(t => SHORT.render(t), t);
        await page.screenshot({ path: path.join(dir, `cena${String(i + 1).padStart(2, "0")}${tag}.png`), clip });
      }
    }
    console.log("prévia →", dir);
    await browser.close(); return;
  }

  const mp4 = path.join(outDir, "short.mp4");
  const ff = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(fps), "-i", "-",
    "-vf", "scale=1080:1920,format=yuv420p", "-c:v", "libx264", "-crf", "18", "-preset", "medium",
    "-r", String(fps), "-an", "-movflags", "+faststart", mp4], { stdio: ["pipe", "inherit", "inherit"] });
  const done = new Promise((res, rej) => ff.on("close", c => c === 0 ? res() : rej(new Error("ffmpeg saiu com " + c))));

  const n = Math.round((to - from) * fps);
  const t0 = Date.now();
  for (let f = 0; f < n; f++) {
    await page.evaluate(t => SHORT.render(t), from + f / fps);
    const buf = await page.screenshot({ type: "jpeg", quality: 95, clip });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once("drain", r));
    if (f % (fps * 5) === 0) process.stdout.write(`\r${(f / fps).toFixed(0)} / ${(n / fps).toFixed(0)} s`);
  }
  ff.stdin.end();
  await done;
  await browser.close();
  if (errors.length) console.warn("\nAvisos da página:\n" + errors.join("\n"));
  console.log(`\nvídeo → ${mp4}  (${n} quadros em ${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  const audio = opt("audio");
  if (audio) {
    const fin = path.join(outDir, "final.mp4");
    const r = require("child_process").spawnSync("ffmpeg", ["-y", "-loglevel", "error", "-i", mp4, "-i", path.resolve(audio),
      "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", fin], { stdio: "inherit" });
    if (r.status !== 0) throw new Error("ffmpeg (áudio) falhou");
    console.log("com narração →", fin);
  }
})().catch(e => { console.error(e); process.exit(1); });
