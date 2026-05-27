const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Обёртка над rl.question для удобного использования с async/await
function question(prompt) {
  return new Promise((resolve) => rl.question(prompt, resolve));
}

// Определяет, является ли год високосным
function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

// Определяет день недели по заданной дате
function getDayOfWeek(day, month, year) {
  const days = [
    "воскресенье",
    "понедельник",
    "вторник",
    "среда",
    "четверг",
    "пятница",
    "суббота",
  ];
  const date = new Date(year, month - 1, day);
  return days[date.getDay()];
}

// Вычисляет текущий возраст пользователя
function getAge(day, month, year) {
  const today = new Date();
  let age = today.getFullYear() - year;
  const currentMonth = today.getMonth() + 1;
  const currentDay = today.getDate();
  // Если день рождения в этом году ещё не наступил — вычитаем 1
  if (currentMonth < month || (currentMonth === month && currentDay < day)) {
    age--;
  }
  return age;
}

// Выводит дату в формате электронного табло (цифры из звёздочек)
function printDateAsDisplay(day, month, year) {
  // Шаблоны цифр: каждая цифра — это массив из 5 строк по 3 символа
  const digits = {
    0: ["***", "* *", "* *", "* *", "***"],
    1: ["  *", "  *", "  *", "  *", "  *"],
    2: ["***", "  *", "***", "*  ", "***"],
    3: ["***", "  *", "***", "  *", "***"],
    4: ["* *", "* *", "***", "  *", "  *"],
    5: ["***", "*  ", "***", "  *", "***"],
    6: ["***", "*  ", "***", "* *", "***"],
    7: ["***", "  *", "  *", "  *", "  *"],
    8: ["***", "* *", "***", "* *", "***"],
    9: ["***", "* *", "***", "  *", "***"],
  };

  // Форматируем дату: дд мм гггг с ведущими нулями
  const dateStr =
    String(day).padStart(2, "0") +
    " " +
    String(month).padStart(2, "0") +
    " " +
    String(year).padStart(4, "0");

  // Печатаем построчно: сверху вниз по 5 строк
  for (let row = 0; row < 5; row++) {
    let line = "";
    for (const char of dateStr) {
      if (char === " ") {
        line += "   "; // пробел между группами цифр
      } else {
        line += digits[char][row];
      }
      line += " "; // отступ между символами
    }
    console.log(line);
  }
}

// Основная программа
async function main() {
  console.log("Введите дату вашего рождения:");
  const day = parseInt(await question("День: "), 10);
  const month = parseInt(await question("Месяц: "), 10);
  const year = parseInt(await question("Год: "), 10);

  console.log("\nДень недели: " + getDayOfWeek(day, month, year));
  console.log("Високосный год: " + (isLeapYear(year) ? "да" : "нет"));
  console.log("Полных лет: " + getAge(day, month, year));
  console.log("\nВаша дата рождения:");
  printDateAsDisplay(day, month, year);

  rl.close();
}

main();
