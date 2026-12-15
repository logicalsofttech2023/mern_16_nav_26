
function sum (a,b){
let total = a+b; // 15
return total
}

console.log(sum(10,5))
console.log(sum(100,59))
console.log(sum(190,5))

function person(name){
let user = name;
console.log(user)
}
person("sumit verma")
person("rohit verma")
person("raju ")

function info(){
    let myInfo = "raj verma"
    console.log(myInfo)
}
info()

// credit amount 
let price = 500000;

let user = {
    name:"ravi kumar",
    acc:1305001500137322,
    ifsccode:"BRBO500",
    mobile:89792348588
}

function credit (amount,user){
    let myAmmount = amount; // 50,000
    let info = user;
    console.log(`my amount = ${myAmmount} 
         my Information => 
        name =${info.name} ,
        account =  ${info.acc} ,
         IFSCCODE =  ${info.ifsccode}
        `)
  
}
credit(price,user)


// 