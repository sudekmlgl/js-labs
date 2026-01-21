function pick(obj, keys) {
  const result = {};


  for (let i = 0; i < keys.length; i++) {
    const key = keys[i];


    if (key in obj) {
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


console.log(pick(data, ["a", "c"]));
console.log(pick(data, ["b", "x"]));
console.log(pick(data, []));
