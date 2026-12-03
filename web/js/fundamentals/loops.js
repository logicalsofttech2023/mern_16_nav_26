// for of  (array , string)
let name = "ravi verma";
for(let i of name){
    console.log(i)
}

let arr = ["ravi","rahul","shubham", "satish"];

for(let i of arr){
    console.log(i)
}

// for in  (objects)
let person = {
    name :"ravi",
    age : 23,
    gender : "male"
}
for(let i in person){
    console.log(i, "=",person[i])
}