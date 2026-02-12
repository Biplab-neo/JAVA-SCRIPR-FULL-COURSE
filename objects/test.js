// object in javascript
// object is reference type data

// how to create an object

const person = {
    name: "biplab",
    age: 28,
    role: "imposter",
    hobbies: ["gaming","reading","programming"]
}

console.log(person)

// how to chek key values in an object

console.log(person.age)

// how to add new properties or key values in an object

person.gender="male"
console.log(person)

// difference between bracet notation and dot.

console.log(person["role"]) // in java script key values are by-defult string thats why bracet used.

// add another full value key in object

const clone = {
    name: "B17",
    age : "infinity",
    role : "crewmate"
}
const login = "email"
clone[login] = "10.29.bips@gmail.com"  // thats how we declear a key variable in a variable
console.log(clone)




