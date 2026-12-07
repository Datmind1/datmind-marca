// Que la marca no se contradiga a sí misma. Corre con `npm test`.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

const css = readFileSync(new URL("../marca.css", import.meta.url), "utf8");
const colors = readFileSync(new URL("../src/colors.ts", import.meta.url), "utf8");
const token = (name) => css.match(new RegExp(`--color-${name}:\\s*(#[0-9a-f]{6})`, "i"))?.[1].toLowerCase();

test("las series de los gráficos son las mismas en marca.css y en colors.ts", () => {
  const series = colors.match(/SERIES = \[([^\]]+)\]/)[1].match(/#[0-9a-f]{6}/gi).map((c) => c.toLowerCase());
  assert.deepEqual(series, [1, 2, 3, 4].map((i) => token(`series-${i}`)));
});

test("los neutros de los gráficos son los de la paleta ink", () => {
  for (const [name, step] of [["grid", 200], ["axis", 300], ["tick", 500], ["tickMuted", 400], ["label", 700], ["background", 50]]) {
    const value = colors.match(new RegExp(`${name}: "(#[0-9a-f]{6})"`, "i"))[1].toLowerCase();
    assert.equal(value, token(`ink-${step}`), name);
  }
});

test("ninguna serie usa un color de estado (bien, aviso, error)", () => {
  const status = ["success-500", "warning-500", "danger-500"].map(token);
  for (const i of [1, 2, 3, 4]) assert.ok(!status.includes(token(`series-${i}`)), `series-${i}`);
});

test("el azul de marca y el marino son los del sitio", () => {
  assert.equal(token("brand-600"), "#2f6bff");
  assert.equal(token("ink-900"), "#0b1b2b");
  assert.equal(colors.match(/blueLight: "(#[0-9a-f]{6})"/i)[1].toLowerCase(), token("brand-200"));
  assert.equal(colors.match(/blue: "(#[0-9a-f]{6})"/i)[1].toLowerCase(), token("brand-600"));
});

test("los archivos que pide marca.css existen", () => {
  for (const url of css.matchAll(/url\("\.\/([^"]+)"\)/g)) assert.ok(existsSync(new URL(`../${url[1]}`, import.meta.url)), url[1]);
});
