// more about prototypes

let number = [1,2,3,4,5];
console.log(Object.getPrototypeOf(number));
console.log(typeof number);

//by default we get a property with everyfunction that is called prototype

// uses of class 
// there are no actual classes in javascript

class users{
    constructor(firstname,age,address){
        this.firstname = firstname
        this.age = age
        this.address = address
    }

    about(){
        return "about me"
    }
    info(){
        return this.firstname,this.age
    }
}

const user1 = new users("biplab",28,"my address")
console.log(user1.firstname);
console.log(user1.about());
console.log(Object.getPrototypeOf(user1));


class Animal{
    constructor(firstname,age){
    this.firstname = firstname
    this.age = age
}

    eat(){
        return "is eating"
    }
    isadult(){
        return this.age>=3
    }

}

const animal1 = new Animal("dog",2);
console.log(animal1.isadult());

class human extends Animal{
//child class      // parent class
      
}

const man = new human("biplab",30);
console.log(man.firstname);
console.log(man.isadult());

// in javascript object are called instance also

// how to add new keyword in child class with super keyword

class human1 extends Animal{
    constructor(firstname,age,speed){
        super(firstname,age)
        this.speed = speed
    }
    run(){
        return `${this.firstname}, running in ${this.speed}km per hour`
    } 
    // eat(){
    //     return `"haddi`
    // }   
    }

    const newhuman = new human1("jaggu",35,25);
    console.log(newhuman.run());
    console.log(newhuman.eat());




