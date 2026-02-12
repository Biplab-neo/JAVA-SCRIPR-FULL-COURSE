// methods

// any function is indside objects called as method

const users = {
    firstName: "biplab",
    age:27,
    about: function(){
        console.log(`my name is ${this.firstName} and age is ${this.age}`) // only template string is not work here

    },
}
users.about();