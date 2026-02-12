// dont do this mistake

// function info(){
//     console.log(`person name is ${this.name} and age is ${this.age}`)
// }


const ID1 = {
    name: "biplab",
    age : 27,
    info: function(){
        console.log(`person name is ${this.name} and age is ${this.age}`)
    }
}

// const newID = ID1.info;
// newID();    // it will not represnt any data it will give undefined

//instead

const newid = ID1.info.bind(ID1);
newid();