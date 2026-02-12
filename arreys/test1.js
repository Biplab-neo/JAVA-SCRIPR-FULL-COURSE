// Array push pop methods
//Array shift unshift


// push method

let movies = ["incendies", "spiderman" , "man of steel"]  // this is called push method

movies.push("substance")                                  // by this method we can add data into arrays from the end
console.log(movies) 

//pop methods

movies.pop()                    // this is pop method
console.log(movies)             // by this method we can remove data from the end
console.log(movies.pop())       // with using this data pop give us retrun data values

//shift method

let item = [1,2,3,4]

item.unshift(0)
console.log(item)   // we can add element from begining by this method

// unshift method
item.shift()
console.log(item)   // we can remove elemnts from the begining by this method and it returns values


// pus and pop method is faster than shift and unshift method

let num = [1,2,3,4,5]

num.shift()
console.log(num)
