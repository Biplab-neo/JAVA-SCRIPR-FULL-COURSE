// document.create
//append
//prepend
//child

const newdiv = document.createElement("div");
newdiv.textContent="bigbox";
const newtodo = document.querySelector(".container")
newtodo.append(newdiv); // append will add item in last
console.log(newtodo);
// newdiv.textContent("bigbox")
// const sl = document.querySelector(".container")

// prepend
// prepend will add item previously

// to removie item

const removetodo = document.querySelector(".container div")
removetodo.remove();
console.log(removetodo); // removing todo

