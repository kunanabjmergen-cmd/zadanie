let a = 5.7, b = 2.3;
console.log("№22", a + b);
console.log("№22", a - b);
console.log("№22", a * b);

let x = -15, y = 8;
console.log("№23", x + y);

let str125 = "125";
let num125 = +str125;
console.log("№24", num125);

console.log("№25", 157 % 12);

let seven = 7;
console.log("№26", seven ** 2);
console.log("№26", seven ** 3);

console.log("№27", 5 + 3 * 4 ** 2);

let firstName = "Айдын";
let lastName = "Садвокас";
let city = "Кокшетау";
console.log("№28", firstName, lastName, city);

console.log("№29", firstName + " " + lastName);

console.log("№30", "JavaScript".length);

let age = 16;
console.log("№31", `Меня зовут ${firstName} ${lastName}, мне ${age} лет`);

let visitCard = `Визитная карточка
Имя: ${firstName}
Фамилия: ${lastName}
Город: ${city}
Возраст: ${age}`;
console.log("№32", visitCard);

console.log("№33", "Строка 1\n\tСтрока 2\n\tСтрока 3");

let emptyVar;
console.log("№34", emptyVar);

let nullVar = null;
console.log("№35", nullVar);

let isStudent = true;
let isTeacher = false;
console.log("№36", isStudent, isTeacher);

console.log("№37", "Hello" * 5);

console.log("№38", 100 / 0);
console.log("№38", -100 / 0);

console.log("№39", firstName, lastName, age, city);

console.log("№40", typeof 42);
console.log("№40", typeof "строка");
console.log("№40", typeof true);
console.log("№40", typeof null);
console.log("№40", typeof undefined);

let myVar = 10;
console.log("№41", myVar);
console.log("№41", "Hello");
let arr = [1, 2, 3];
arr.push(4);
console.log("№41", arr);

const PI = 3.14159;
let radius = 5;
console.log("№42", PI * radius ** 2);

console.log("№43", "10" + 5);
console.log("№43", "10" - 5);

let n25 = Number("25");
let n40 = Number("40");
console.log("№44", n25 + n40);

console.log("№45", Number("abc"));

console.log("№46", parseFloat("15.75"));

console.log("№47", parseInt("250px"));

let yearStr = String(2026);
console.log("№48", yearStr);

console.log("№49", String(12) + String(34));

console.log("№50", Boolean(0));
console.log("№50", Boolean(1));
console.log("№50", Boolean(""));
console.log("№50", Boolean("Hello"));

console.log("№51", Boolean("0"));
console.log("№51", Boolean("false"));

let word = "Programming";
console.log("№52", word[0]);
console.log("№52", word[2]);
console.log("№52", word[4]);

let immutableStr = "Programming";
let newStr = "P" + immutableStr.slice(1);
console.log("№53", immutableStr);
console.log("№53", newStr);

let userName = "Александр";
console.log("№54", userName[userName.length - 1]);

let digitsStr = "12345";
let sumDigits = 0;
for (let i = 0; i < digitsStr.length; i++) sumDigits += Number(digitsStr[i]);
console.log("№55", sumDigits);

let digitStr = String(352);
let productDigits = 1;
for (let i = 0; i < digitStr.length; i++) productDigits *= Number(digitStr[i]);
console.log("№56", productDigits);

let changeVar = 20;
changeVar += 10;
changeVar -= 5;
console.log("№57", changeVar);

let shortVar = 100;
shortVar += 10; console.log("№58", shortVar);
shortVar -= 20; console.log("№58", shortVar);
shortVar *= 2;  console.log("№58", shortVar);
shortVar /= 4;  console.log("№58", shortVar);

let incVar = 5;
incVar++;
console.log("№59", incVar);
incVar--;
console.log("№59", incVar);

let a1 = 5;
console.log("№60", ++a1, a1);
let a2 = 5;
console.log("№60", a2++, a2);

let sumFloat = 0.1 + 0.2;
console.log("№61", sumFloat);
console.log("№61", sumFloat.toFixed(2));

let promptName = prompt("Введите имя:");
let promptAge = prompt("Введите возраст:");
console.log("№62", promptName, promptAge);

let num1 = prompt("Первое число:");
let num2 = prompt("Второе число:");
console.log("№63", num1 + num2);
console.log("№63", Number(num1) + Number(num2));

document.getElementById("output").innerHTML = `<p>${promptName}, ${promptAge}</p>`;

let x65 = 5;
x65 = x65 + 1;
console.log("№65", x65);
let y65 = 10;
console.log("№65", y65);
const z65 = 10;
console.log("№65", z65);
let s65 = Number("5");
console.log("№65", s65.toFixed(2));
if (x65 === 6) console.log("№65", "ok");

let calcA = Number(prompt("Первое число:"));
let calcB = Number(prompt("Второе число:"));
console.log("№66", calcA + calcB);
console.log("№66", calcA - calcB);
console.log("№66", calcA * calcB);
console.log("№66", calcA / calcB);

let rectA = Number(prompt("Длина:"));
let rectB = Number(prompt("Ширина:"));
console.log("№67", rectA * rectB);
console.log("№67", 2 * (rectA + rectB));
console.log("№67", Math.sqrt(rectA ** 2 + rectB ** 2).toFixed(2));

let hours = Number(prompt("Часы:"));
let rate = Number(prompt("Ставка:"));
let grossSalary = hours * rate;
let withholding = grossSalary * 0.10;
let bonus = grossSalary * 0.15;
let netSalary = grossSalary - withholding + bonus;
console.log("ПР1", grossSalary);
console.log("ПР1", withholding);
console.log("ПР1", bonus);
console.log("ПР1", netSalary);

let productName = prompt("Товар:");
let productPrice = Number(prompt("Цена:"));
let productQty = Number(prompt("Количество:"));
let purchaseCost = productPrice * productQty;
let discount = purchaseCost * 0.05;
let finalCost = purchaseCost - discount;
console.log("ПР2", productName);
console.log("ПР2", purchaseCost);
console.log("ПР2", discount);
console.log("ПР2", finalCost);

let fio = prompt("ФИО:");
let vAge = prompt("Возраст:");
let group = prompt("Группа:");
let specialty = prompt("Специальность:");
let vCity = prompt("Город:");
document.getElementById("output").innerHTML += `
<p>${fio}</p>
<p>${vAge}</p>
<p>${group}</p>
<p>${specialty}</p>
<p>${vCity}</p>`;
console.log("ПР3", fio, vAge, group, specialty, vCity);

let celsius = Number(prompt("°C:"));
console.log("ПР4", celsius * 1.8 + 32);
console.log("ПР4", celsius + 273.15);

let distance = Number(prompt("Расстояние:"));
let fuelPer100 = Number(prompt("Расход на 100 км:"));
let fuelPrice = Number(prompt("Цена литра:"));
let fuelNeeded = (distance / 100) * fuelPer100;
console.log("ПР5", fuelNeeded.toFixed(2));
console.log("ПР5", (fuelNeeded * fuelPrice).toFixed(2));