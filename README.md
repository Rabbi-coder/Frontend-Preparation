# JavaScript Core (Phase 1)

This repository documents my journey of mastering the core concepts of JavaScript (Under the hood). It focuses on how the JS Engine executes code, memory management, and asynchronous operations.

# Concepts Covered

# 1. Foundation

- **Execution Context:** Every JS code runs inside an Execution Context (Memory + Code).
- **Hoisting:** Functions and variables are hoisted (memory allocated) before execution.
- **Scope Chain & Lexical Environment:** How JS finds variables in parent scopes.
- **Let/Const & TDZ:** Understanding block scope and the Temporal Dead Zone.

# 2. Functions & Closures

- **Closures:** A function bundled with its lexical scope. Enables **Data Hiding** and Memoization.
- **First Class Functions:** Functions can be passed as arguments, returned, and assigned to variables.
- **Higher Order Functions (HOF):** Functions like `map`, `filter`, `reduce` that take other functions as input.

# 3. Asynchronous JavaScript

- **Event Loop:** The mechanism that handles async operations by monitoring the Call Stack and Callback Queue.
- **Promises:** Objects representing the eventual completion (or failure) of an async operation. Used to avoid **Callback Hell**.

# 4. Objects & `this`

- **`this` Keyword:** Value depends on how the function is called (Global, Method, or Strict mode).
- **Call, Apply, Bind:** Methods used for function borrowing and explicitly setting the `this` context.

---

_This codebase serves as a reference for advanced JavaScript logic and interview preparation._
