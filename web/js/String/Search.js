let str = "hello cat dog cat dog Cat Dog find ";

//search string methods

//1) indexOf

console.log(str.indexOf("cat",7))

//2) lastIndexOf()

console.log(str.lastIndexOf("find"))

// search ()

console.log(str.search(/dog/ig))

// match

console.log("match method :",str.match(/cat/ig))

// matchAll

let mall = str.matchAll("dog")

console.log("mall:",mall);


console.log("matchAll method : ",Array.from(mall))

// includes

console.log("includes method :",str.includes("Dog"))

// startsWith
console.log("startsWith method :",str.startsWith("hello"))
console.log("startsWith method :",str.startsWith("cat",6))