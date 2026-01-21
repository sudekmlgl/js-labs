function safeAdd(a, b) {
const maxSafe = Number.MAX_SAFE_INTEGER;
// İkisi de integer mı?
const bothIntegers = Number.isInteger(a) && Number.isInteger(b);
// Büyük sayı riski var mı?
const risky =
Math.abs(a) > maxSafe || Math.abs(b) > maxSafe;
if (bothIntegers && risky) {
const result = BigInt(a) + BigInt(b);
console.log("Returned type: BigInt");
return result;
}
const result = a + b;
console.log("Returned type: Number");
return result;
}
console.log(safeAdd(10, 20));
console.log(safeAdd(9007199254740991, 1));
console.log(safeAdd(1, 2));
console.log(safeAdd(-9007199254740995, 5));
