// static list & live list

//query selectors will give us static list
// getelementbysomthing gives us live list

// const container = document.querySelectorAll(".container div");
const contain = document.querySelector(".container");
const container = document.getElementsByTagName("div")

const newitem = document.createElement("div");
newitem.textContent = "hawa";
contain.prepend(newitem);
// // contain.removeChild(newitem);
// console.log(contain);

console.log(container);
