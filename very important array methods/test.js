// for each method

const numbers = [1,2,3,4]

// normal method

// function mynumber(numbers){
//     console.log(`number is ${numbers}`)
//     // console.log(`index is ${index}`)
// }

// for(let i = 0; i<numbers.length ; i++){
//     mynumber(numbers.length[i])
// }


// numbers.forEach(function(number){
//     console.log(number)
// });

numbers.forEach(function(number){
    // console.log(`number is ${number}`)         //this is how for each loop works    
    console.log(number+2)                         // for eeach method doesnt give new array in return but map does.
})

// real world application example

const users = [
    {firstname: "biplab", age: 27 , gender: "male", role: "imp"},
    {firstname: "sukanta", age: 27 , gender: "male", role:"imp"},
    {firstname: "gourav", age: 27 , gender: "male", role: "crew"},
]


console.log(users)

for(let user of users){
    console.log(user.firstname)
}

// By using for each

users.forEach(function(user){
    console.log(user.age)
});

// by using arrow function

users.forEach((user)=>{
    console.log(user.role);
})

