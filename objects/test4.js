// sprade oparator in objects

const newobj1 = {
      key1 : "value1",
      key2 : "value2"
}

const newobj2 = {
      key3 : "value3",
      key4 : "value4"
}

const mixobj = {...newobj1,...newobj2}   //thats how we add sprade oprataor
// const mixobj = {...newobj2,...newobj1}
console.log(mixobj)

// how to add a new object

const newbee = {...newobj1,...newobj2,key7:"value7"}
console.log(newbee)

//method to declear items

const num = {..."abc"}
console.log(num)
