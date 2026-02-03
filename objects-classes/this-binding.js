// Topic: 'this' keyword
const student = {
    name: "Rabbi",
    printName: function () {
        console.log(this.name); // 'this' refers to the object 'student'
    },
};
student.printName(); // Rabbi

//  Topic: Call, Apply, Bind
const student2 = {
    name: "Anisha",
};

// Call (Function Borrowing)
student.printName.call(student2); // Anisha

// Apply (Arguments as Array)
function printDetails(city, country) {
    console.log(this.name + " from " + city + ", " + country);
}
printDetails.apply(student2, ["Dhaka", "Bangladesh"]);

// Bind (Returns a copy of the function)
const printMyName = student.printName.bind(student2);
printMyName(); // Anisha (Invoked later)