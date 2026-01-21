{
type: ...,
isArray: ...,
isNull: ...,
isNaN: ...
}
function inspect(value) {
return {
type: typeof value,
isArray: Array.isArray(value),
isNull: value === null,
isNaN: Number.isNaN(value)
};
}
const testValues = [
42,
"hello",
true,
null,
undefined,
NaN,
[1, 2, 3],
{ a: 1 }
];
testValues.forEach(value => {
console.log(value, "=>", inspect(value));
});
