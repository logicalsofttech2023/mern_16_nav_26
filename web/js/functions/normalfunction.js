// function resued of code 

function  bike (name,model,cc,username,buy,run){
let details = {
    name:name,
    model:model,
    cc:cc
}
let user = {
username:username,
buydate: Date(buy),
totalrun :run
}
console.log(`Bike name = ${details.name}
     and owner: ${user.username} 
    , register : ${user.buydate} ,
     totalrun: ${user.totalrun}`)

console.log(`model name = ${details.model} `)
console.log(`CC = ${details.cc} `)
}

bike("yamha",2026,200 ,"mohan",13/12/2026,"1000km")// arguments

bike("Tvs",2026,100,"ravi",14/12/2026,"100km")// arguments
bike("Hero",2026,100 ,"mukesh",13/12/2026,"20km")// arguments

//  
//   function exprestion 

let sum = function (msg){
console.log("msg :",msg)
}
sum("hello")

// arrow funtion =()=>{}

let data =  (d)=>{
    console.log("data",d)
}

data("hello arrow")