// objects inside array
// ** very usefull in real world application


const users = [
    {userName : "biplab", age : 28 , gender : "male"},
    {userName : "pata", age : 23 , gender : "male"},
    {userName : "kanta", age : 28 , gender : "male"},
]

console.log(users);

// to use for loop

for(let user of users){
    console.log(user.userName) 
}

// for(let user of users){
//     console.log(user.age) 
// }

// for(let user of users){
//     console.log(user.male)    //thats how we declear loop method
// }
