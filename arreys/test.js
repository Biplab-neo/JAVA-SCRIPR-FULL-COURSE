// Array is a  reference type data
// array is an object

let heros = [1,2,3]
console.log(heros)

let pachforon = [1,2,3, "ggmu", null, undefined]  // we can store any daata types in arrays
console.log(pachforon)

//orderd collection of items

let movies = ["ddlj", "rhtdm" , "openhimer"];
console.log(movies);
movies[2] = "dtph";                               //thats how we can add another item on arrays
console.log(movies);
console.log(Array.isArray(movies))   //thats how we chek arrays in js

console.log(movies.length)