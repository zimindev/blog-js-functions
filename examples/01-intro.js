function createCounter(step = 1) {
  let value = 0;               // nobody outside can see it
  return () => (value += step);
}

const byOne = createCounter();
const byTen = createCounter(10);

console.log(byOne(), byOne(), byOne());
console.log(byTen(), byTen());

const sum = (...numbers) => numbers.reduce((a, b) => a + b, 0);
console.log('sum:', sum(1, 2, 3, 4));
