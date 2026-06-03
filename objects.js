// ==============================================================
// 🚀 SENIOR DEV JAVASCRIPT OBJECTS MASTER CLASS
// ==============================================================
/*
  HOW TO USE THIS FILE:
  1. Read each concept + example carefully.
  2. Scroll to the PRACTICE AREA at the bottom.
  3. Complete each exercise, then uncomment the self-check to verify.
  4. Look for ⚠️ PITFALL warnings — these are interview favourites!
*/

// --------------------------------------------------------------
// 📌 LEVEL 1: CREATION & INITIALIZATION
// 📖 Docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects
// --------------------------------------------------------------

// 1. Object Literals — simplest and most common
const objLiteral = { name: "Fabricio", role: "Developer" };

// 2. Object.create() — prototype-based inheritance without classes
const animalPrototype = { makesSound: true };
const dog = Object.create(animalPrototype);
dog.bark = true;
// dog inherits 'makesSound', but has its own 'bark' property.
// console.log(dog.makesSound); // true (from prototype)
// console.log(dog.hasOwnProperty("makesSound")); // false — it's inherited!

// 3. Constructor Functions (pre-ES6 pattern)
function Person(name) {
  this.name = name;
}


const person1 = new Person("Fabricio");

// 4. ES6 Classes — syntactic sugar over constructor functions
class Developer {
  constructor(name) {
    this.name = name;
  }
}
const dev = new Developer("Fabricio");

// ⚠️ PITFALL: Forgetting `new` when calling a constructor function sets `this`
// to the global object (or causes an error in strict mode)!

// --------------------------------------------------------------
// 📌 LEVEL 2: PROPERTIES & METHODS
// 📖 Docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/defineProperty
// --------------------------------------------------------------

const user = { name: "Alice", age: 30 };

// 1. Dot vs Bracket Notation
user.location = "UK";                       // Dot — standard
user["favorite language"] = "JavaScript";  // Bracket — required for spaces/variables

// 2. Property Descriptors — control mutability/visibility
Object.defineProperty(user, 'id', {
  value: 12345,
  writable: false,     // Cannot be changed
  enumerable: false,   // Won't show in for...in or Object.keys()
  configurable: false  // Cannot be deleted
});

// 3. Getters and Setters — intercept reads/writes
const bankAccount = {
  _balance: 100,
  get balance() {
    return `$${this._balance}`;
  },
  set balance(amount) {
    if (amount < 0) throw new Error("Cannot have negative balance");
    this._balance = amount;
  }
};
// bankAccount.balance = 200;  // calls the setter
// console.log(bankAccount.balance); // "$200" — calls the getter

// 4. Optional Chaining — safely access nested properties
const maybeCity = user?.address?.city; // undefined, NOT an error

// ⚠️ PITFALL: user.address.city would throw TypeError if 'address' is undefined.

// --------------------------------------------------------------
// 📌 LEVEL 3: ITERATION & MANIPULATION
// 📖 Docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object#static_methods
// --------------------------------------------------------------

const scores = { math: 90, physics: 85, english: 92 };

// 1. Object.keys(), .values(), .entries()
const keys    = Object.keys(scores);    // ['math', 'physics', 'english']
const values  = Object.values(scores);  // [90, 85, 92]
const entries = Object.entries(scores); // [['math', 90], ['physics', 85], ...]

// 2. for...in loop — iterates enumerable keys (including inherited ones!)
for (const key in scores) {
  // console.log(`${key}: ${scores[key]}`);
}
// ⚠️ PITFALL: for...in also iterates INHERITED properties. Always use
// hasOwnProperty() or prefer Object.keys() for own properties only.

// 3. Object.assign() vs Spread — copying objects
const copy1 = Object.assign({}, scores);
const copy2 = { ...scores }; // Cleaner. Both are SHALLOW copies.
// ⚠️ PITFALL: Neither handles nested objects! They copy references, not values.

// 4. Object Destructuring — extract properties into variables
const { math, english } = scores;
// With renaming: const { math: mathScore } = scores; — mathScore is 90

// 5. Object.fromEntries() — the reverse of Object.entries()
const doubled = Object.fromEntries(entries.map(([k, v]) => [k, v * 2]));
// { math: 180, physics: 170, english: 184 }

// --------------------------------------------------------------
// 📌 LEVEL 4: PROTOTYPES & INHERITANCE
// 📖 Docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Inheritance_and_the_prototype_chain
// --------------------------------------------------------------

// 1. The Prototype Chain
// Every object has a hidden [[Prototype]].
// If a property is not found on the object, JS looks up the chain.
// console.log({}.__proto__ === Object.prototype); // true
// console.log(Object.prototype.__proto__);         // null — end of chain

