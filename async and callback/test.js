// syncronus programming vs asyncronus programming
// javascript is synchronus single threaded programming language

// console.log("hello");

// for(let i = 0 ; i < 100000 ; i++){
//     console.log("running")
// }

// console.log("bye")

// set timeout

// function hello(){    // settimeout returns us id
//     console.log("biplab")
// }
// function hello1(){
//     console.log("biplab2")
// }
// function hello2(){
//     console.log("biplab3")  // set timeout is not a paart of java svript , browser providess us these methods
// }

// setTimeout(id,1000);
// setTimeout(hello1,4000);
// setTimeout(hello2,6000);


// console.log("hello world")   // set timeout will run after running the whole javascript code even how much the value will be

const id = setTimeout(()=>{
    console.log("hello")
},5000);

console.log("hello world")

clearTimeout(id);    // thats how clear timeout works


