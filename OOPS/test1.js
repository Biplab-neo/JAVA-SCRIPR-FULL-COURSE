// dfining function with object

function info(){
    console.log(`person name is ${this.name} and age is ${this.age}`)
}


const ID1 = {
    name: "biplab",
    age : 27,
    about: info,
}
const ID2 = {
    name: "kanta",
    age : 27,
    about: info,
}
const ID3 = {
    name: "gourav",
    age : 27,
    about: info,
}

ID1.about();
ID2.about();
ID3.about();

