// Reference Errors 

function ErrorShow(name){
    try {
        console.log("try block call=>",n)
    } catch (error) {
       console.log("catch block call+>",error.name) 
    }
}

ErrorShow("rahul")

// Reference Errors 
let user = "jack"

function errorexp1(){
    try {
        console.log("try block call=>",user)
    } catch (error) {
       console.log("catch block call+>",error.name) 
    }
}

errorexp1()