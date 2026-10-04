// Builds the cover, the dot-grid logo and the sub-service sprite tiles from tokens.json and the bundle.
// Run from the repo root: node brand/build.mjs   (needs Microsoft Edge or Chrome for the PNG renders)
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import vm from "node:vm";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const tokens = JSON.parse(readFileSync(path.join(root, "tokens.json"), "utf8"));
const color = (name, theme) => {
  const t = tokens.color.tokens.find((x) => x.name === name);
  return typeof t.value === "string" ? t.value : t.value[theme] ?? t.value.light;
};
const THEMES = ["light", "graphite"];

const BROWSERS = [
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/usr/bin/chromium", "/usr/bin/google-chrome",
];
const browser = BROWSERS.find((p) => existsSync(p));
const tmp = path.join(root, "brand", ".tmp");
mkdirSync(tmp, { recursive: true });

function render(html, out, width, height, scale = 1, transparent = false) {
  const file = path.join(tmp, path.basename(out) + ".html");
  writeFileSync(file, html);
  const args = ["--headless=new", "--disable-gpu", "--hide-scrollbars", `--window-size=${width},${height}`,
    `--force-device-scale-factor=${scale}`, "--virtual-time-budget=5000", `--screenshot=${out}`];
  if (transparent) args.push("--default-background-color=00000000");
  execFileSync(browser, [...args, pathToFileURL(file).href], { stdio: "ignore" });
  console.log("wrote", path.relative(root, out));
}

// ---------- Cover: components/Cover/preview.html with the system's CSS preloaded, as the Design page does ----------
const cover = readFileSync(path.join(root, "components/Cover/preview.html"), "utf8");
const css = ["dist/tokens.css", "components/bundle.css"].map((p) => `<link rel="stylesheet" href="${pathToFileURL(path.join(root, p)).href}">`).join("");
for (const theme of THEMES) {
  const html = cover.replace("<html lang=\"en\">", `<html lang="en" data-theme="${theme}">`).replace("<head>", "<head>" + css);
  render(html, path.join(root, "assets", theme === "light" ? "cover.png" : "cover-graphite.png"), 960, 288, 2);
}

// ---------- Main logo: the Lifedots grid on an ink tile (4 x 4: 10 past, 1 today in ember, 5 future) ----------
// Geometry follows the cover's dot bar: pitch 24 / dot r 5 / today r 6, radius-lg tile, scaled to a 512 square.
function logoSvg(theme) {
  const tile = color("ink", theme), past = color("surface", theme), now = color("ember", theme), future = color("muted", theme);
  const pitch = 96, r = 20, start = 256 - 1.5 * pitch;
  let dots = "";
  for (let i = 0; i < 16; i++) {
    const cx = start + (i % 4) * pitch, cy = start + Math.floor(i / 4) * pitch;
    const fill = i < 10 ? past : i === 10 ? now : future;
    dots += `<circle cx="${cx}" cy="${cy}" r="${i === 10 ? 24 : r}" fill="${fill}"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512"><title>thanakorn.</title><rect width="512" height="512" rx="112" fill="${tile}"/>${dots}</svg>`;
}

// ---------- Sub-service sprites: PixelSprite maps from the bundle, on a surface tile ----------
const sandbox = { window: { React: { createElement: () => null } } };
vm.runInNewContext(readFileSync(path.join(root, "components/bundle.js"), "utf8"), sandbox);
const { maps, fills } = sandbox.window.Thanakorn.PixelSprite;
const fillToken = (v) => v.match(/var\(--(.+)\)/)[1];

function spriteSvg(name, theme) {
  const cell = 32, off = 64; // 12 cells x 32 = 384, centred in 512
  let rects = "";
  maps[name].forEach((row, y) => [...row].forEach((ch, x) => {
    if (fills[ch]) rects += `<rect x="${off + x * cell}" y="${off + y * cell}" width="${cell}" height="${cell}" fill="${color(fillToken(fills[ch]), theme)}"/>`;
  }));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512" shape-rendering="crispEdges"><title>${name}</title><rect x="8" y="8" width="496" height="496" rx="104" fill="${color("surface", theme)}" stroke="${color("border-strong", theme)}" stroke-width="16" shape-rendering="geometricPrecision"/>${rects}</svg>`;
}

function emit(dir, base, svgFor) {
  mkdirSync(dir, { recursive: true });
  for (const theme of THEMES) {
    const svg = svgFor(theme), suffix = theme === "light" ? "" : "-graphite";
    writeFileSync(path.join(dir, `${base}${suffix}.svg`), svg);
    const page = `<!doctype html><style>html,body{margin:0;background:transparent}svg{display:block;width:100vw;height:100vh}</style>${svg}`;
    // Headless windows have a minimum width, so lay out at 512 and scale the device pixels down.
    for (const size of [512, 192, 32]) render(page, path.join(dir, `${base}${suffix}-${size}.png`), 512, 512, size / 512, true);
  }
}

emit(path.join(root, "brand/logo"), "logo", logoSvg);
for (const name of ["pulse", "box", "slides"]) emit(path.join(root, "brand/sprites"), name, (t) => spriteSvg(name, t));
rmSync(tmp, { recursive: true, force: true });
