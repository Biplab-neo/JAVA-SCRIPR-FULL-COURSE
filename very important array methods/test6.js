// every method

const numbers = [2,4,9,8,6];

const newnumber = numbers.every((number) => number%2 === 0);

console.log(newnumber)

// real life example

const users = [
    {name: "biplab", age: 27, gender: "male"},
    {name: "bikash", age: 29, gender: "male"},
    {name: "arup", age: 32, gender: "female"},
]

const newusers = users.every((isage)=> isage.age>30);

console.log(newusers);

