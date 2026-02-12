// difference betweeen premetive data and reference data

let num1 = 5
let num2 = num1
num1++

console.log(num1) //output 6
console.log(num2) // output 5

// thats how a premetive data type works

// reference type
// array
                                         
let number = [1,2,3]
let number1 = number

console.log(number) // output [1,2,3]
console.log(number1) //output [1,2,3]                it happend because of stack and heap data structure

number1.push(4)
console.log(number) // output [1,2,3,4]
console.log(number1) // output [1,2,3,4]




