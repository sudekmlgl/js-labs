const user = {
name: "Ali",
tags: []
};
user.tags.push("js");
user.tags.push("node");
console.log("User after push:", user);
try {
user = {};
} catch (error) {
console.log("Error on reassign:", error.message);
}
