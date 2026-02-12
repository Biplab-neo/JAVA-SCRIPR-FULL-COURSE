// map method

const numbers = [2,5,1,3,8];

// normal method

// // function result(number){
// //     return number*number              // it is important to give return in map method
// // }

// const newresult = numbers.map(result);
// console.log(newresult)

// using map method

//    const result = numbers.map(function(number){
//     return number*number
//    })
//    console.log(result)

   // using arrow functions

   const result = numbers.map((number) => {
            return number * number
   })

   console.log(result);


// real world example

const users = [
    {firstname:"biplab", age: 22, gender: "male"},
    {firstname:"kanta", age: 25, gender: "male"},
    {firstname:"rov", age: 27, gender: "male"},
]

const newuser = users.map((user)=>{
    return user.firstname;
})
console.log(newuser);     

// const newuser = user.map((name) => {
//     return name.age
// })