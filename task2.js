let numbers = [10, 21, 35, 44, 50, 63, 75, 82];
let result = [];
for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 5 === 0) {
        result.push(numbers[i]);
    }
}
console.log(result);