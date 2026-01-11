let a1 = Number(prompt("Опыт"));
let d = 100;
let n = Number(prompt("Сколько уровней осталось"));

if (isNaN(a1) || isNaN(d) || isNaN(n)) {
  alert("Введите корректные числа!");
} else {
  let sum = 0;
  let current = a1;

  for (let i = 0; i < n; i++) {
    sum += current;
    current += d;
  }

  alert("Вам осталось: " + (sum / 6000) + ' дней, без учета х2, ускорений и exp с продажи');
}