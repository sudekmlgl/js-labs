function get(obj, path, fallback) {
const keys = path.split(".");
let current = obj;
for (let i = 0; i < keys.length; i++) {
const key = keys[i];
if (current == null || !(key in current)) {
 return fallback;
}

current = current[key];
}
return current;
}
const data = {
a: {
b: {
c: 42
}
}
};
console.log(get(data, "a.b.c", null)); // 42
console.log(get(data, "a.b.x", "missing")); // "missing"
console.log(get(data, "a.b.c.d", "nope")); // "nope"
console.log(get(data, "a", "fallback")); // { b: { c: 42 } }
