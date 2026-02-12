// short method


const numbers = [1523,4587,420,4,562];

numbers.sort((a,b)=>{
      return a-b
})

console.log(numbers)

// real world example

const persons = [
      {customerId: 1, name: "biplab", age: 25},
      {customerId: 2, name: "preon", age: 15},
      {customerId: 3, name: "cyron", age: 22},
      {customerId: 4, name: "darthvader", age: 20},
]

persons.sort((a,b)=>{
      return b.age-a.age
})

console.log(persons)

const newperson = [{...persons}]
console.log(newperson)






