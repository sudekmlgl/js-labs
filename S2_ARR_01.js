function cleanNumbers(arr) {
return arr
.map(item => item.trim()) // Delete the blanks
.map(item => Number(item)) // convert to number
.filter(item => !Number.isNaN(item)); // remove NaN
}
const input = [" 1 ", "x", "2", " 3.5 ", "NaN", ""];
console.log(cleanNumbers(input));
