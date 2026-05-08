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