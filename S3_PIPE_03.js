function pipe(...fns) {
  return value => fns.reduce((current, fn) => fn(current), value);
}
const normalizeString = pipe(
  trim,
  toLower,
  normalizeSpaces
);


console.log(normalizeString("   HeLLo    WoRLd   "));
console.log(normalizeString("  THIS   is    JS   "));
