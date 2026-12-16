//  order not  manage  , any data store , fixed length , key and value

let college = {
  name: "RGPV Bhopal",
  department: ["ME", "CSE", "EC", "IT", "PH"],
  ME: {
    student: 100,
    HOD: "ravi kumar",
    Lab: "Me lab 01",
  },
  address: "Gadhi nagar bhopal rgpv",
  contact: ["98876767667", "78987687779", "748374874578"],
};

console.log("college :",college.ME.HOD);


for (let x in college){
    console.log("college data :",college[x])
}

let value = Object.values(college) // array [value]

console.log("value : ",value)

let keys = Object.keys(college) // array [keys]
console.log("keys :",keys)


