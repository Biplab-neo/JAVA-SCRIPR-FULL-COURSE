
class users{
    constructor(firstname,age,email){
        this._firstname = firstname;
        this.age = age;
        this.email = email;
    }

    get firstname(){
        return this._firstname;
    }
    set firstname(value){
        return this._firstname = value;
    }

    about(){
        return `"is straight"`
    }
}

const user1 = new users("biplab",27,10);
console.log(user1.about());
user1.firstname = "bhola"
console.log(user1);