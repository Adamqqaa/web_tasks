let str = "12345";
let onlyDigits = true;
for (let i = 0; i < str.length; i++) {
    let char = str[i];
    if (char < "0" || char > "9") {
        onlyDigits = false;
        break;
    }
}
console.log(onlyDigits);