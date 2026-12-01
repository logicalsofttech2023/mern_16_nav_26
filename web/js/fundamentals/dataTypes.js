// js data types 
// there are two data types 
// 1. Primitive Data Types
// number 
var a = 10 ; 
var b = 50 ;
let result = a+b ;
console.log("result:",result)
console.log(typeof a)

// string ('') || ("") || (``) 
let c = "10";

let d = 29 ;
let name = "hello ravi "
let additon = d + name; // 29hello ravi
let add = c+d; // 1029
let sub =c-d ; //-19

let sub1 = d-name ;// 29 - hello ravi //29

console.log("string add:",add)
console.log("additon:",additon)
console.log("sub:",sub)
console.log("sub1 :",sub1)
console.log("name :",name)

//  BIgint 

let num1 =111111111111111109n;

console.log("num1 :",num1 )

let num2 = 100n ;
let num3 = 100;

console.log( num2 + BigInt(num3))

if(num2=== num3){
    console.log("equal")
}
if(num2==num3){
    console.log("equal")
}

// Boolean

// Direct assignment
const isLoggedIn = true;
const hasAccess = false;

// Converting values to Boolean
console.log(Boolean(1));        // true
console.log(Boolean("hello"));  // true
console.log(Boolean(0));        // false

// Null and Undefined

// 1. Declared variable with no value
let score;
console.log(score); // undefined

// 2. Missing object property
const user = { name: "Alex" };
console.log(user.age); // undefined

// 3. Function with no return statement
function greet() {}
console.log(greet()); // undefined

// 4. Missing function argument
function sayHi(name) {
  console.log(name); // undefined
}
sayHi();


// null 
// Explicitly setting "no user logged in"
let currentUser = { name: "Alex" };
currentUser = null; // Intentionally cleared

// DOM queries return null when an element isn't found
// const missingElement = document.querySelector("#does-not-exist"); // null


let x = null;

console.log(x)
 

let y ;
console.log(y)

// Symbol 
// 1. Unique Identifier
let id = Symbol("5"); // Symbol('5')


let id1 = Symbol("5");

console.log(id === id1) // false

// 2. Unique Identifier using for

let id2 = Symbol.for("5");
let id3 = Symbol.for("5");
console.log(id2 === id3) // true


// 2. Npn-Primitive Data Types

let obj1  = {}
let obj2  = {}
console.log(obj1 === obj2);

let arr = [];
let arr1 = [];
console.log(arr=== arr1)

// Reference Data Types

// 1. Objects
let person = {
    name : "ravi",
    age : 23,
    mobile : 7980908080,
    gender : ["m","f","o"],
    address : {
        city : "indore",
        state : "mp"
    }
}
console.log(person.name)
// 2. Arrays
let array = ["ravi",23,7980908080,"m","f","o"]
console.log(array[0])
// 3. Functions