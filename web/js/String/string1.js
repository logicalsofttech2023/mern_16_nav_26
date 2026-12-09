let typ = '' || '' || ``;

let name = "ajay verma";

// 1) length 

// console.log("my name length : ", name.length)

// for(let x = 0; x<name.length;x++){
//     console.log("name =>",name[x])
// }

console.log(` my name : ${name}`)

// 2) charAt()

console.log(name.charAt(5))

// charCodeAt 0-65535
console.log(name.charCodeAt(5))
console.log(name.at(5))


// normal index 
console.log(name[0])

// concat method 

let a = "rahul";
let b = "rathore"

console.log(a.concat(" ", b))
console.log(a  , " "+ b)

// slice method ;

let aa = "hello string";
let s = aa.slice(3,7) // starting index  n-1 ;
let s1 = aa.slice(-4) // starting index  n-1 ;
console.log(s1)

// substring 

let a1 = "hello str";

let s2 = a1.substring(2,5)
let s3 = a1.substring(-5)

console.log(s3)


// substr 
let str = "Apple, Banana, Kiwi";
console.log(str.substr(1,5))
console.log(str.toUpperCase())

//trim()

let text = "hello jack     ";
let len = text.length;
console.log(len)
let len1 = text.trim().length;
console.log(text.trim(), len1)

// padStart();
let txt ="76"
let str1 =txt.padStart(4,"*");
console.log(str1)

let rep = "ashok  kumar ashok ashok ,,, ashok";

let re = rep.replaceAll("ashok","ravi");

console.log(re)

// split 

let user = "hello ram ";

console.log(user.split(" "))