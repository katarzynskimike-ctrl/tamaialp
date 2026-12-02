#!/usr/bin/env node
/* Użycie: node scripts/test-numer-dni.mjs */
import assert from 'node:assert';
import fs from 'node:fs';
import vm from 'node:vm';

const kod = fs.readFileSync(new URL('../numer-dni.js', import.meta.url), 'utf8');
const ukryty = (iso) => {
  let style = 0;
  const document = { createElement: () => ({}), head: { appendChild: () => style++ } };
  class Data extends Date { constructor() { super(iso); } }
  vm.runInNewContext(kod, { document, Intl, Date: Data });
  return style === 1;
};

for (const [iso, oczekiwane] of [
  ['2026-11-30T12:00:00Z', false], // pn
  ['2026-12-01T12:00:00Z', true],  // wt
  ['2026-12-02T12:00:00Z', false], // śr
  ['2026-12-03T12:00:00Z', true],  // cz
  ['2026-12-04T12:00:00Z', false], // pt
  ['2026-12-05T12:00:00Z', false], // sb
  ['2026-12-06T12:00:00Z', false], // nd
  ['2026-11-30T22:59:00Z', false], // zima: pn 23:59 w Polsce
  ['2026-11-30T23:00:00Z', true],  // zima: wt 00:00 w Polsce
  ['2026-12-01T23:00:00Z', false], // zima: śr 00:00 w Polsce
  ['2026-07-06T21:59:00Z', false], // lato: pn 23:59 w Polsce
  ['2026-07-06T22:00:00Z', true],  // lato: wt 00:00 w Polsce
]) assert.equal(ukryty(iso), oczekiwane, iso);

// Nowe miejsce z numerem bez data-numer zostałoby widoczne we wtorek i czwartek.
for (const plik of ['index.html', 'en/index.html', 'recepcja/index.html']) {
  const linie = fs.readFileSync(new URL('../' + plik, import.meta.url), 'utf8').split('\n');
  const gole = linie.filter((l) => /886[ -]?570[ -]?047/.test(l) && !/data-numer|"telephone"|TAMAIA_TRACK/.test(l));
  assert.deepEqual(gole.map((l) => l.trim().slice(0, 120)), [], plik);
  assert.ok(linie.some((l) => l.includes('<script src="/numer-dni.js"></script>')), plik + ': brak skryptu');
}
console.log('OK');
