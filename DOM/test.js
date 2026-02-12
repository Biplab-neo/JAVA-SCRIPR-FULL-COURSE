// select element by getelemnt by id

// // const container = document.getElementById("container");
// const container = document.querySelector("#container");
// console.log(container);

// change text

const paragraph = document.getElementById("para");  // by this property we can change text property
console.log(paragraph.textContent);
paragraph.textContent = "mera yasu yasu"
console.log(paragraph.textContent);

// change the style of an element

const container = document.querySelector("div.container h1");
console.log(container);
container.style.color = "green";
container.style.backgroundColor = "skyblue"; // some style property should be in camlecase
container.style.border = "5px solid black"

// get and set attributes

const form = document.querySelector("a");
console.log(form.getAttribute("href"))
form.setAttribute("href", "https://www.google.com");

// select by classes

const cont = document.getElementsByClassName("container");  // wecan get length property by this item if class name is same,
// console.log(cont[1]);
// console.log(typeof cont)                                  it gives us html collection
// we cant use foreach method to itrate html collection

// query selector all

const footer = document.querySelectorAll(".eng");
console.log(footer);  // it will return node list



