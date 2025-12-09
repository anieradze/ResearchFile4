// no error
let message = "Hello World!";
message = 123456;

let n = 123;
n = 12.345;

console.log(1/0);
console.log(Infinity);
console.log("not a number" / 2);

console.log(NaN + 1);
console.log(3 * NaN);
console.log("not a number" / 2 - 1);

console.log(9234567834567451 + 1);
console.log(9345678987654327 + 2);

const bigInt = 1234567890123456789012345678901234567890n;

let str = "Hello World!";
let str2 = 'Single quotes are okay too';
let phrase = `can embed another ${str}`;
console.log(phrase);

let name = "Ani";
console.log(`Hello ${name}`);
console.log(`the result is ${1+2}`);
console.log("the result is ${1+2}");

// Boolean
let nameFieldChecked = true;
let ageFieldChecked = false;

let isGreater = 4 > 1;
console.log(isGreater);

// undefined
let ageVar;
console.log(ageVar);

ageVar = 100;
ageVar = undefined;
console.log(ageVar); // undefined

// typeof operator
console.log(typeof undefined); // undefined
console.log(typeof 0); // number
console.log(typeof 8n); // BigInt
console.log(typeof true); // boolean
console.log(typeof "foo"); // string
console.log(typeof Symbol("id")); // symbol
console.log(typeof Math); // object
console.log(typeof null); // object
console.log(typeof alert); // function

// task
name = "Ilya";
console.log(`hello ${1}`); // hello1
console.log(`hello ${"name"}`); // hello name
console.log(`hello ${name}`); // hello Ilya

// Type Conversions
let value = true;
console.log(typeof value); // boolean
value = String(value); // now value is a string "true"
console.log(typeof value); // string

console.log("6"/"2"); // 3

str = "123";
console.log(typeof str); // string
let num = Number(str); // becomes a number 123
console.log(typeof num); // number

ageVar = Number("an arbitrary string instead of a number");
console.log(ageVar); // NaN

console.log(Number("   123   ")); // 123
console.log(Number("123z")); // NaN
console.log(Number(true)); // 1
console.log(Number(false)); // 0

// Boolean Conversion
console.log(Boolean(1)); // true
console.log(Boolean(0)); // false
console.log(Boolean("hello")); // true
console.log(Boolean("")); // false

console.log(Boolean("0")); // true
console.log(Boolean(" ")); // true

// Basic operators, maths
let x = 1;
x = -x;
console.log(x); // -1

x = 1;
let y = 3;
console.log(y - x); // 2

console.log(5 % 2); // 1
console.log(8 % 3); // 2
console.log(8 % 4); // 0

console.log(2 ** 2); // 4
console.log(2 ** 3); // 8
console.log(2 ** 4); // 16

console.log(4 ** (1/2)); // 2
console.log(8 ** (1/3)); // 2

let s = "my" + "string";
console.log(s); // mystring

console.log('1' + 2); // "12"
console.log(2 + '1'); // "21"
console.log(2 + 2 + '1'); // "41"
console.log('1' + 2 + 2); // "122"

console.log(6 - '2'); // 4
console.log('6' / '2'); // 3

x = 1;
console.log(+x); // 1

y = -2;
console.log(+y); // -2

console.log(+true); // 1
console.log(+""); // 0

let apples = "2";
let oranges = "3";

console.log(apples + oranges); // "23"
console.log(+apples + +oranges); // 5

x = 2 * 2 + 1;
console.log(x); // 5

let a = 1;
let b = 2;
let c = 3 - (a = b + 1);
console.log(a); // 3
console.log(c); // 0

a = b = c = 2 + 2;
console.log(a); // 4
console.log(b); // 4
console.log(c); // 4

c = 2 + 2;
b = c;
a = c;

let n = 2;
n = n + 5;
n = n * 2;

n = 2;
n += 5;
n *= 2;
console.log(n); // 14

n = 2;
n *= 3 + 5;
console.log(n); // 16

let counter = 2;
counter++;
console.log(counter); // 3

counter = 2;
counter--;
console.log(counter); // 1

console.log("" + 1 + 0); // "10"
console.log("" - 1 + 0); // -1
console.log(true + false); // 1
console.log(6 / "3"); // 2
console.log("2" * "3"); // 6
console.log(4 + 5 + "px"); // "9px"
console.log("$" + 4 + 5); // "$45"
console.log("4" - 2); // 2
console.log("4px" - 2); // NaN
console.log("  -9  " + 5); // "  -9  5"
console.log("  -9  " - 5); // -14
console.log(null + 1); // 1
console.log(undefined + 1); // NaN
console.log(" \t \n" - 2); // -2
