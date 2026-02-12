// stes in javascript

//sets are iterable  // iterables are those elements where we can apply loops specially for of loop
//sets store data
//set also have its own method
//no index-based access
//order is not guranteed
//uniqe items only , no duplicate items allowed

//set syntax

// const num = new Set();

// const numbers = new Set([1,2,3,4,5]);  // it will not allow duplicate elements and ignore them
//                    //  ([1,2,3,3,4,4,5])  not allowed
// console.log(numbers);
// console.log(numbers[2]) // index based will not not allowed
const arrays = ["nippo","durocell","jagger"]
const numbers = new Set(); // thsis is an empty set.
// to add something in this array
numbers.add(1)
numbers.add(2)
numbers.add(3)
numbers.add(4)
numbers.add(arrays)
console.log(numbers); // we can add arrays like this in a set

// applying for loop 

for(let number of numbers){
    console.log(number)
}

//cheking elements with condition has method

if(numbers.has(2)){
    console.log(`2 is present`)
}else{
    console.log(`2 is not present`)
}

// to find length after uniqe length pass of an element

const num = [1,2,2,2,3,4,5,5];
const newnum = new Set(num);
console.log(newnum);

let length = 0;

for(let n of newnum){
    length++
}
console.log(length);
 





