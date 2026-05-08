let str = "1 22 333 4444 22 5555 1";
let parts = str.split(" ");
let result = [];
for (let i = 0; i < parts.length; i++) {
    if (parts[i].length <= 3) {
        result.push(parts[i]);
    }
}
let output = result.join(" ");
console.log(output);