// getters and setters

class person{
    constructor(firstname,lastname,age){
        this.firstname = firstname;
        this.lastname = lastname;
        this.age = age;
    }

    get fullname(){                  // this is getters method wecan  use get for calling function like console.log(person1.fullname)
        return `${this.firstname} ${this.lastname}`
    }

    set fullname(fullname){
        const [firstname,lastname] = fullname.split(" ") // this is setters method in javascript
        this.firstname = firstname;
        this.lastname = lastname;
    }
}

const person1 = new person("biplab","biswas",27);

console.log(person1.fullname);
person1.fullname = "viki chouhan";
console.log(person1.fullname);
