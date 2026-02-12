// // rootnode

// const rootnode = document.getRootNode();
// console.log(rootnode);
// console.log(rootnode.childNodes);
// // const html = rootnode.childNodes[1];
// // console.log(html);
// const html = rootnode.childNodes[1];
// console.log(html);
// console.log(html.childNodes);
// console.log(html.childNodes[0])
// console.log(html.childNodes[1])
// console.log(html.childNodes[2]);

// sibling relatio
const rootnode = document.getRootNode();
console.log(rootnode.childNodes);

const body = document.querySelector("body");
console.log(body.childNodes);

const container = document.querySelector(".container");
console.log(container.children); // children method for avoiding unnececery text elements



