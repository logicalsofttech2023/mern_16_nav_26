// js variable 
// there are 3 types of js varaible (keyword) (data store)
// 1) var  2) let  3) const

// var  || globle scope
//1) hoisting 
//2) assign and re-declare and update also

console.log(a)// hoisting
var a =  10 ; // a = 10; assign a (name variable)

a = 88; // update the variable
console.log(a)

var name =  "ravi verma";
console.log(name)
var present = true || false;
var arr = ["ravi",99708098098,"b.tech"]
var details = {
    name :"ravi",
    college : "iit indore",
    age :23,
    mobile:7980908080,
    gender:["m","f","o"]
}

var a = 60; // re-declare


// a = 10 , name = "ravi verma" ,present = true || false , arr =["ravi",9970808888]

console.log(a)
console.log(name)

// let keyword (variable) (block scope)
// never used as a hoisting
// can't re-initalize and we can update
// console.log(b)

let b = 77 ;
b = 100;

b=99;

let c = 999;

console.log(b)

// const keyword  constant value (unique) || block scope
// we can not use as a hoisting 
// never re-declare and update 
const  d =88;
//  d =99999;
 const e = 6666;
console.log("const value  d:",d)

// auto declare 

f = 100;
console.log("f value ",f)

