# Amer Karim - Units Converter

The units the physics course uses, converted properly: length, mass, time, area, volume, energy, pressure,
force and speed, plus the SI prefixes and scientific notation the answers have to be written in.

Every conversion comes from `lib.js`, the same file the test suite runs, so the page and the tests cannot
drift apart.

## What it does

- **Convert between units of the same kind**: metres and centimetres, kilograms and tonnes, minutes and
  hours, square metres and square centimetres, litres and millilitres and cubic centimetres, joules and
  kilojoules and calories and kilowatt hours, pascals and atmospheres and millimetres of mercury, newtons
  and kilogram force, kilometres an hour and metres a second.
- **Refuses a conversion between different kinds**: a metre to a kilogram is an error message, not a
  number, which is the mistake worth catching before it reaches an exam answer.
- **Prefixes**: pico, nano, micro, milli, kilo, mega and giga both ways.
- **Scientific notation** written the way the course writes it, with the carry handled when the mantissa
  rounds up (999.9 to two figures is 1.0 x 10^3, not 10.0 x 10^2).
- **A table of every unit of a chosen kind** against its base unit, so the whole set is visible.
- Refusals: an unknown unit, an unknown prefix, text that is not a number and a digit count out of range
  all raise a clear message.

## Run the tests

```bash
npm test
```

Node 18, 20 and 22 are tested in CI (`.github/workflows/ci.yml`), which also checks that the page still
loads `lib.js`.

## Files

- `lib.js` - the unit table, the prefixes and every calculation, no DOM.
- `index.html` - the page, Arabic, right to left, calling `lib.js`.
- `test/units.test.mjs` - the suite.

## License

MIT, Amer Karim.