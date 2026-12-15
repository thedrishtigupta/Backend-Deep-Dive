
function calculateSum() {
    let a = 0;
    for (let i = 0; i < 10000000000; i++) a = a + i;
    return a;
}

const beforeSum = new Date();
const beforeTime = beforeSum.getTime();

calculateSum();

const afterSum = new Date();
const afterTime = afterSum.getTime();

console.log(afterTime - beforeTime); // 4743 ms ~ 4.7 seconds