// 2. `this` context
const car = {
  brand: "Toyota",
  start() {
    return `${this.brand} is starting`; // 'this' = car
  }
};

// 3. bind(), call(), and apply() — manually set `this`
function sayHello() {
  return `Hello, I am ${this.name}`;
}
const context = { name: "Fabricio" };
const boundFunction  = sayHello.bind(context);    // Returns a new function
const calledResult   = sayHello.call(context);    // Calls immediately
const appliedResult  = sayHello.apply(context);   // Same, but args as array

// ⚠️ PITFALL: Arrow functions ignore .bind()/.call()/.apply() — they always
// use the `this` from their surrounding lexical scope!

// --------------------------------------------------------------
// 📌 LEVEL 5: ADVANCED OBJECT FEATURES
// 📖 Docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy
// --------------------------------------------------------------

const config = { apiEndpoint: "https://api.example.com", timeout: 5000 };

// 1. Object.freeze() vs Object.seal()
Object.freeze(config);         // Fully locked — no changes, additions, or deletions
const userProfile = { username: "fabschaves" };
Object.seal(userProfile);      // Can CHANGE existing, but can't ADD or DELETE
// ⚠️ PITFALL: Both are SHALLOW — nested objects inside are still mutable!

// 2. Map vs Objects as key-value stores
// Map allows any type as a key (objects, functions, etc.)
const cache = new Map();
cache.set(userProfile, "Saved Data"); // Object used as a key!
// console.log(cache.get(userProfile)); // "Saved Data"

// 3. Proxies — intercept fundamental object operations
const target = {};
const proxy = new Proxy(target, {
  get(obj, prop) {
    return prop in obj ? obj[prop] : "Property does not exist!";
  },
  set(obj, prop, value) {
    if (typeof value !== "number") throw new TypeError("Only numbers allowed!");
    obj[prop] = value;
    return true;
  }
});
// proxy.score = 42;
// console.log(proxy.score);  // 42
// console.log(proxy.magic);  // "Property does not exist!"


// ==============================================================
// ✍️ PRACTICE AREA — Complete each exercise below
// ==============================================================

// ── Exercise 1 ── Destructuring with renaming & defaults
// TASK: Destructure `config` below. Rename `host` → `apiHost`.
//       Provide a default for `port` (3000) since it's missing.
const serverConfig = { host: "localhost", protocol: "https" };
// const { host: ??, port: ?? = ?? } = serverConfig;
// Self-check:
// console.log("Ex1:", apiHost === "localhost" && port === 3000 ? "✅ PASS" : "❌ FAIL");

// ── Exercise 2 ── Deep clone without mutation
// TASK: Create a true deep copy of `original` so that changing `copy`
//       does NOT affect `original`. Hint: JSON or structuredClone()
const original = { user: { name: "Alice", scores: [90, 80] } };
// const copy = ??;
// copy.user.name = "Bob";
// Self-check:
// console.log("Ex2:", original.user.name === "Alice" ? "✅ PASS" : "❌ FAIL — shallow copy used!");

// ── Exercise 3 ── Object transformation
// TASK: Use Object.entries() + reduce() to invert the object
//       (swap keys and values). Expected: { "90": "math", "85": "physics", "92": "english" }
const toInvert = { math: 90, physics: 85, english: 92 };
// const inverted = Object.entries(toInvert).reduce(??);
// Self-check:
// console.log("Ex3:", JSON.stringify(inverted));

// ── Exercise 4 ── Getter/Setter
// TASK: Create an object `circle` with a `radius` property and a getter `area`
//       that computes Math.PI * radius ** 2. No extra property should be stored.
// const circle = { radius: 5, get area() { ... } };
// Self-check:
// console.log("Ex4:", Math.abs(circle.area - 78.53) < 0.1 ? "✅ PASS" : "❌ FAIL");

// ── Exercise 5 ── Challenge: implement your own Object.groupBy polyfill
// TASK: Write groupBy(array, keyFn) that groups array items by a key function.
// groupBy([1,2,3,4,5], x => x % 2 === 0 ? "even" : "odd")
// → { odd: [1,3,5], even: [2,4] }
// function groupBy(array, keyFn) { ... }
// Self-check:
// const grouped = groupBy([1,2,3,4,5], x => x % 2 === 0 ? "even" : "odd");
// console.log("Ex5:", grouped.odd.length === 3 && grouped.even.length === 2 ? "✅ PASS" : "❌ FAIL");

console.log("▶ Objects file loaded. Complete the exercises above!");