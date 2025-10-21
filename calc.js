const prompt = require('prompt-sync')();

function add(a, b) {
  return a + b;
}

function sub(a, b) {
  return a - b;
}

function mul(a, b) {
  return a * b;
}

function div(a, b) {
  if (b == 0) {
    console.error("Error: denominator can't be null");
    process.exit(1);
  }
  return a / b;
}

function power(a, b) {
  return Math.pow(a, b);
}

var option = prompt(
  "Benvenuto! scegli l'operazione desiderata (Inserisci la prima lettera per selezionare):\n\nAddizione\nSottrazione\nMoltiplicazione\nDivisione\nPotenza\n"
);

console.log('Selected: ', option);

var first = prompt('Insert the first value: ');
var second = prompt('Insert the second value: ');

var a = parseFloat(first);
var b = parseFloat(second);

if (isNaN(a) || isNaN(b)) {
  console.error('Error: not a number');
  process.exit(1);
}

let result;

switch (option.toUpperCase()) {
  case 'A':
    result = add(a, b);
    break;

  case 'S':
    result = sub(a, b);
    break;

  case 'M':
    result = mul(a, b);
    break;

  case 'D':
    result = div(a, b);
    break;

  case 'P':
    result = power(a, b);
    break;
}

console.log(`result: ${result}`);
console.log('Thanks for using this calculator!');

module.exports = { add };
