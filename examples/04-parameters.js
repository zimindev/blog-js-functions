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
