//Fibonacci 

var fib = function (n) {
    if (n <= 1) return n

    let prev2 = 0
    let prev1 = 1

    for (i = 2; i <= n; i++) {
        let current = prev1 + prev2

        prev2 = prev1
        prev1 = current
    }

    return prev1
};

// flattten a nested array

var flat = function (arr, n) {
    if (n === 0) return arr;

    const result = [];
    function solve(currentArr, currentDepth) {
        for (const item of currentArr) {

            if (Array.isArray(item) && currentDepth < n) {

                solve(item, currentDepth + 1);
            } else {

                result.push(item);
            }
        }
    }

    solve(arr, 0);
    return result;
};