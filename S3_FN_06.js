function mapValues(obj, fn) {
  const result = {};


  for (const key in obj) {
    result[key] = fn(obj[key]);
  }


  return result;
}


const data = {
  a: 1,
  b: 2,
  c: 3
};


const doubled = mapValues(data, x => x * 2);
const asString = mapValues(data, x => String(x));


console.log(doubled);
console.log(asString);
console.log(data);
