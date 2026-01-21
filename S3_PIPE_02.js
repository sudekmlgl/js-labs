function compose(...fns) {
  return function (value) {
    return fns.reduceRight((current, fn) => fn(current), value);
  };
}


const add2 = x => x + 2;
const double = x => x * 2;
const square = x => x * x;
const process = compose(add2, double, square);


console.log(process(3));
