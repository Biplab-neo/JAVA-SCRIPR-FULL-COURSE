// // Map

// object leterel
//key=>string
//key=>symbol

const id = {
    name: "biplab",
    age: "27",
    1: "position"
}

console.log(id[1]);

// key value pair
// anu kind of data type can be keyobjects

const numbers = new Map();
numbers.set("name","biplab");
numbers.set("age",27);
numbers.set("position","back");
numbers.set(2,"gagets");

// how can we chek the key values

console.log(numbers.get("age"));

// Map iterator (defining hole value of numbers)

console.log(numbers.keys()); // output => [Map Iterator] { 'name', 'age', 'position', 2 }

//using for loop

for(let key of numbers){
    console.log(key , typeof key)
};

// declearing map with arrays

const userid = new Map([["name", "biplab"],["age",27]]);

console.log(userid);

// howto add elements in object by using map maethos

const users = {
    name: "biplab",
    age:27,
    position: "leftback",
}

const extraInfo = new Map();

extraInfo.set(users,{gender:"male",gagets:3})
             //key  // value                   (here we are using users as a key)
console.log(extraInfo);

// how to get info

console.log(users.name); // we can get users main element by this
console.log(extraInfo.get(users).gender); //we cant get extrainfo element by this 


