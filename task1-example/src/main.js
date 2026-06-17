import { cyclicDays, consumeForSeconds } from "task1-library";

console.log("=== Приклад 1: ручне використання генератора cyclicDays ===");

const manualIterator = cyclicDays();

for (let i = 1; i <= 8; i++) {
  const result = manualIterator.next();
  console.log(`${i}: ${result.value}`);
}

console.log("\n=== Приклад 2: використання consumeForSeconds ===");

const timedIterator = cyclicDays();

consumeForSeconds(
  timedIterator,
  3,
  (value, count) => {
    console.log(`${count}: ${value}`);
  },
  { intervalMs: 300 }
).then((count) => {
  console.log(`Готово. Отримано значень: ${count}`);
});