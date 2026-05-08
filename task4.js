let str = "10, 22, 35, 47, 50, 63, 75, 88";
let parts = str.split(", ");
let max = Number(parts[0]);
for (let i = 1; i < parts.length; i++) {
    let current = Number(parts[i]);
    if (current > max) {
        max = current;
    }
}
console.log(max);