//usefull string methods

//trim

let firstName = "   biplab   "
console.log(firstName) // output will be =   biplab   
console.log(firstName.length) // output will be =12 because of spaces

firstName = firstName.trim() 
console.log(firstName)  //output will be =biplab
console.log(firstName.length) //output will be =6 , thats how we use trim method in string 

//touppercase example

let secondName = "bprag";
console.log(secondName);
secondName = secondName.toUpperCase();
console.log(secondName); //output will be =BPRAG ,

//tolowercase example

secondName =secondName.toLowerCase()
console.log(secondName)  //output will be =bprag

//slice example
//start index
//end index

secondName = secondName.slice(2,4)
console.log(secondName)  //output will be =ra , note**last index will not incude in slice