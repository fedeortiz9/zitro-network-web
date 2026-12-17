import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

// FICHA 64 — the owner removed the "internal points / no monetary value /
// symbolic mining / not transferable" notices from everything the user sees.
// Rule: only delete or neutralize; never add a phrase that says or hints that
// ZTR has value, a price, can be withdrawn, sold, exchanged or converted.
// This test scans the user-facing pages and fails on any phrase of either list.
// The Terms and the Privacy Policy live in other repos and are not touched.

const read = (relative) =>
  readFileSync(fileURLToPath(new URL(relative, import.meta.url)), "utf8");

const FILES = ["../index.html", "../eliminar-cuenta/index.html", "../whitepaper/index.html"];

// Phrases that must be gone (section 5 of the ficha).
const REMOVED = [
  "valor monetario", "puntos internos", "punto interno", "unidad interna", "participación interna",
  "simbólica", "transfier", "transferible", "no se retira", "retirarse", "convierte en dinero",
  "convertirse en dinero", "activo financiero", "no cotiza", "no se compra", "no se vende",
  "Minería de Puntos", "PUNTOS ZTR", "saldo de puntos", "bono en puntos",
  "monetary value", "internal points", "internal ZTR", "internal unit", "internal participation",
  "symbolic", "withdrawn", "into money", "financial asset", "not listed", "transferred between users",
  "Points Mining", "ZTR POINTS", "points balance", "points bonus",
  "valor monetário", "pontos internos", "saldo de pontos", "valeur monétaire", "points internes",
  "solde de points", "Geldwert", "ZTR-Punkte", "Punktestand", "मौद्रिक मूल्य", "आंतरिक ZTR",
  "قيمة نقدية", "货币价值", "内部积分", "积分余额",
];

// Phrases that must never be introduced.
const NEVER_ADD = [
  "valor real", "real value", "convertir en dinero", "cash out", "retirar tus ZTR",
  "withdraw your ZTR", "cotización", "price", "listing", "ganar dinero", "earn money",
];

for (const file of FILES) {
  const html = read(file);
  const lower = html.toLowerCase();
  test(`${file.replace("../", "")}: no removed notice and no value promise`, () => {
    for (const phrase of [...REMOVED, ...NEVER_ADD]) {
      assert.equal(
        lower.includes(phrase.toLowerCase()),
        false,
        `${file} still contains "${phrase}"`,
      );
    }
  });
}

test("the whitepaper keeps the legal notice that is NOT the removed one", () => {
  const html = read("../whitepaper/index.html");
  assert.match(html, /Zitro no ofrece asesoramiento financiero ni oportunidades de inversión\. Nada en este documento debe interpretarse como una promesa de ingresos\./);
  assert.match(html, /Zitro does not offer financial advice or investment opportunities\. Nothing in this document should be read as a promise of income\./);
  assert.match(html, /Participar en Zitro es gratis y no requiere ninguna inversión\./);
  assert.match(html, /Taking part in Zitro is free and requires no investment\./);
});

test("the home page keeps 'no calculations on your device' and 'free'", () => {
  const html = read("../index.html");
  assert.match(html, /Tu dispositivo no realiza cálculos para minar/);
  assert.match(html, /Your device performs no calculations to mine/);
  assert.match(html, /Sin cálculos en tu dispositivo • Gratis para todos/);
});
