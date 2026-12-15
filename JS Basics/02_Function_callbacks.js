
function sum(a, b, callback) {
    callback(a + b);
}

function displayResult(data) {
    console.log('Result of the sum is: ', data);
}

function displayResultPassive(data) {
    console.log("Sum's result is: ", data);
}

const ans = sum(5 ,7, displayResult);
const passiveAns = sum(5, 7, displayResultPassive);

//displayResultPassive(displayResult(sum(5, 7)));
