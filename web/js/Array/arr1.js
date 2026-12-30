// [1,3,4,5,6]

let fruits = ["apple","orange","papaya","banana","kiwi"] // length = 5;
// [ 0 = apple , 1= orange , 2 = papaya , 3 = banana , 4 = kiwi]

// fruits[0] ===> apple
// fruits[1] ====> mango

for (let f of fruits){
    console.log("fruits name :",f)
    if(f==="orange"){
        console.log("orange findout",f)
    }
}

// fruits[0] ="mango"
// console.log(fruits)

// 1) length 
console.log("length method :",fruits.length)

//2)push() add in last index
fruits.push("mango")
console.log("fruits",fruits)

// 3) pop ()

fruits.pop()
console.log("fruits",fruits)

// unshift()  add first index
fruits.unshift("mango")
console.log("fruits:",fruits)

// shift()  remove first index
fruits.shift("mango")
console.log("fruits:",fruits)

// includes 

console.log("includes method :",fruits.includes("orange"))

// indexOf()

console.log("indexOf:",fruits.indexOf("kiwi"))

//  concat method 

let a =[1,2,3];
let b = [4,5,6]

let c = a.concat(b)
console.log("concat :",c)

// slice ();

console.log("slice : ",fruits.slice(1,3))

// splice 
const fruits1 = ["Banana", "Orange", "Apple", "Mango"];

 fruits1.splice(2,1, "Lemon", "Kiwi")
console.log(fruits1)