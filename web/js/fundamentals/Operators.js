// // Additon operator
// let a = 10;
// let b = 20;
// let c = a + b;
// console.log(c);

// // Subtraction operator
// let a = 10;
// let b = 20;
// let c = a - b;
// console.log(c);

// // Multiplication operator
// let a = 10;
// let b = 20;
// let c = a * b;
// console.log(c);

// // Division operator
// let a = 10;
// let b = 20;
// let c = a / b;
// console.log(c);

// Modulo operator
let a = 13;
let b = 5;
let c = a % b;
console.log(c);

// Exponentiation operator
let a1 = 5;
let b1 = 2;
let c1 = a ** b;
console.log(c);

// increment operator
let a2 = 10; //11 ,12 ,12 ,13 ,14
let b2 = 20;
let c2 =++a2;
console.log(c2);
let c3 =++a2;


console.log(c3);
let d4 = a2++; 
console.log(d4)
let d5 = a2++;
console.log(d5)
console.log(a2)

// += , -= , *= , /=
let a3 = 10;
let b3 = 20;
a3 += b3; // a3 = a3 + b3
console.log(a3)

let a4 = 10;
let b4 = 20;
a4 -= b4; // a4 = a4 - b4
console.log(a4)

let a5 = 10;
let b5 = 20;
a5 *= b5; // a5 = a5 * b5
console.log(a5)

let a6 = 10;
let b6 = 20;
a6 /= b6; // a6 = a6 / b6
console.log(a6)

//  comparison operator
let a7 = 10;
let b7 = 20;
console.log(a7 == b7); // false
console.log(a7 != b7); // true
console.log(a7 === b7); // false
console.log(a7 !== b7); // true

// logical operator
let a8 = 10;
let b8 = 20;
console.log(a8 > b8); // false
console.log(a8 < b8); // true
console.log(a8 >= b8); // false
console.log(a8 <= b8); // true

// And operator  || or operator
let a9 = true;
let b9 = false;
console.log(a9 && b9); // false // true && true => true , true && false => false
console.log(a9 || b9); // true // true || true => true , true || false => true

// ternary operator
let a10 = 10;
let b10 = 20;

let c10 = a10 > b10 ? "a10 is greater" : "b10 is greater";
console.log(c10);