// function expression

const cal = function(num1,num2,num3){
 
return num1+num2+num3                   // function expression is basically declearation under a variable
}

console.log(cal(1,2,3));
//arrow function

// example 1
const value = (num1,num2,num3) => {
    return num1+num2+num3
}
console.log(1+2+3);

// example 2
const name = () => {
    return("it is what it is")
}

console.log(name());

const num = (a,b,c,d) => {
    return a*a+b*b+c*c+d*d
}

let newnum = num(1,2,3,4);
console.log(newnum);