import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const U = require("../lib.js");
const close = (got, want, tol, label) =>
  assert.ok(Math.abs(got - want) <= tol, `${label}: got ${got}, expected ${want}`);

test("length, mass and time convert inside their own dimension", () => {
  close(U.convert(2.5, "m", "cm"), 250, 1e-12, "metres to centimetres");
  close(U.convert(250, "cm", "m"), 2.5, 1e-12, "and back");
  close(U.convert(1, "kg", "g"), 1000, 1e-12, "kilograms to grams");
  close(U.convert(1, "t", "kg"), 1000, 1e-12, "a tonne");
  close(U.convert(90, "min", "h"), 1.5, 1e-12, "ninety minutes");
  close(U.convert(1, "um", "nm"), 1000, 1e-9, "micrometres to nanometres");
});

test("area and volume follow the square and the cube", () => {
  close(U.convert(1, "m2", "cm2"), 10000, 1e-9, "a square metre is ten thousand square centimetres");
  close(U.convert(1, "L", "mL"), 1000, 1e-12, "a litre is a thousand millilitres");
  close(U.convert(1, "cm3", "mL"), 1, 1e-12, "a cubic centimetre is a millilitre");
  close(U.convert(1, "m3", "L"), 1000, 1e-12, "a cubic metre is a thousand litres");
});

test("energy, pressure, force and speed", () => {
  close(U.convert(1, "kJ", "J"), 1000, 1e-12, "a kilojoule");
  close(U.convert(1, "cal", "J"), 4.184, 1e-12, "a calorie");
  close(U.convert(1, "kWh", "J"), 3.6e6, 1e-6, "a kilowatt hour");
  close(U.convert(1, "atm", "Pa"), 101325, 1e-6, "an atmosphere");
  close(U.convert(1, "kgf", "N"), 9.80665, 1e-12, "a kilogram force");
  close(U.convert(36, "kmph", "mps"), 10, 1e-12, "thirty six kilometres an hour is ten metres a second");
});

test("converting between dimensions is refused, not answered", () => {
  assert.throws(() => U.convert(1, "m", "kg"), /مقادير مختلفة/);
  assert.throws(() => U.convert(1, "J", "N"), /مقادير مختلفة/);
  assert.throws(() => U.convert(1, "m", "parsec"), /مش في الجدول/);
  assert.throws(() => U.convert("abc", "m", "cm"), /مش رقم/);
});

test("prefixes move the decimal point", () => {
  close(U.fromPrefix(3.2, "k"), 3200, 1e-9, "3.2 kilo");
  close(U.fromPrefix(5, "m"), 0.005, 1e-12, "5 milli");
  close(U.fromPrefix(2, "u"), 2e-6, 1e-18, "2 micro");
  close(U.toPrefix(3200, "k"), 3.2, 1e-12, "and back to kilo");
  close(U.toPrefix(0.005, "m"), 5, 1e-12, "and back to milli");
  close(U.fromPrefix(1, ""), 1, 1e-12, "no prefix changes nothing");
  assert.throws(() => U.fromPrefix(1, "z"), /مش معروفة/);
});

test("scientific notation, including the carry when the mantissa rounds up", () => {
  const a = U.toScientific(0.00042);
  assert.equal(a.exponent, -4);
  close(a.mantissa, 4.2, 1e-12, "the mantissa");
  assert.ok(a.text.includes('× 10^'), "written the way the course writes it");
  const b = U.toScientific(999.9, 2);
  close(b.mantissa, 1, 1e-9, "999.9 to two figures carries into the next power");
  assert.equal(b.exponent, 3);
  assert.equal(U.toScientific(0).text, '0', "zero is just zero");
  assert.throws(() => U.toScientific(5, 20), /بين 0 و12/);
});

test("the unit list is grouped by dimension for the page menus", () => {
  const dims = U.dimensions();
  assert.ok(dims.includes('length') && dims.includes('energy') && dims.includes('pressure'));
  const lengths = U.listByDimension('length').map(u => u.key);
  assert.ok(lengths.includes('m') && lengths.includes('km'));
  assert.ok(U.listByDimension('length').every(u => typeof u.nameAr === 'string' && u.nameAr.length > 1));
});