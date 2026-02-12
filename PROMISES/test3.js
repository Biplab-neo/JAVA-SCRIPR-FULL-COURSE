// promise.resolve 
// promise chaining

const mypromise = Promise.resolve(5);

Promise.resolve(5).then(value=>{
    console.log(value);
})

// .then() method always return promises


myfunk = ()=>{
    return new Promise((resolve,reject)=>{
        resolve("biplab")
    })
}

myfunk()
.then((value)=>{
    console.log(value)
    value = value + " biswas"
    return value;              // here .then returning us a function if we dont return this value then it will shown as undefined in javascript
})
.then((value)=>{
    console.log(value);
    value = value + " iyer"
    return value;
})
.then((value)=>{
    console.log(value);
})


// this is called promise chaining






