// some method

const numbers = [1,3,5,6];

const ans = numbers.some((number)=> number%2 ===0);

console.log(ans);

// some Method

//     Purpose: Tests if at least one element in a collection satisfies a given condition.
//     Returns: A boolean (true or false).
//         true: If at least one element satisfies the condition.
//         false: If none of the elements satisfy the condition.

// REAL LIFE EXAMPLE

const users = [
    {name:"biplab", age:26 , gender: "male", balance: 70000},
    {name:"nikita", age:28 , gender: "male", balance: 80000},
    {name:"vikash", age:32 , gender: "male", balance: 90000},
]

const newuser = users.some((user)=>user.balance > 85000);

console.log(newuser);

// Key Differences:

//     some returns true if at least one element meets the condition, while every returns true only if every element meets the condition.
//     some is more permissive, as it only needs one element to pass the condition. every is stricter, requiring all elements to pass the condition.

// Summary:

//     some: At least one element matches the condition → returns true.
//     every: Every element matches the condition → returns true.

