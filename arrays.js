// ==============================================================
// 🚀 SENIOR DEV JAVASCRIPT ARRAYS MASTER CLASS
// ==============================================================
/*
  HOW TO USE THIS FILE:
  1. Read each concept + example carefully.
  2. Scroll to the PRACTICE AREA at the bottom.
  3. Complete each exercise, then uncomment the self-check below it to verify.
  4. Look for ⚠️ PITFALL warnings — these are interview favourites!
*/

// --------------------------------------------------------------
// 📌 LEVEL 1: CREATION & BASIC MANIPULATION
// 📖 Docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array
// --------------------------------------------------------------

// 1. Array Literals
const arr = [1, 2, 3];

// 2. Array Constructor methods
const emptyArr = new Array(5);        // 5 empty slots (sparse) — NOT [5]!
const fromString = Array.from("Hello"); // ['H', 'e', 'l', 'l', 'o']
const ofNumbers = Array.of(1, 2, 3);   // [1, 2, 3]

// ⚠️ PITFALL: new Array(3) creates [empty x 3], NOT [3]!
// console.log(new Array(3));        // [ <3 empty items> ]
// console.log(new Array(3).length); // 3

// 3. Basic Methods (Mutating — these change the ORIGINAL array)
const stack = [1, 2];
stack.push(3);    // Adds to end: [1, 2, 3]
stack.pop();      // Removes from end: [1, 2]
stack.unshift(0); // Adds to start: [0, 1, 2]
stack.shift();    // Removes from start: [1, 2]

// 4. Length Property Truncation
const numbers = [10, 20, 30, 40];
numbers.length = 2; // Instantly truncates: [10, 20]
// ⚠️ PITFALL: You can shorten arrays just by setting .length!

// --------------------------------------------------------------
// 📌 LEVEL 2: ITERATION & TRANSFORMATION
// 📖 Docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array#instance_methods
// --------------------------------------------------------------

const data = [10, 20, 30];

// 1. for...of — cleanest way to loop
for (const item of data) {
  // console.log(item);
}

// 2. .forEach() — side effects only, returns undefined
data.forEach((val, index) => {
  // console.log(`Index ${index}: ${val}`);
});

// 3. .map() — transforms every element, returns a NEW array
const doubled = data.map(val => val * 2); // [20, 40, 60]

// 4. .filter() — returns a NEW array of passing elements
const over15 = data.filter(val => val > 15); // [20, 30]

// 5. .reduce() — accumulates into a single value
const sum = data.reduce((total, val) => total + val, 0); // 60

// ⚠️ PITFALL: .map() always returns a new array. forEach does NOT.
// Never use .map() purely for side effects — that's what .forEach() is for.

// --------------------------------------------------------------
// 📌 LEVEL 3: SEARCHING & SORTING
// 📖 Docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort
// --------------------------------------------------------------

const users = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
  { id: 3, name: "Charlie" }
];

// 1. .find() — returns the first matching element (or undefined)
const bob = users.find(u => u.name === "Bob"); // { id: 2, name: "Bob" }
const bobIndex = users.findIndex(u => u.name === "Bob"); // 1

// 2. .includes() vs .indexOf()
const primitives = [1, 2, 3];
const hasTwo = primitives.includes(2); // true (handles NaN correctly)
const indexOfTwo = primitives.indexOf(2); // 1

// ⚠️ PITFALL: indexOf uses strict equality. [NaN].indexOf(NaN) === -1 (always false!)
// Use .includes() for modern code.

// 3. .some() & .every()
const hasBob = users.some(u => u.name === "Bob");     // true — at least one matches
const allHaveIds = users.every(u => u.id > 0);        // true — all match

// 4. .sort()
// ⚠️ PITFALL: Default sort converts elements to STRINGS! [10, 2, 30].sort() = [10, 2, 30]
const unsorted = [10, 2, 30];
unsorted.sort((a, b) => a - b); // Correct numeric sort: [2, 10, 30]

