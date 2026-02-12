// for in loop in objets (how to itrate arrays)

// for in loop

const person = {
  name: "biplab",
  age: 28,
  role: "imposter",
  hobbies: ["gaming", "reading", "programming"],
};

for (let key in person) {
  // console.log(`${key}:${person[key]}`)       two types of methods
  console.log(key, ":", person[key]);
}

//object.keys
console.log(Object.keys(person));

//for of loop in object

const num = {
  name: "ling",
  age: 22,
  "p role": "crew",
}

for (let key of Object.keys(num)) {    // thats how we declear for of loop
  console.log(num[key])
}


