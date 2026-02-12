// filter method

const numbers = [1,2,3,4,5,6];

// normal method

// const odd = function(number){
//     return number % 2 === 0
// }

// const newodd = numbers.filter(odd);
// console.log(newodd);

// using arrow function

const newnumber = numbers.filter((number) => {
    return number % 2 !== 0
});
console.log(newnumber);

// real world example 

const persons = [
    {firstname: "biplab" , age: 26},
    {firstname: "pramod" , age: 24},
    {firstname: "vinod" , age: 23},
    {firstname: "ranit" , age: 17},
]

const votepersons = persons.filter((name)=>{
    return name.age <= 18 
    console.log(`only ${name} people can vote`);
})
console.log(votepersons);

// another real world example

const products = [
    { name: 'Laptop', price: 1000, onSale: false },
    { name: 'Smartphone', price: 500, onSale: true },
    { name: 'Tablet', price: 300, onSale: true },
    { name: 'Headphones', price: 150, onSale: false },
    { name: 'Smartwatch', price: 200, onSale: true },
];

// Use the filter() method to get only the products that are on sale
const productsOnSale = products.filter((product)=>{
    return product.onSale === false ;
});

console.log(productsOnSale);
