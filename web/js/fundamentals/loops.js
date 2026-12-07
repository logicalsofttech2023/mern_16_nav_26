
let i = 10;

for(let x =1;x<10;x++){
  console.log("value or x :",x)
}

for(let x =10;x>0;x--){
  console.log("value of x :",x)
}


let name = "ravi verma";
console.log(name.length)
console.log("==================>")

for(let x =0;x<name.length;x++){
  console.log("name keys :",name[x])
}

let fruits = ["apple","orange","mango","papaya"]

console.log(fruits.length);

for(let x =0 ;x<fruits.length;x++){
  console.log("my fruits :",fruits[x])
}

let person = {
  name:"rahul",
  age:23,
  mobile:8798786576,
  college:"rgpv"
}

let value = Object.entries(person);//[ 'rahul', 23, 8798786576, 'rgpv' ]

console.log("value ==>",value)

for(let x =0;x<value.length;x++){
  
  console.log(`${value[x]}`)
}
// for in 

for(let x in person){
  console.log(`${x} = ${person[x]}`)
}

