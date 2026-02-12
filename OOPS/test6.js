// proto // prototype // class

// short methods

const users = {
    name:"biplab",
    age:27,
    about(){
        console.log(`users name is ${this.name} and age is ${this.age}`)  // short method dont have to declear function syntax.
    },
}

users.about();


// method to create empty object

const obj1 = {
    name:"biplab",
    age:27,
}

const obj2 = Object.create(obj1); // this is away to create empty object
// console.log(obj2);
// obj2.age = 56
// console.log(obj2.age);
console.log(obj2);
console.log(obj2.__proto__);