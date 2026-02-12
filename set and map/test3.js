// cloning using object.assign

const user = {
    name: "biplab",
    age:28,
}

// //normal method
// const newuser = {...user};
// console.log(user);

// cloning with object.assign

const newUser = Object.assign({},user);
console.log(user);