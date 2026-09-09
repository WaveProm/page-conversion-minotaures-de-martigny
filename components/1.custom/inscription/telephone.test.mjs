import assert from "node:assert/strict";
import { test } from "node:test";
import { formatSwissPhone, normalizeSwissPhone } from "./telephone.js";

test("formatSwissPhone groupe en 3-3-2-2 au fil de la frappe", () => {
  assert.equal(formatSwissPhone("0"), "0");
  assert.equal(formatSwissPhone("0796"), "079 6");
  assert.equal(formatSwissPhone("0796576160"), "079 657 61 60");
});

test("formatSwissPhone ramene +41 / 0041 au format national", () => {
  assert.equal(formatSwissPhone("+41 79 657 61 60"), "079 657 61 60");
  assert.equal(formatSwissPhone("0041796576160"), "079 657 61 60");
});

test("formatSwissPhone ignore les caracteres parasites et tronque a 10 chiffres", () => {
  assert.equal(formatSwissPhone("079-657.61.60x99"), "079 657 61 60");
});

test("normalizeSwissPhone accepte un numero CH valide et rend l'E.164", () => {
  assert.deepEqual(normalizeSwissPhone("079 657 61 60"), {
    ok: true,
    value: "+41796576160",
  });
  assert.deepEqual(normalizeSwissPhone("+41 79 657 61 60"), {
    ok: true,
    value: "+41796576160",
  });
  assert.deepEqual(normalizeSwissPhone("027 722 12 34"), {
    ok: true,
    value: "+41277221234",
  });
});

test("formatSwissPhone repare un numero ampute de son prefixe (autofill iOS)", () => {
  assert.equal(formatSwissPhone("79 952 33 13"), "079 952 33 13");
  assert.equal(formatSwissPhone("799523313"), "079 952 33 13");
  assert.equal(formatSwissPhone("78 123 45 67"), "078 123 45 67");
  assert.equal(formatSwissPhone("27 722 12 34"), "027 722 12 34");
});

test("normalizeSwissPhone accepte un numero ampute de son prefixe (autofill iOS)", () => {
  assert.deepEqual(normalizeSwissPhone("79 952 33 13"), {
    ok: true,
    value: "+41799523313",
  });
});

test("normalizeSwissPhone refuse les numeros invalides", () => {
  assert.deepEqual(normalizeSwissPhone(""), { ok: false });
  assert.deepEqual(normalizeSwissPhone("123"), { ok: false });
  assert.deepEqual(normalizeSwissPhone("079 657 61 6"), { ok: false });
  assert.deepEqual(normalizeSwissPhone("0196576160"), { ok: false });
  assert.deepEqual(normalizeSwissPhone("0033 6 12 34 56 78"), { ok: false });
});
