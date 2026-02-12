// how to get the dimensions of the element

// basically used for height and width

const container1 = document.querySelector(".container")
// const info = container1.getBoundingClientRect();
// console.log(info);

// if we want direct height and width
// const info = container1.getBoundingClientRect().height;
const info = container1.getBoundingClientRect().width;


console.log(info);

