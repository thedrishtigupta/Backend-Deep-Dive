/*
    Write a function that returns a promise that resolves after n seconds have passed, 
    where n is passed as an argument to the function.
*/


function wait(n) {
    return new Promise(function (resolve) {
        setTimeout(resolve, n);
    })
}

let ans = wait(1000);
console.log(ans);

ans.then(function () {
    console.log("Timeout is done!");
})

async function main() {
    let ans = wait(1000);
    console.log(ans);

    await ans;

    console.log("Timeout is done!");
}

main();


//module.exports = wait;