// String-------------------------------------
const str = 'Drishti Gupta';

// To get length of string
const strLength = str.length;
console.log(strLength); // 13

// To get starting index of a substring
const indexSubStr = str.indexOf('Gupta');
console.log(indexSubStr); // 8

const lastIndexSubStr = 'Hello, world world world'.lastIndexOf('world');
console.log(lastIndexSubStr); // 19


// Numbers ----------------------------------

console.log(parseInt("42")) // 42
console.log(parseInt("42pxdffbgb")) // 42
console.log(parseInt("andwjfndjg42jgnbgj")) // NaN
console.log(parseInt("3.14")) // 3
// similarly, we have parseFloat also