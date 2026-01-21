function invert(obj) {
  const result = {};


  for (const key in obj) {
    const value = obj[key];


    if (result[value] === undefined) {
      result[value] = key;
    } else if (Array.isArray(result[value])) {
      result[value].push(key);
    } else {
      result[value] = [result[value], key];
    }
  }
  return result;
}
console.log(invert({ a: 1, b: 2 }));
console.log(invert({ a: 1, b: 1, c: 2 }));
console.log(invert({ x: "yes", y: "no", z: "yes" }));
