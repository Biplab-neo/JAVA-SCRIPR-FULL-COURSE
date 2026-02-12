// find method

const mycar = ["maruti","tata","nissan"]

// normal method

// function isLength4(string){
//     return string.length === 4 ;
// }
// const newcar = isLength4("maruti");
// console.log(newcar);                 // will return in boolean


const newcar = mycar.find((string)=>{
    return string.length === 6
})
console.log(newcar);


// reaal life example

const users = [
    {name: "biplab", age: 25 , gender : "male"},
    {name: "niruddh", age: 20 , gender : "female"},
    {name: "avirup", age: 22 , gender : "male"},
]

const newuser = users.find((user)=>{
    return user.age === 20 ;
})
console.log(newuser);