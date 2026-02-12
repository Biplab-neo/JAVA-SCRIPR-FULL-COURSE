// computed values

const key1 = "lock"
const key2 = "key"

const value1 = "nan"
const value2 = "rock"

const newvalue = {
    [key1]: value1,
    [key2]: value2      // thats how we declear computed value
}

console.log(newvalue)

// another method

const obj = {}

obj[key1] = value1;
obj[key2] = value2;

console.log(obj)