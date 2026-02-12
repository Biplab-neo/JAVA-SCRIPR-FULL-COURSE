// block scope vs functional scope

// let and const are block scope and var is function scope

// example 
 
{
    let Firstname = "biplab"
    console.log(Firstname)
}
// console.log(Firstname); // output will be error because its not in under scope

{
    const Firstname = "canakya"
    console.log(Firstname)  
}
// console.log(Firstname)  // output will be error because its not in under scope

{
    var Firstname = "rocky"
    console.log(Firstname)
}
console.log(Firstname); // output will be rocky because its function scope
