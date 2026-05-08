function getDayName() {
    let days = ["воскресенье", "понедельник", "вторник", "среда", "четверг", "пятница", "суббота"];
    let date = new Date();
    return days[date.getDay()];
}
console.log(getDayName());