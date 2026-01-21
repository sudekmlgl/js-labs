const filterValidNumbers = arr =>
  arr.filter(x => !Number.isNaN(Number(x)));


const toNumbers = arr =>
  arr.map(x => Number(x));


const doubleAll = arr =>
  arr.map(x => x * 2);


const sumAll = arr =>
  arr.reduce((sum, x) => sum + x, 0);


const processNumbers = pipe(
  filterValidNumbers,
  toNumbers,
  doubleAll,
  sumAll
);
const input = ["1", "x", "2", " 3 ", null, "foo"];


console.log(processNumbers(input));
