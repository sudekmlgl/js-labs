const makeAdder = (x) => {
return (y) => {
return x + y;
};
};
const add10 = makeAdder(10);
const add3 = makeAdder(3);
console.log(add10(5)); // 15
console.log(add3(7)); // 10
