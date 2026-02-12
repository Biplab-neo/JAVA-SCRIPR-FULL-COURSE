// nested destructuring in objects

const users = [
    {userName : "biplab", age : 28 , gender : "male"},
    {userName : "pata", age : 23 , gender : "female"},
    {userName : "kanta", age : 27 , gender : "male"},
]

const [user1,user2,user3] = users; // method1

console.log(user1) // {userName : "biplab", age : 28 , gender : "male"}
console.log(user2) // {userName : "pata", age : 23 , gender : "female"}
console.log(user3) // {userName : "kanta", age : 27 , gender : "male"}

// how to declear variable with destructing

const [{userName},,{age}] = users ;  
console.log(userName) // output "biplab"
console.log(age)      // output 27

// const [,{userName},] = users ;
// console.log(userName) // output "pata"

// how to change variable name within nested objects

const [{userName:name1,gender:gender1},{userName:name2,gender:gender2},{userName:name3,gender:gender3}] = users ;
console.log(name1) ; //output biplab
console.log(gender1) ; //output male
console.log(name2) ; // output pata
console.log(gender2) ; // output female
console.log(name3) ; // output kanta
console.log(gender3) ; // output male
 