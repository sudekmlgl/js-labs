function normalizeName(input) {
if (!input) {
return "Anonymous";
}
return input.trim();
}
console.log(normalizeName("")); // "Anonymous"
console.log(normalizeName(" ")); // "" (empty string)
console.log(normalizeName(null)); // "Anonymous"
console.log(normalizeName(" Ola ")); // "Ola"
