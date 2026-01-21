function pipe(...fns) {
  return function (value) {
    return fns.reduce((current, fn) => fn(current), value);
  };
}


const add2 = x => x + 2;
const double = x => x * 2;
const square = x => x * x;
