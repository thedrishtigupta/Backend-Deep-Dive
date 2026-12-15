
const users = {
    name: 'Drishti Gupta',
    age: 22,
    gender: 'female'
};

const userString = JSON.stringify(users);
console.log("JSON String:" , userString);

const userObject = JSON.parse(userString);
console.log("JSON Object:" ,userObject);

console.log(userString["name"]); // gives undefined, it's a string!
console.log(userObject["name"]); // or userObject.name also works, gives correct output
