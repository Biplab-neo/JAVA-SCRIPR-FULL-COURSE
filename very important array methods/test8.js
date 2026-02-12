// fill method

const numbers = [1,2,3,4,5,6];

numbers.fill(100);

console.log(numbers);

// main method  

// syntax =>  array.fill(value, start index, end index)

const value = [1,2,3,4,5];

value.fill(3,2,4);   //******* remember it will run till 4th index. but will not include 4th index //*******

console.log(value);
