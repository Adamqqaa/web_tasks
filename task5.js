let str = "kebab-case";
let result = "";
for (let i = 0; i < str.length; i++) {
    if (str[i] === "-") {
        result = result + "_";
    } else {
        result = result + str[i];
    }
}
console.log(result);