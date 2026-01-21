function countOccurrences(values) {
const counts = {};
for (let i = 0; i < values.length; i++) {
const value = values[i];
if (counts[value] === undefined) {
 counts[value] = 1;
} else {
 counts[value]++;
}
}
return counts;
}
console.log(countOccurrences(["a", "b", "a", "c", "b", "a"]));
console.log(countOccurrences([1, 2, 1, 1, 3]));
console.log(countOccurrences([]));
