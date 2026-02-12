// parameter destructuring

const value = {
    Firstname : "biplab",
    age : 20, 
    gender : "male" ,
}

function user({Firstname,age,gender}){
         console.log(Firstname);             // this is parameter destructuring
         console.log(age);
         console.log(gender);
}
user(value);