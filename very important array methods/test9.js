// splice method

// start , delete , insert

// delete method

const numbers = [1,2,3,4,5,6]

numbers.splice(0,2);
console.log(numbers);   // remember it will delete till 2nd index not include 2nd index.
                        // deleted items will not only change the array but also will return the deleted array

// insert method

const arrays = [1,2,3,4,5,6];

arrays.splice(2,0,9);

console.log(arrays);   // will insert the value in 2nd index and from next index it will shif

// including both delete and insert method

const myArray = ["biplb","kanta","gourav","ballu","joy"]


myArray.splice(1,3,"ram","shyam","raju");   

console.log(myArray);


