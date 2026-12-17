
function wait() {
    return new Promise(function (resolve) {
        setTimeout(function () {
            resolve();
            console.log("Async call returning after wait");
        }, 2000);
    })
}

let ans = wait();
ans.then(function () {
    console.log("Sync call after async result");
})

console.log("Sync call after async function call");

async function main() {
    await wait();

    console.log("Sync call after async result");
}

main();
console.log("Sync call after async function call");