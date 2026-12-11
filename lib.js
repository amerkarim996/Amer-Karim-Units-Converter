// Amer Karim Units Converter - the units the physics course uses, with the dimension checked (no DOM)
(function (root) {
  'use strict';

  // Every unit carries its dimension and how many base units it is worth
  var UNITS = {
    // length, base metre
    m: { dim: 'length', factor: 1, nameAr: 'متر' },
    cm: { dim: 'length', factor: 0.01, nameAr: 'سنتيمتر' },
    mm: { dim: 'length', factor: 0.001, nameAr: 'ملليمتر' },
    km: { dim: 'length', factor: 1000, nameAr: 'كيلومتر' },
    um: { dim: 'length', factor: 1e-6, nameAr: 'ميكرومتر' },
    nm: { dim: 'length', factor: 1e-9, nameAr: 'نانومتر' },
    // mass, base kilogram
    kg: { dim: 'mass', factor: 1, nameAr: 'كيلوجرام' },
    g: { dim: 'mass', factor: 0.001, nameAr: 'جرام' },
    mg: { dim: 'mass', factor: 1e-6, nameAr: 'ملليجرام' },
    t: { dim: 'mass', factor: 1000, nameAr: 'طن' },
    // time, base second
    s: { dim: 'time', factor: 1, nameAr: 'ثانية' },
    min: { dim: 'time', factor: 60, nameAr: 'دقيقة' },
    h: { dim: 'time', factor: 3600, nameAr: 'ساعة' },
    // area, base square metre
    m2: { dim: 'area', factor: 1, nameAr: 'متر مربع' },
    cm2: { dim: 'area', factor: 1e-4, nameAr: 'سنتيمتر مربع' },
    mm2: { dim: 'area', factor: 1e-6, nameAr: 'ملليمتر مربع' },
    // volume, base cubic metre
    m3: { dim: 'volume', factor: 1, nameAr: 'متر مكعب' },
    L: { dim: 'volume', factor: 0.001, nameAr: 'لتر' },
    mL: { dim: 'volume', factor: 1e-6, nameAr: 'ملليلتر' },
    cm3: { dim: 'volume', factor: 1e-6, nameAr: 'سنتيمتر مكعب' },
    // energy, base joule
    J: { dim: 'energy', factor: 1, nameAr: 'جول' },
    kJ: { dim: 'energy', factor: 1000, nameAr: 'كيلوجول' },
    cal: { dim: 'energy', factor: 4.184, nameAr: 'كالوري' },
    kcal: { dim: 'energy', factor: 4184, nameAr: 'كيلو كالوري' },
    kWh: { dim: 'energy', factor: 3.6e6, nameAr: 'كيلووات ساعة' },
    // pressure, base pascal
    Pa: { dim: 'pressure', factor: 1, nameAr: 'باسكال' },
    kPa: { dim: 'pressure', factor: 1000, nameAr: 'كيلوباسكال' },
    atm: { dim: 'pressure', factor: 101325, nameAr: 'ضغط جوي' },
    mmHg: { dim: 'pressure', factor: 133.322, nameAr: 'ملليمتر زئبق' },
    // force, base newton
    N: { dim: 'force', factor: 1, nameAr: 'نيوتن' },
    kgf: { dim: 'force', factor: 9.80665, nameAr: 'كيلوجرام قوة' },
    // speed, base metre a second
    mps: { dim: 'speed', factor: 1, nameAr: 'متر/ثانية' },
    kmph: { dim: 'speed', factor: 1000 / 3600, nameAr: 'كيلومتر/ساعة' }
  };

  var PREFIXES = {
    p: { power: -12, nameAr: 'بيكو' },
    n: { power: -9, nameAr: 'نانو' },
    u: { power: -6, nameAr: 'ميكرو' },
    m: { power: -3, nameAr: 'مللي' },
    '': { power: 0, nameAr: '' },
    k: { power: 3, nameAr: 'كيلو' },
    M: { power: 6, nameAr: 'ميجا' },
    G: { power: 9, nameAr: 'جيجا' }
  };

  function num(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error('القيمة ' + name + ' مش رقم');
    return n;
  }
  function unit(key) {
    var k = String(key == null ? '' : key).trim();
    if (!UNITS[k]) throw new Error('الوحدة ' + key + ' مش في الجدول');
    return UNITS[k];
  }

  function convert(value, from, to) {
    var v = num(value, 'القيمة');
    var a = unit(from), b = unit(to);
    if (a.dim !== b.dim) throw new Error('مش ممكن أحول من ' + from + ' (' + a.nameAr + ') لـ ' + to + ' (' + b.nameAr + ') لأنهم مقادير مختلفة');
    return v * a.factor / b.factor;
  }

  // A number written with a prefix, such as 3.2 k or 5 m, becomes its value with no prefix
  function fromPrefix(value, prefix) {
    var p = PREFIXES[String(prefix == null ? '' : prefix).trim()];
    if (!p) throw new Error('البادئة ' + prefix + ' مش معروفة');
    return num(value, 'القيمة') * Math.pow(10, p.power);
  }
  function toPrefix(value, prefix) {
    var p = PREFIXES[String(prefix == null ? '' : prefix).trim()];
    if (!p) throw new Error('البادئة ' + prefix + ' مش معروفة');
    return num(value, 'القيمة') / Math.pow(10, p.power);
  }

  // Scientific notation, which the course writes as a x 10^n
  function toScientific(value, digits) {
    var v = num(value, 'القيمة');
    var d = digits === undefined ? 3 : Number(digits);
    if (!isFinite(d) || d < 0 || d > 12) throw new Error('عدد الأرقام لازم يكون بين 0 و12');
    if (v === 0) return { mantissa: 0, exponent: 0, text: '0' };
    var exponent = Math.floor(Math.log10(Math.abs(v)));
    var mantissa = v / Math.pow(10, exponent);
    var rounded = Number(mantissa.toFixed(d));
    if (Math.abs(rounded) >= 10) { rounded = rounded / 10; exponent++; }
    return { mantissa: rounded, exponent: exponent, text: rounded + ' × 10^' + exponent };
  }

  function listByDimension(dim) {
    return Object.keys(UNITS).filter(function (k) { return UNITS[k].dim === dim; }).map(function (k) {
      return { key: k, nameAr: UNITS[k].nameAr };
    });
  }
  function dimensions() {
    var seen = {}, out = [];
    Object.keys(UNITS).forEach(function (k) {
      var d = UNITS[k].dim;
      if (!seen[d]) { seen[d] = true; out.push(d); }
    });
    return out;
  }

  var api = {
    UNITS: UNITS,
    PREFIXES: PREFIXES,
    convert: convert,
    fromPrefix: fromPrefix,
    toPrefix: toPrefix,
    toScientific: toScientific,
    listByDimension: listByDimension,
    dimensions: dimensions
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Units = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);