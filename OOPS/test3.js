// call apply bind

function hello(){
    console.log("biplab")
}

hello.call(); // it gives same output as calling function

// using call apply and bind

const user1 = {
    name:"biplab",
    age:23,
    about: function(){
        console.log(this.name,this.age)
    }
}
const user2 = {
    name:"lukaku",
    age:32,
    // about: function(){
    //     console.log(this.name,this.age)
    // }
}

user1.about.call(); // output will be undefined
user1.about.call(user2);
user1.about.call(user1) // syntax should be defined like this else output will be undefined

// using of apply

function about(hobbie,skill){
    console.log(this.name,this.age,hobbie,skill)
}

const ID1 = {
    name:"biplab",
    age: 27,
}

const ID2 = {
    name:"kanta",
    age: 26,
}

about.call(ID1,"reading","programming");
//apply is same as call =>
about.apply(ID2,["eating","sleeping"])  


// binding
// bind is actually returning a function

const newID = about.bind(ID2,"eating","sleep")
// here newID is giving us as an function
newID(); // output kanta 26 eating sleep

// differences between call bind and function

// 1. call()

//     Purpose: Invokes the function immediately with a specified this context and individual arguments.

// 2. apply()

//     Purpose: Invokes the function immediately with a specified this context and arguments as an array (or array-like object).

// 3. bind()

//     Purpose: Returns a new function that, when called, has the specified this context and arguments pre-set.






