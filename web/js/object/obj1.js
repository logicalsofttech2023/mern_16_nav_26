// object refers data into key : value pair

let person = {
    name : "ravi",
    age :23,
    gander:["m","f","o"],
    fullInfo:function(){
        console.log("name:",this.name )
    }
}

console.log(person.name)
person.name="rahul"
person["mobile"] = 8898998999
person.fullInfo()
console.log(person.mobile)

// In 
for (let x in person){
    console.log(x)
}

// Object.values()
let value = Object.values(person)

console.log("value :",value)

//Object.keys()
let keys = Object.keys(person)

console.log(keys)

// Object.entries()

let entries = Object.entries(person)

console.log(entries)

// JSON.stringify(person)
let stringify =JSON.stringify(person)
console.log(stringify) // JSON 

// Json formate 
let data =  `{
  "userId": 101,
  "username": "dev_alex",
  "isActive": true,
  "middleName": null,
  "skills": ["JavaScript", "HTML", "CSS"],
  "profile": {
    "role": "Frontend Developer",
    "experienceYears": 3
  }
}`

// convert to object 
let objdata = JSON.parse(data);

console.log("objdata :",objdata)
