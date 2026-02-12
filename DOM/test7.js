// // some old methods to support enternet explorer or edge
// //append child
// //insertbefore
// //replacechild
// //removechild
const container = document.querySelector(".container")
const newElement = document.createElement("div");
newElement.textContent = "srijan"
// const todo = document.querySelector(".container .box1");
const refer = document.querySelector(".container .box4")
// todo.appendChild(newElement); 
// container.insertBefore(newElement,refer);  // insert new element before any element with this method
// container.replaceChild(newElement,refer); // replace new element 
container.removeChild(refer);