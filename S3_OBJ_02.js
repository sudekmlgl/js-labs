function mergeDefaults(defaults, overrides) {
  return {
    ...defaults,
    ...overrides
  };
}
const defaults = {
  host: "localhost",
  port: 80,
  secure: false
};


const overrides = {
  port: 443,
  secure: true
};


const result = mergeDefaults(defaults, overrides);


console.log(result);
console.log(defaults);
console.log(overrides);
