# JavaScript Functions: Arrows, Parameters and Closures 🧩

![JavaScript Functions: Arrows, Parameters and Closures](cover.png)

> Function declarations and arrows, default and rest parameters, callbacks, closures and this, explained with short examples.

📖 Read on the blog: [blog.zimin.dev/javascript-functions-arrow-closures-parameters](https://blog.zimin.dev/javascript-functions-arrow-closures-parameters/)

▶️ Live demo: [zimindev.github.io/blog-js-functions](https://zimindev.github.io/blog-js-functions/)

Hi, friends! A function is a recipe: you write it down once and cook as many times as you like. Run the examples in the demo and change the ingredients.

```javascript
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
```

## Three ways to write

```javascript
// a declaration: can be called even above this line
function area(width, height) {
  return width * height;
}

// an expression
const area2 = function (width, height) {
  return width * height;
};

// an arrow
const area3 = (width, height) => width * height;
```

An arrow without curly brackets returns the result itself. If you return an object, wrap it in parentheses:

```javascript
const makeUser = (name) => ({ name, active: true });
```

## Parameters

```javascript
// a default value
function greet(name = 'friend') {
  return 'Hi, ' + name + '!';
}

// any number of arguments
function longest(...words) {
  return words.toSorted((a, b) => b.length - a.length)[0];
}

// an object: the order does not matter and everything is clear
function createButton({ text, color = 'blue', disabled = false }) {
  return `${text}: ${color}, ${disabled}`;
}

createButton({ text: 'Buy', disabled: true });
```

When there are more than three parameters, the last form is much more convenient than `createButton('Buy', null, true)`.

## return ends the function

```javascript
function check(age) {
  if (age < 18) return false;
  return true;
}
```

Without `return` a function gives back `undefined`. And do not move the value to a new line after `return`: JavaScript will put a semicolon there itself.

## A callback: a function as a value

```javascript
const prices = [12, 8, 15];
const doubled = prices.map((price) => price * 2);

button.addEventListener('click', save);    // right: we pass the function
button.addEventListener('click', save());  // wrong: we call it at once
```

## A closure

A function remembers the variables of the place where it was created. In the demo each counter has its own `value`, and you cannot spoil it from outside. This is how private data is made without classes.

```javascript
const withTax = (rate) => (price) => price * (1 + rate);

const withVat = withTax(0.2);
withVat(100); // 120
```

## this and arrows

An ordinary function gets `this` from the one who called it. An arrow has no `this` of its own and takes it from the outside.

```javascript
const timer = {
  seconds: 0,
  start() {
    setInterval(() => {
      this.seconds++; // the arrow took this from start()
    }, 1000);
  },
};
```

Hence the rule: methods of an object are ordinary functions, and callbacks inside them are arrows.

## A good function

- Does one thing, and its name is a verb: `loadUsers`, `formatPrice`.
- Receives data through parameters and does not take it from everywhere.
- Fits on the screen.

Read more: [Functions on MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions).

## Code examples

The demo is in `index.html`, `style.css` and `script.js`. All snippets from the article as separate files:

- [01-intro.js](examples/01-intro.js)
- [02-three-ways-to-write.js](examples/02-three-ways-to-write.js)
- [03-three-ways-to-write.js](examples/03-three-ways-to-write.js)
- [04-parameters.js](examples/04-parameters.js)
- [05-return-ends-the-function.js](examples/05-return-ends-the-function.js)
- [06-a-callback-a-function-as-a-value.js](examples/06-a-callback-a-function-as-a-value.js)
- [07-a-closure.js](examples/07-a-closure.js)
- [08-this-and-arrows.js](examples/08-this-and-arrows.js)

---

Author: [Sasha Zimin](https://zimin.dev) · Blog: [blog.zimin.dev](https://blog.zimin.dev)
