
let a = 0;
function Counter() {
    setInterval(() => {
        console.log(++a);
    },1000);
};


console.log("Counter: ", 0);
Counter();