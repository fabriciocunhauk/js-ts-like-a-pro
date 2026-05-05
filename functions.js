// ==============================================================
// 🚀 SENIOR DEV JAVASCRIPT FUNCTIONS MASTER CLASS
// ==============================================================
/*
  HOW TO USE THIS FILE:
  1. Read each concept + example carefully.
  2. Scroll to the PRACTICE AREA at the bottom.
  3. Complete each exercise, then uncomment the self-check to verify.
  4. Look for ⚠️ PITFALL warnings — these are interview favourites!
*/

// --------------------------------------------------------------
// 📌 LEVEL 1: DECLARATIONS & EXPRESSIONS
// 📖 Docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions
// --------------------------------------------------------------

// 1. Function Declarations — HOISTED (can be called before definition)
hoistedFunc();
function hoistedFunc() { return "I was hoisted!"; }

// 2. Function Expressions — NOT hoisted
const expressFunc = function() { return "expression"; };

// 3. Arrow Functions — shorter syntax, NO own `this`
const add = (a, b) => a + b;

// 4. Default & Rest Parameters
function greet(name = "Guest", ...otherNames) {
  // name defaults to "Guest" if undefined/not passed
  // otherNames is a real Array (unlike `arguments` which is array-like)
  return `Hello ${[name, ...otherNames].join(", ")}`;
}

// ⚠️ PITFALL: arguments object is NOT available in arrow functions!
// const broken = () => console.log(arguments); // ReferenceError!

// --------------------------------------------------------------
// 📌 LEVEL 2: SCOPE & CLOSURES
// 📖 Docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures
// --------------------------------------------------------------

// 1. Lexical Scope — inner functions can read outer variables
const globalVar = "I am global";
function outerScope() {
  const outerVar = "I am outer";
  function innerScope() {
    // Has access to both globalVar and outerVar
    return `${globalVar} | ${outerVar}`;
  }
  return innerScope();
}

// 2. Closures — a function "remembers" its creation environment
function createCounter(start = 0) {
  let count = start; // This is PRIVATE — unreachable from outside
  return {
    increment: () => ++count,
    decrement: () => --count,
    value: () => count,
  };
}
const counter = createCounter(10);
// console.log(counter.increment()); // 11
// console.log(counter.value());     // 11
// console.log(counter.count);       // undefined — it's private!

// ⚠️ PITFALL: Classic closure-in-loop bug!
// var-based loops share ONE binding — use let or a closure factory.
// for (var i = 0; i < 3; i++) {
//   setTimeout(() => console.log(i), 0); // Prints "3, 3, 3" not "0, 1, 2"!
// }

// 3. IIFE — executes immediately, prevents polluting global scope
const result = (function() {
  const privateVar = "Secret";
  return privateVar.toLowerCase();
})(); // result = "secret"

// --------------------------------------------------------------
// 📌 LEVEL 3: CONTEXT (`this`) & BINDING
// 📖 Docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this
// --------------------------------------------------------------

// 1. `this` in regular methods vs arrow functions
const person = {
  name: "Alice",
  regularMethod() {
    return this.name;  // 'this' = person ✅
  },
  arrowMethod: () => {
    // Arrow functions DON'T have their own `this`
    // They capture `this` from the surrounding scope (often undefined/global here)
    return typeof this; // "undefined" in strict mode
  }
};

// 2. Losing `this` when passing as a callback
const isolatedFunc = person.regularMethod;
// isolatedFunc(); // 'this' is undefined/global — NOT person!

// 3. bind(), call(), apply()
function introduce(greeting) {
  return `${greeting}, I'm ${this.name}`;
}
const ctx = { name: "Fabricio" };
const bound   = introduce.bind(ctx, "Hi");    // Returns a bound function
const called  = introduce.call(ctx, "Hey");   // Calls immediately with args
const applied = introduce.apply(ctx, ["Yo"]); // Same, but args in array

// ⚠️ PITFALL: .bind() returns a NEW function — it doesn't modify the original!

// --------------------------------------------------------------
// 📌 LEVEL 4: HIGHER-ORDER FUNCTIONS
// 📖 Docs: https://developer.mozilla.org/en-US/docs/Glossary/First-class_Function
// --------------------------------------------------------------

