function omit(obj, keys) {
  const result = {};


  for (const key in obj) {
    if (!keys.includes(key)) {
      result[key] = obj[key];
    }
  }


  return result;
}


const data = {
  a: 1,
  b: 2,
  c: 3
};


console.log(omit(data, ["b"]));
console.log(omit(data, ["a", "c"]));
console.log(omit(data, []));
