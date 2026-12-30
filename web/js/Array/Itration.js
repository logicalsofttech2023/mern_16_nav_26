// 
const users = [
  { id: 1, name: "Aarav Sharma", role: "Student" },
  { id: 2, name: "Priya Nair", role: "Developer" },
  { id: 3, name: "Rohan Verma", role: "Designer" }
];


// itration methods :
//1) for of 
for(let x of users){
  console.log(
    `
    Id = ${x.id} ,
    name = ${x.name},
    role = ${x.role}
    `
  )
}

// forEach()
users.forEach((value)=>{
  console.log(
    `
    user id : ${value.id}
    user name : ${value.name}
    user role : ${value.role}
    `
  )
})


users.map((value)=>{
  console.log(
    `
    user id : ${value.id *2}
    user name : ${value.name}
    user role : ${value.role}
    `
  )
})

// filter
 let user = users.filter((value)=>{
return  value.role === "Developer"
})

console.log(user)


//reduce 
const items = [
  { id: 1, name: "Book", price: 250 },
  { id: 2, name: "Pen", price: 50 },
  { id: 3, name: "Notebook", price: 100 }
];

const totalPrice = items.reduce((total, item) => total + item.price, 0);

console.log(totalPrice); // 400