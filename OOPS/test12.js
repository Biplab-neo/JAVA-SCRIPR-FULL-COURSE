"use strict"

class users{
    constructor(firstname,age,email){
        this.firstnamec = firstname;
        this.age = age;
        this.email = email;
    }

    get restrict(){
        if(this.age<18){
            return`"not fit for this`
        }
        else{
            return `"you can join`
        }
        }
        
    }


const user1 = new users("biplab",12,"my email")
console.log(user1.restrict);







