const ans = wait(1000);
console.log(ans);

ans.then(function () {
    console.log("Timeout is done!");
})