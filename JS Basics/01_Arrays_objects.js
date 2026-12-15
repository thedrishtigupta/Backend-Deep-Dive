
const arr = [1, 5, 7, 6, 8 ,2, 3];

const evenArr = arr.filter((val) => val % 2 == 0);

const arrMax = arr.reduce((max, val) => Math.max(max, val), 0);

console.log(arrMax);

console.log(evenArr);


const members = [
    {name: 'Drishti Gupta', gender: 'female', age: 22},
    {name: 'Rahul Gautam', gender: 'male', age: 22},
    {name: 'Manish Gupta', gender: 'male', age: 49},
    {name: 'Jyoti Gupta', gender: 'female', age: 44}
]

const maleNames = members.filter((member) => member.gender === 'male').map((member) => member.name.split(' ')[0]);

console.log(maleNames);

// arr.reverse() -> does in-place replace, changes original array arr.
const reverseArr = arr.toReversed(); // this methods returns a new array with reverse elements

console.log(reverseArr);