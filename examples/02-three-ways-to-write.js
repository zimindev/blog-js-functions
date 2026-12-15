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
