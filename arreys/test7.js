// array destructuring

const myarray = ["brington","london"]

let myarray2 = myarray[1]
let myarray3 = myarray[0]
console.log(`my array is ${myarray2}`)   // this method used in other languages for array destructuring
console.log(myarray3)

// in java-script we can use this method mention below

const city = ["london","lisbon","moscow"]

let [city1,city2,city3] = city

console.log(city1) // output london
console.log(city2) // output lisbon
console.log(city3) //output moscow

//method for finding any array

const num = [1,2,3]

let [, ,num1] = num // same as let [,num1 ,] = num , let [, ,num1] = num , let [num1, ,] = num

console.log(num1)

// method 2

const car = ["bmw","volks","nissan","suzuki"]

let [car1,car2,...car3] = car;
console.log(car3) // output will be [nissan,suzuki]
