// --------------------------------------------------------------
// 📌 LEVEL 4: IMMUTABILITY & SLICING (Modern JS)
// 📖 Docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array#copying_methods_and_mutating_methods
// --------------------------------------------------------------

const letters = ['a', 'b', 'c', 'd'];

// 1. .slice() — Non-mutating, copies a portion
const middle = letters.slice(1, 3); // ['b', 'c']

// 2. .splice() (Mutating) vs .toSpliced() (ES2023, Non-Mutating)
letters.splice(1, 1, 'X');                  // Mutates: ['a', 'X', 'c', 'd']
const newLetters = letters.toSpliced(1, 1, 'Y'); // Returns new array, original unchanged

// 3. Spread Operator
const combined = [...letters, ...middle]; // Combines arrays

// 4. .flat() & .flatMap()
const nested = [1, [2, [3]]];
const flat1 = nested.flat();    // [1, 2, [3]]
const flat2 = nested.flat(2);   // [1, 2, 3]

// 5. .with() (ES2023) — Safely replace element at index, non-mutating
const updatedLetters = letters.with(0, 'Z'); // ['Z', 'X', 'c', 'd']

// --------------------------------------------------------------
// 📌 LEVEL 5: ADVANCED CONCEPTS
// 📖 Docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Indexed_collections#sparse_arrays
// --------------------------------------------------------------

// 1. Sparse Arrays — have "holes"
const sparse = [1, , , 4]; // .map() and .forEach() SKIP the holes
// ⚠️ PITFALL: sparse.length === 4, but index 1 and 2 are empty!

// 2. Array-like Objects (e.g., DOM NodeLists)
// const nodesArray = Array.from(document.querySelectorAll('div'));

// 3. Typed Arrays — for raw binary data (WebGL, WebAssembly)
const buffer = new Int8Array([10, 20, 30]);


// ==============================================================
// ✍️ PRACTICE AREA — Complete each exercise below
// ==============================================================

// ── Exercise 1 ── .map() + .filter() chain
// TASK: Given the array below, return only the EVEN numbers, each multiplied by 10.
// Expected result: [20, 40, 60]
const nums = [1, 2, 3, 4, 5, 6];
// const result1 = nums.filter(??).map(??);
// Self-check (uncomment to verify):
// console.log("Ex1:", JSON.stringify(result1) === "[20,40,60]" ? "✅ PASS" : "❌ FAIL — got: " + result1);

// ── Exercise 2 ── .reduce()
// TASK: Use .reduce() to count how many times each word appears.
// Expected: { hello: 2, world: 1, js: 1 }
const words = ["hello", "world", "hello", "js"];
// const wordCount = words.reduce((acc, word) => { ... }, {});
// Self-check:
// console.log("Ex2:", JSON.stringify(wordCount));

// ── Exercise 3 ── Sort by property
// TASK: Sort the products array by price ASCENDING.
const products = [
  { name: "Laptop", price: 999 },
  { name: "Mouse", price: 25 },
  { name: "Monitor", price: 350 }
];
// const sortedProducts = products.sort(??);
// Self-check:
// console.log("Ex3:", sortedProducts.map(p => p.name)); // ["Mouse", "Monitor", "Laptop"]

// ── Exercise 4 ── Flatten & deduplicate
// TASK: Flatten the nested array, then remove duplicates.
// Expected: [1, 2, 3, 4, 5]
const messy = [[1, 2], [2, 3], [4, 5]];
// const clean = [...new Set(messy.flat())];
// Self-check:
// console.log("Ex4:", JSON.stringify(clean) === "[1,2,3,4,5]" ? "✅ PASS" : "❌ FAIL — got: " + clean);

// ── Exercise 5 ── Challenge: implement your own .map()
// TASK: Write a myMap(array, fn) function WITHOUT using the built-in .map()
// function myMap(array, fn) { ... }
// Self-check:
// console.log("Ex5:", JSON.stringify(myMap([1,2,3], x => x * 2)) === "[2,4,6]" ? "✅ PASS" : "❌ FAIL");

console.log("▶ Arrays file loaded. Complete the exercises above!");
