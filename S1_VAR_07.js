const values = [
"42",
"3.14",
"",
"hello",
true,
false,
null,
undefined
];
values.forEach(value => {
const coerced = +value;
console.log(
value,
"=>",
coerced,
"| type:",
typeof coerced
);
});
