// Topic: First Class & Higher Order Functions 

// Function Statement
function xyz() { }

// Anonymous Function (assigned to variable)
const b = function () {
    console.log("I am anonymous");
}

// Higher Order Function (Takes function as argument)
function x(fn) {
    fn();
}
x(b); // passing b as callback




// Topic: Map, Filter, Reduce
const arr = [5, 1, 3, 2, 6];

// Double the values (Map)
const double = arr.map((x) => x * 2);
console.log(double); // [10, 2, 6, 4, 12]




// Filter odd values (Filter)
const odd = arr.filter((x) => x % 2 !== 0);
console.log(odd); // [5, 1, 3]




// Sum of array (Reduce)
const sum = arr.reduce(function (acc, curr) {
    acc = acc + curr;
    return acc;
}, 0);
console.log(sum); // 17