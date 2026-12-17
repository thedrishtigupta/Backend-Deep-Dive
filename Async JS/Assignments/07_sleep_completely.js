/*
 * Write a function that halts the JS thread (make it busy wait) for a given number of milliseconds.
 * During this time the thread should not be able to do anything else.
 * the function should return a promise just like before
 */

function sleep(milliseconds) {
    return new Promise(function (resolve) {

        const start = Date.now();

        while (Date.now() - start < milliseconds) {
            // busy-wait loop
        }

        resolve();
    });
}

console.log("before sleep");

let ans = sleep(3000);

ans.then(() => {
    console.log("Sleep completed!");
});

console.log("(after 3 seconds)");


