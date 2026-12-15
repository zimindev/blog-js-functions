const prices = [12, 8, 15];
const doubled = prices.map((price) => price * 2);

button.addEventListener('click', save);    // right: we pass the function
button.addEventListener('click', save());  // wrong: we call it at once
