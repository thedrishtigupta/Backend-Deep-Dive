
// Using setTimeOut() - recursively call Counter again and again - PREFERRED over setInterval()

// While it is not always guaranteed that the interval will run in exact intervals,
// but it is guaranteed at every request will be resolved before making the next one.

let a = 0;

function Counter() {
    setTimeout(() => {
        console.log(++a);
        Counter();
    }, 5000);
}

console.log(" Counter: ", 0);
Counter();