// Задача 1

let text = "А где Андрей? А то арка открылась.";
let words = text.split(" ");
let result = [];
for (let i = 0; i < words.length; i++) {
    let word = words[i];
    let firstLetter = word[0].toLowerCase();
    if (firstLetter === "а") {
        result.push(word);
    }
}
console.log(result);

// Задача 2

let numbers = [10, 21, 35, 44, 50, 63, 75, 82];
let result = [];
for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 5 === 0) {
        result.push(numbers[i]);
    }
}
console.log(result);

// Задача 3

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

// Задача 4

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

// Задача 5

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

// Задача 6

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

// Задача 7

function getDayName() {
    let days = ["воскресенье", "понедельник", "вторник", "среда", "четверг", "пятница", "суббота"];
    let date = new Date();
    return days[date.getDay()];
}
console.log(getDayName());

// Задача 8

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