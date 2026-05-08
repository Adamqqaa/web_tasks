let num = 12345;
let str = String(num);
let allGreater = true;
for (let i = 0; i < str.length; i++) {
    let digit = str[i];
    if (digit === "0") {
        allGreater = false;
        break;
    }
}
console.log(allGreater);