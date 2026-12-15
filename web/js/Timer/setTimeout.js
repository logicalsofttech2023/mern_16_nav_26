
// function alarm(){
// console.log("alarm call")
// }
// setTimeout(alarm,500);
// setTimeout(alarm,1000)
// setTimeout(alarm,1500)

function login(name){
    if(name==="ravi"){
    console.log("login successfull")
    }else{
        console.log("login failed")
    }
}
setTimeout(() => login("ravi"), 2000);
