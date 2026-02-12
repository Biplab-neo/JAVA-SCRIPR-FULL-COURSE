

const users = [
    {name:"biplab", age: 25 , gender: "male"},
    {name:"tanay", age: 25 , gender: "female"},
    {name:"narayanmurti", age: 25 , gender: "shemale"},
    {name:"rekochang", age: 32 , gender: "nothingmale"},
]

const id = users.sort((id,index)=>index.age-id.age);
console.log(id);

// const name = [1,2,3,4,5];

// const id = name.sort((x,y)=>y-x)

// console.log(id);




let a = [1,2,3,4,5]

let b = [...a];

console.log(b);

let res = b.reduce((n,v)=>{
    return n*v
});

console.log(res);


let c = [2,3,8,9]

let rest = c.map((n,v)=>{
    return n*v ;
})

console.log(rest);













