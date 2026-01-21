function unique(values) {
const result = [];
values.forEach(item => {
if (!result.includes(item)) {
result.push(item);
}
});
return result;
}
console.log(unique([1, 2, 2, 3, 1, 4]));
console.log(unique(["a", "b", "a", "c", "b"]));
console.log(unique([true, true, false, true]));
