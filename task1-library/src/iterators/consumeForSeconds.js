export function consumeForSeconds(iterator, seconds, onValue, { intervalMs = 300 } = {}) {
  return new Promise((resolve) => {
    const endTime = Date.now() + seconds * 1000;
    let count = 0;

    const timer = setInterval(() => {
      if (Date.now() >= endTime) {
        clearInterval(timer);
        resolve(count);
        return;
      }

      const { value, done } = iterator.next();

      if (done) {
        clearInterval(timer);
        resolve(count);
        return;
      }

      count++;
      onValue(value, count);
    }, intervalMs);
  });
}