// Conditional  Statements

//1) if else 
    let age = 20;
if(age  > 18){
    console.log("you can vote")
}else{
    console.log("you can't vote")
}  
// time
let time = 15;

if(time<10){
    console.log("good morning")
}
else if(time > 10 && time < 15){
    console.log("good afternoon")
}
else if(time => 15 && time < 20){
    console.log("good evening")
}
else{
    console.log("good night")
}
//2) switch case 

let day = "monday";

switch(day){
    case "monday":
        console.log("monday")
        break;
    case "tuesday":
        console.log("tuesday")
        break;
    case "wednesday":
        console.log("wednesday")
        break;
    case "thursday":
        console.log("thursday")
        break;
    case "friday":
        console.log("friday")
        break;
    case "saturday":
        console.log("saturday")
        break;
    case "sunday":
        console.log("sunday")
        
        default: console.log("invalid day");
}

const orderStatus = "pending";
let statusMessage = "";

switch (orderStatus) {
  case "pending":
    statusMessage = "Your order is awaiting payment confirmation.";
    break;
  case "processing":
    statusMessage = "We are packing your items.";
    break;
  case "shipped":
    statusMessage = "Your package is on the way!";
    break;
  case "delivered":
    statusMessage = "Package delivered. Enjoy your purchase!";
    break;
  default:
    statusMessage = "Contact support for order details.";
}

console.log(statusMessage); 
// Output: Your package is on the way!

//3) ternary operator

let a = 10;
let b = 20;
let c = a > b ? "a is greater" : "b is greater";
console.log(c);