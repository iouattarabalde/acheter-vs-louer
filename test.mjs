// node --test    Extrait le modele de index.html, sans DOM, avec les valeurs par defaut de la page.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync(new URL('index.html', import.meta.url), 'utf8');
const script = html.slice(html.lastIndexOf('<script>') + 8, html.lastIndexOf('</script>'));
const fieldValue = id => {
  const tag = html.match(new RegExp(`<input[^>]*\\bid="${id}"[^>]*>`))?.[0] ?? '';
  return tag.match(/\bvalue="([^"]*)"/)?.[1] ?? '';
};
const cut = (a, b) => {
  const i = script.indexOf(a), j = script.indexOf(b, i);
  assert.ok(i >= 0 && j > i, `bloc introuvable : ${a}`);
  return script.slice(i, j);
};
const ctx = vm.createContext({ Math });
vm.runInContext(
  cut('const SCHL_BANDS', 'const DEFAULTS = {}') +
  cut('function periodicRate', 'function readState') +
  cut('function compute(', 'function renderEnvelopes') +
  cut('const FERR_MIN', 'function numOr') +
  ';Object.assign(globalThis, { compute, runScenario, retirement, incomeTax, transferDuty, FIELDS });', ctx);

function state(over = {}) {
  const s = {};
  for (const f of ctx.FIELDS) s[f] = parseFloat(fieldValue(f)) || 0;
  return { ...s, margOverrideRaw: '', amortYears: 25, freq: 'mensuel', envs: [{ v: 200000, on: true }],
    flags: { self: true, qualA: false, shock: false, cca: false, regFirst: false }, ...over };
}

test('les valeurs par defaut de la page sont bien lues', () => {
  const s = state();
  assert.equal(s.price, 800000);
  assert.equal(s.bpaFed > 10000, true);
});

test('droits de mutation 2026 sur 800 000 $', () => {
  assert.equal(Math.round(ctx.transferDuty(800000, state())), 11349);
});

test('a 20 % de mise de fonds, jamais de prime, quel que soit le prix', () => {
  const bad = [];
  for (let p = 300000; p <= 1400000; p += 1237) if (ctx.compute(state({ price: p, downPct: 20 })).acq.premium) bad.push(p);
  assert.deepEqual(bad.slice(0, 3), []);
});

test('a 5 % de mise de fonds, le pret reste assurable, quel que soit le prix', () => {
  const bad = [];
  for (let p = 300000; p <= 500000; p += 1237) if (ctx.compute(state({ price: p, downPct: 5 })).acq.notInsurable) bad.push(p);
  assert.deepEqual(bad.slice(0, 3), []);
});

test('un prix de 1,5 M$ et plus ne s\'assure pas sous 20 %', () => {
  assert.equal(ctx.compute(state({ price: 1500000, downPct: 10 })).acq.notInsurable, true);
  assert.equal(ctx.compute(state({ price: 1500000, downPct: 20 })).acq.notInsurable, false);
  assert.equal(ctx.compute(state({ price: 1499000, downPct: 10 })).acq.notInsurable, false);
});

test('l\'impot a la retraite suit l\'inflation : meme pouvoir d\'achat, meme part d\'impot', () => {
  const s = state({ endAge: 95 });
  const r = ctx.retirement(s);
  for (const k of ['louer', 'garder', 'vendre']) {
    for (const x of r.scen[k].rows) {
      const attendu = ctx.incomeTax(x.taxable / x.idx, s) * x.idx;
      assert.ok(Math.abs(x.tax - attendu) < 1, `${k} a ${x.age} ans : ${x.tax} au lieu de ${attendu}`);
    }
  }
});

test('un FERR qui suffit aux depenses ne fait pas vendre du non enregistre en plus', () => {
  const s = state();
  const base = ctx.compute(s, 60);
  const { rows } = ctx.runScenario('louer', 25, 0, s, base, 2);
  const inutiles = rows.filter(x => x.age >= 71 && x.wNon > 1 && x.non > 1 && x.wReg > 0 &&
    x.wReg + x.bn.tot - ctx.incomeTax((x.wReg + x.bn.rrq + x.bn.psv) / x.idx, s) * x.idx > x.housing + x.spend);
  assert.equal(inutiles.length, 0);
});

test('le bilan boucle chaque annee : encaisse = depenses + logement + impot, ou replace', () => {
  const s = state();
  const r = ctx.retirement(s);
  for (const k of ['louer', 'garder', 'vendre']) {
    let prev = null;
    for (const x of r.scen[k].rows) {
      if (prev) {
        const avant = (prev.reg + prev.non) * (1 + s.retRate / 100);
        const flux = x.bn.tot + x.rentCash - x.tax - x.spend - x.housing;
        assert.ok(Math.abs(avant + flux + x.manque - (x.reg + x.non)) < 2, `${k} ${x.age}`);
      }
      prev = x;
    }
  }
});
