function pipeSafe(...fns) {
  return function (value) {
    try {
      const result = fns.reduce(
        (current, fn) => fn(current),
        value
      );


      return { ok: true, value: result };
    } catch (error) {
      return { ok: false, error };
    }
  };
}
const toNumber = x => {
  const n = Number(x);
  if (Number.isNaN(n)) {
    throw new Error("Not a number");
  }
  return n;
};


const double = x => x * 2;


const inverse = x => {
  if (x === 0) {
    throw new Error("Division by zero");
  }
  return 1 / x;
};
const safeProcess = pipeSafe(
  toNumber,
  double,
  inverse
);
console.log(safeProcess("5"));
console.log(safeProcess("x"));
console.log(safeProcess("0"));
