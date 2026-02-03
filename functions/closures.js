//  Topic: Closures & Data Hiding 
function createCounter() {
    let count = 0; // Private variable (Data Hiding)
    return function () {
        count++;
        console.log(count);
    };
}

const counter1 = createCounter();
counter1(); // Output: 1
counter1(); // Output: 2 (Remembers the previous value)