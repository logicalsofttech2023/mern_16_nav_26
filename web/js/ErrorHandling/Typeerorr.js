//Type Errors

function error1(){
    try {
        let a = 10;
      
        console.log("try block call =>",a.toUpperCase())
    } catch (error) {
         console.log("catch block call =>",error.name) 
    }
}

error1()
// solution

function error2(){
    try {
          let name = "jack"
        console.log("try block call =>",name.toUpperCase())
    } catch (error) {
         console.log("catch block call =>",error.name) 
    }
}

error2()