// A Higher-Order Function (HOF) accepts a function as an argument OR returns one.

// 1. Callbacks
function fetchData(callback) {
  setTimeout(() => callback("Data loaded"), 100);
}

// 2. Currying — transforms multi-arg function into a chain of single-arg functions
const multiply = a => b => a * b;
const double   = multiply(2);   // Partially applied — b => 2 * b
const triple   = multiply(3);
// console.log(double(5));  // 10
// console.log(triple(5)); // 15

// 3. Function Composition — combine small functions into a pipeline
const add5      = x => x + 5;
const multi3    = x => x * 3;
const pipeline  = x => multi3(add5(x));   // Reads right-to-left
// console.log(pipeline(2)); // (2+5)*3 = 21

// General compose utility:
const compose = (...fns) => x => fns.reduceRight((v, f) => f(v), x);

// --------------------------------------------------------------
// 📌 LEVEL 5: ADVANCED CONCEPTS
// 📖 Docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/function*
// --------------------------------------------------------------

// 1. Generator Functions — pauseable functions using `yield`
function* idGenerator() {
  let id = 1;
  while (true) {
    yield id++; // Pauses here and returns the value
  }
}
const ids = idGenerator();
// console.log(ids.next().value); // 1
// console.log(ids.next().value); // 2

// 2. Recursion — a function that calls itself until a base case is reached
function factorial(n) {
  if (n <= 0) return 1; // Base case — ALWAYS required to avoid infinite loop!
  return n * factorial(n - 1);
}
// console.log(factorial(5)); // 120

// 3. Debounce — waits until the user STOPS triggering an event before running
function debounce(fn, delay) {
  let timer;
  return function(...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

// 4. Throttle — runs at most once every N milliseconds
function throttle(fn, limit) {
  let lastCall = 0;
  return function(...args) {
    const now = Date.now();
    if (now - lastCall >= limit) {
      lastCall = now;
      return fn.apply(this, args);
    }
  };
}


// ==============================================================
// ✍️ PRACTICE AREA — Complete each exercise below
// ==============================================================

// ── Exercise 1 ── Closure: memoization
// TASK: Implement memoize(fn) — returns a version of fn that caches
//       results so the same inputs are never computed twice.
// function memoize(fn) { ... }
// const memoFactorial = memoize(factorial);
// Self-check:
// console.log("Ex1:", memoFactorial(5) === 120 ? "✅ PASS" : "❌ FAIL");
// console.log("Ex1 cache hit:", memoFactorial(5) === 120 ? "✅ PASS" : "❌ FAIL");

// ── Exercise 2 ── Currying
// TASK: Write a curried add3(a)(b)(c) function that sums three numbers.
// const add3 = a => b => c => ??;
// Self-check:
// console.log("Ex2:", add3(1)(2)(3) === 6 ? "✅ PASS" : "❌ FAIL");

// ── Exercise 3 ── Fix the `this` context bug
// TASK: Fix the code below so `getName()` correctly returns "Bob"
const obj = {
  name: "Bob",
  getName: function() {
    const inner = function() {
      return this.name; // ⚠️ `this` is wrong here! Fix it.
    };
    return inner();
  }
};
// Self-check:
// console.log("Ex3:", obj.getName() === "Bob" ? "✅ PASS" : "❌ FAIL");

// ── Exercise 4 ── Generator
// TASK: Write a range(start, end, step) generator that yields
//       numbers from `start` to `end` (exclusive) by `step`.
// function* range(start, end, step = 1) { ... }
// Self-check:
// console.log("Ex4:", JSON.stringify([...range(0, 10, 2)]) === "[0,2,4,6,8]" ? "✅ PASS" : "❌ FAIL");

// ── Exercise 5 ── Challenge: implement compose()
// TASK: Implement compose(f, g, h) so that compose(f, g, h)(x) = f(g(h(x)))
// Use it to: trim string → uppercase → add "!" at end
// const composed = compose(s => s + "!", s => s.toUpperCase(), s => s.trim());
// Self-check:
// console.log("Ex5:", composed("  hello  ") === "HELLO!" ? "✅ PASS" : "❌ FAIL");

console.log("▶ Functions file loaded. Complete the exercises above!");
