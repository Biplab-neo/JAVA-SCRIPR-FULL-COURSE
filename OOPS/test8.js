// prototype

// javascript function ==> function+objects (we can treat javascript function like an object)

function NAME(){
    console.log("Biplab")
}

// NAME.myname = "crow";
// console.log(NAME.myname);

// name property tells function name
// functions gives us free space like an emty object {}
// prototype is an object which is given us by function

// console.log(NAME.prototype); //output ==> {}

// now creating a real life example

// const usermethods = {
//     about: function(){
//          return `my name is ${this.firstname}and age is ${this.age}`
//     }
// }

function id(firstname,lastname,age,){
    // const user = Object.create(usermethods);
    const user = Object.create(id.prototype);
    user.firstname = firstname;
    user.lastname = lastname;
    user.age = age;
    return user;

}

// const usermethods = {
//         about: function(){
//              return `my name is ${this.firstname}and age is ${this.age}`
//         }
//     }
id.prototype.about = function(){
    return `my name is ${this.firstname}and age is ${this.age}`
}


const id1 = id("biplab","biswas",18);
console.log(id1);
console.log(id1.about())

