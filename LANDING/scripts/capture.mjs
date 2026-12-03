#!/usr/bin/env node
/**
 * Screenshot tool with zero dependencies: drives the local Chrome over the
 * DevTools protocol (Node 22+ has a WebSocket client built in).
 *
 *   node scripts/capture.mjs styleframes   -> ../BRAND/styleframes/*.png + public/og.jpg
 *   node scripts/capture.mjs qa            -> docs/qa/*.jpg  (V01 archive: desktop, mobile, tablet, wide)
 *   node scripts/capture.mjs v2            -> docs/qa/v2/*.jpg (V02 home: desktop and mobile)
 *
 * Needs the site running (npm run dev, or npm start after a build).
 * BASE=http://localhost:3090 by default.
 */
import { spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const BASE = process.env.BASE ?? "http://localhost:3090";
const CHROME = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const PORT = 9347;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const hero = (p) => `(()=>{const s=document.querySelector('.hero');window.scrollTo(0,(s.offsetHeight-innerHeight)*${p})})()`;
const to = (sel, off = 0) => `(()=>{const e=document.querySelector('${sel}');window.scrollTo(0,e.getBoundingClientRect().top+scrollY+(${off}))})()`;

const pin = (sel, p) => `(()=>{const s=document.querySelector('${sel}');window.scrollTo(0,s.getBoundingClientRect().top+scrollY+(s.offsetHeight-innerHeight)*${p})})()`;

const VIEW = {
  desktop: { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false },
  wide: { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false },
  tablet: { width: 768, height: 1024, deviceScaleFactor: 1, mobile: true },
  mobile: { width: 390, height: 844, deviceScaleFactor: 2, mobile: true },
};

const story = [
  ["01-hero", null],
  ["02-hero-push", hero(0.33)],
  ["03-match-cut", hero(0.47)],
  ["04-material", hero(0.7)],
  ["05-fiber", hero(0.96)],
  ["06-material-body", to(".material", -40)],
  ["07-perf-durability", to(".perf--a")],
  ["08-perf-lightweight", to(".perf--b")],
  ["09-perf-odor", to(".perf--c")],
  ["10-perf-flame", to(".perf--d")],
  ["11-human", to(".human")],
  ["12-product", to(".reveal__grid", -84)],
  ["13-colors", to(".colors", -84)],
  ["14-industries", to(".industries__grid", -220)],
  ["15-system", to(".system__grid", -120)],
  ["16-lab", to(".lab__grid", -200)],
  ["17-closing", to(".closing")],
  ["18-contact", to(".contact")],
];

const v2 = [
  ["01-hero", null],
  ["02-manifesto", pin(".mf", 0.12)],
  ["03-manifesto-fly", pin(".mf", 0.62)],
  ["04-concept", to(".cp", 60)],
  ["05-perf-lightweight", pin(".pf__panel:nth-of-type(1)", 0.5)],
  ["06-perf-odor", pin(".pf__panel:nth-of-type(2)", 0.5)],
  ["07-perf-flame", pin(".pf__panel:nth-of-type(3)", 0.5)],
  ["08-perf-durability", pin(".pf__panel:nth-of-type(4)", 0.5)],
  ["09-human", to(".hm", 80)],
  ["10-world-offshore", pin(".wd", 0.3)],
  ["11-world-plant", pin(".wd", 0.6)],
  ["12a-weave-start", pin(".ps", 0.03)],
  ["12-weave-mid", pin(".ps", 0.1)],
  ["12b-weave-late", pin(".ps", 0.17)],
  ["13-product-persp", pin(".ps", 0.24)],
  ["14-product-rear", pin(".ps", 0.31)],
  ["15-product-features", pin(".ps", 0.47)],
  ["16-matter-fiber", pin(".ps", 0.99)],
  ["17-silhouette", to(".sm", 120)],
  ["18-tco", to(".tco")],
  ["19-contact", to(".contact")],
  ["20-finale", to(".fn")],
  ["21-footer", "window.scrollTo(0, document.documentElement.scrollHeight)"],
];

const jobs = {
  v2: [
    ...v2.map(([name, js]) => ({ url: "/pt", view: VIEW.desktop, js, out: path.join(ROOT, "docs", "qa", "v2", `desktop-${name}.jpg`) })),
    ...v2.map(([name, js]) => ({ url: "/pt", view: VIEW.mobile, js, out: path.join(ROOT, "docs", "qa", "v2", `mobile-${name}.jpg`) })),
    { url: "/en", view: VIEW.wide, out: path.join(ROOT, "docs", "qa", "v2", "wide-01-hero.jpg") },
    { url: "/en", view: VIEW.desktop, reduce: true, js: "window.scrollTo(0, innerHeight * 2.2)", out: path.join(ROOT, "docs", "qa", "v2", "desktop-30-reduced-motion.jpg") },
  ],
  styleframes: [
    ...["hero", "human", "matter", "product", "collection"].map((f, i) => ({
      url: `/en/styleframes/${f}`,
      view: VIEW.wide,
      out: path.join(ROOT, "..", "BRAND", "styleframes", `EVORK_SF_0${i + 1}_${f.toUpperCase()}.png`),
    })),
    { url: "/en/styleframes/hero", view: { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false }, out: path.join(ROOT, "public", "og.jpg"), og: true },
  ],
  qa: [
    ...story.map(([name, js]) => ({ url: "/en/v01", view: VIEW.desktop, js, out: path.join(ROOT, "docs", "qa", `desktop-${name}.jpg`) })),
    ...story.map(([name, js]) => ({ url: "/pt/v01", view: VIEW.mobile, js, out: path.join(ROOT, "docs", "qa", `mobile-${name}.jpg`) })),
    ...[story[0], story[3], story[11]].map(([name, js]) => ({ url: "/pt/v01", view: VIEW.tablet, js, out: path.join(ROOT, "docs", "qa", `tablet-${name}.jpg`) })),
    ...[story[0], story[3], story[11], story[12]].map(([name, js]) => ({ url: "/en/v01", view: VIEW.wide, js, out: path.join(ROOT, "docs", "qa", `wide-${name}.jpg`) })),
    { url: "/en/v01", view: VIEW.desktop, reduce: true, js: "window.scrollTo(0, innerHeight * 0.75)", out: path.join(ROOT, "docs", "qa", "desktop-30-reduced-motion.jpg") },
    { url: "/en/products", view: VIEW.desktop, out: path.join(ROOT, "docs", "qa", "desktop-20-catalog.jpg") },
    { url: "/en/products/evork-01", view: VIEW.desktop, out: path.join(ROOT, "docs", "qa", "desktop-21-product-page.jpg") },
    { url: "/pt/products", view: VIEW.mobile, out: path.join(ROOT, "docs", "qa", "mobile-20-catalog.jpg") },
    { url: "/pt/products/evork-01", view: VIEW.mobile, out: path.join(ROOT, "docs", "qa", "mobile-21-product-page.jpg") },
  ],
};

const list = jobs[process.argv[2]];
if (!list) {
  console.error("usage: node scripts/capture.mjs styleframes|qa|v2");
  process.exit(1);
}

const chrome = spawn(CHROME, ["--headless=new", `--remote-debugging-port=${PORT}`, `--user-data-dir=${mkdtempSync(path.join(tmpdir(), "evk-"))}`, "--hide-scrollbars", "--no-first-run", "about:blank"], { stdio: "ignore" });

try {
  let target;
  for (let i = 0; i < 50 && !target; i++) {
    await sleep(200);
    try {
      const pages = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json();
      target = pages.find((p) => p.type === "page");
    } catch {}
  }
  if (!target) throw new Error("Chrome did not start");
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener("open", r, { once: true }));
  let id = 0;
  const pending = new Map();
  const waiters = [];
  ws.addEventListener("message", (m) => {
    const d = JSON.parse(m.data);
    if (d.id && pending.has(d.id)) {
      pending.get(d.id)(d.result ?? d.error);
      pending.delete(d.id);
    } else if (d.method) {
      for (const w of waiters.filter((w) => w.method === d.method)) {
        waiters.splice(waiters.indexOf(w), 1);
        w.resolve();
      }
    }
  });
  const send = (method, params = {}) => new Promise((r) => (pending.set(++id, r), ws.send(JSON.stringify({ id, method, params }))));
  const event = (method) => new Promise((resolve) => waiters.push({ method, resolve }));
  await send("Page.enable");

  let lastKey = "";
  for (const job of list) {
    const key = job.url + JSON.stringify(job.view) + (job.reduce ? "r" : "");
    if (key !== lastKey) {
      await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: job.reduce ? "reduce" : "no-preference" }] });
      await send("Emulation.setDeviceMetricsOverride", job.view);
      if (job.view.mobile) await send("Emulation.setTouchEmulationEnabled", { enabled: true });
      const loaded = event("Page.loadEventFired");
      await send("Page.navigate", { url: BASE + job.url });
      await loaded;
      await sleep(2600);
      lastKey = key;
    }
    if (job.js) {
      await send("Runtime.evaluate", { expression: job.js });
      await sleep(1900);
    } else if (!job.og) {
      await send("Runtime.evaluate", { expression: "window.scrollTo(0,0)" });
      await sleep(900);
    }
    if (job.og) {
      // 1200 x 630 crop of the 1920 x 1080 hero styleframe, scaled to fit
      await send("Runtime.evaluate", { expression: "document.querySelector('.sf__canvas').style.cssText='zoom:0.625;height:1008px'" });
      await sleep(500);
    }
    const jpeg = job.out.endsWith(".jpg");
    const shot = await send("Page.captureScreenshot", jpeg ? { format: "jpeg", quality: 84 } : { format: "png" });
    mkdirSync(path.dirname(job.out), { recursive: true });
    writeFileSync(job.out, Buffer.from(shot.data, "base64"));
    console.log("✓", path.relative(path.join(ROOT, ".."), job.out));
  }
  ws.close();
} finally {
  chrome.kill();
}
