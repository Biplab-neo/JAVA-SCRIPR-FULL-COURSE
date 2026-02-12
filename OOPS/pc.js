const usermethods = {
     about: function(){
          return `my name is ${this.firstname}and age is ${this.age}`
     }
}

function id(firstname,lastname,age,){
     const user = Object.create(usermethods);
     user.firstname = firstname;
     user.lastname = lastname;
     user.age = age;
     return user;

}

const id1 = id("biplab","biswas",18);
console.log(id1);
console.log(id1.about());

