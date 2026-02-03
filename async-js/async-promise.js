// Topic: Asynchronous JS & Callback 
console.log("Start");

setTimeout(function cb() {
    console.log("Callback");
}, 5000); // Registers callback in Web API environment (callback queue)

console.log("End");
// Output Order: Start -> End -> (after 5s) -> Callback

// Topic: Promises
const cart = ["shoes", "pants", "kurta"];

// Creating a Promise
const promise = createOrder(cart);

promise
    .then(function (orderId) {
        console.log("Order Successful: ", orderId);
        return orderId; // Promise Chaining
    })
    .catch(function (err) {
        console.log(err.message);
    });

function createOrder(cart) {
    const pr = new Promise(function (resolve, reject) {
        // Logic to validate cart
        if (!cart.length) {
            const err = new Error("Cart is empty");
            reject(err);
        }
        const orderId = "123";
        if (orderId) {
            setTimeout(function () {
                resolve(orderId);
            }, 2000);
        }
    });
    return pr;
}