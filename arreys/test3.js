// how to clone arrays

let num1 = [1,2,3]
let num2 = [1,2,3] 

console.log(num1)
console.log(num1===num2) // out put is falseq because both are different arrays

// lets see how to clone arrays
// method 1 // slice method
let code1 = [1,2,3]
let code2 = code1.slice(0)
console.log(code2)

// method 2 // concat method
let fruit = ["apple","banana","grape"] 
let mixed = [].concat(fruit)
console.log(mixed)

// method 3 // sprade oparator

let grade = ["A","B","c"]
let grade2 = [...grade]
console.log(grade2)

//lets see how to concat arrays (means how to add arrays ito an array) //

//method1 // by using slice method
let movies = ["green knight","monkey king"]
let movies2 = movies.slice(0).concat(["goodfellas"]) 
console.log(movies2)

// method 2 // by using concat method

let time = [20,25,30]
let time2 = [].concat(time,[40,50])
console.log(time2)

// method 3 // by using sprade oparator
let weight = ["60kg","70kg","80kg"]
let weight2 =  [...weight,"90kg","100kg"]
console.log(weight2)

