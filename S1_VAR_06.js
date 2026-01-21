function classifyNumberLike(value) {
if (Number.isNaN(value)) {
return "nan";
}
if (typeof value === "number") {
return "number";
}
return "not-a-number";
}
console.log(classifyNumberLike(NaN)); // "nan"
console.log(classifyNumberLike(0)); // "number"
console.log(classifyNumberLike(42)); // "number"
console.log(classifyNumberLike("abc")); // "not-a-number"
console.log(classifyNumberLike(undefined)); // "not-a-number"