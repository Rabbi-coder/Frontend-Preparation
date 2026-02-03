//  Topic: Hoisting 
console.log(x); // Output: undefined (Due to Hoisting)
var x = 7;

getName(); // Output: "Abdullah Al Rabbi"
function getName() {
    console.log("Abdullah Al Rabbi");
}

// Topic: Temporal Dead Zone (Let & Const)
// console.log(a); // Error: ReferenceError (Cannot access 'a' before initialization)
let a = 10;
const b = 100;

// Topic: Scope Chain & Lexical Environment
function a() {
    var b = 10;
    c();
    function c() {
        // c finds 'b' in its parent's lexical scope (a)
        console.log(b); // Output: 10
    }
}
a();