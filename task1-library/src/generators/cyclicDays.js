export function* cyclicDays() {
  const days = [
    "Понеділок",
    "Вівторок",
    "Середа",
    "Четвер",
    "П'ятниця",
    "Субота",
    "Неділя",
  ];

  let i = 0;

  while (true) {
    yield days[i % days.length];
    i++;
  }
}