// ==============================================================
// 🚀 SENIOR DEV JAVASCRIPT ASYNC MASTER CLASS
// ==============================================================
/*
  HOW TO USE THIS FILE:
  1. Read each concept + example carefully.
  2. Scroll to the PRACTICE AREA at the bottom.
  3. Complete each exercise, then uncomment the self-check to verify.
  4. Look for ⚠️ PITFALL warnings — these are interview favourites!
  TIP: Run this file with `node async.js` to see output in real time.
*/

// --------------------------------------------------------------
// 📌 LEVEL 1: CALLBACKS & TIMERS
// 📖 Docs: https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Asynchronous/Introducing
// --------------------------------------------------------------

// 1. setTimeout — runs ONCE after a delay
// setTimeout(() => console.log("After 1 second"), 1000);

// 2. Callback Hell (the old problem that Promises solved)
// When async operations depend on each other, callbacks get deeply nested.
/*
getData(function(a) {
  getMoreData(a, function(b) {
    getEvenMoreData(b, function(c) {
      console.log(c); // Hard to read, debug, and handle errors!
    });
  });
});
*/

// ⚠️ PITFALL: Errors in nested callbacks must be handled at EVERY level.
// Forget one and your app crashes silently!

// --------------------------------------------------------------
// 📌 LEVEL 2: PROMISES
// 📖 Docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises
// --------------------------------------------------------------

// 1. Creating Promises
// A Promise is in one of 3 states: pending → fulfilled OR rejected
const myPromise = new Promise((resolve, reject) => {
  const success = true;
  if (success) {
    resolve("Operation successful!");
  } else {
    reject(new Error("Operation failed!"));
  }
});

// 2. Consuming with .then()/.catch()/.finally()
myPromise
  .then(result  => { /* console.log("Success:", result); */ })
  .catch(error  => { /* console.error("Error:", error); */ })
  .finally(()   => { /* Runs always — cleanup code goes here */ });

// 3. Promise chaining — each .then() returns a new Promise
// fetch("https://api.example.com/user")
//   .then(response => response.json())     // Step 1: parse JSON
//   .then(data => data.name)               // Step 2: extract field
//   .then(name => console.log(name));      // Step 3: use value

// ⚠️ PITFALL: Forgetting to RETURN inside .then() breaks the chain!
// .then(response => { response.json() }) — missing return! Next .then gets undefined.
// .then(response => response.json())     — correct!

// --------------------------------------------------------------
// 📌 LEVEL 3: ASYNC / AWAIT (Modern Standard)
// 📖 Docs: https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Asynchronous/Promises
// --------------------------------------------------------------

// 1. `async` keyword — makes a function ALWAYS return a Promise
async function fetchUser() {
  return "Alice"; // Auto-wrapped: Promise.resolve("Alice")
}

// 2. `await` — pauses execution until the Promise settles
async function getUserData() {
  try {
    // const response = await fetch("https://api.example.com/user");
    // const data     = await response.json();
    // return data;
    return "Data loaded";
  } catch (error) {
    // Catches BOTH synchronous errors AND rejected Promises!
    console.error("Fetch failed:", error);
    throw error; // Re-throw if you want the caller to handle it
  }
}

// ⚠️ PITFALL: You can only use `await` inside an `async` function!
// `await` at the top level requires ESM (type: "module" in package.json).

// ⚠️ PITFALL: await is SEQUENTIAL by default!
// async function sequential() {
//   const a = await fetchA(); // 1 second
//   const b = await fetchB(); // 1 more second = 2 seconds total!
//   // Use Promise.all for parallel execution instead.
// }

// --------------------------------------------------------------
// 📌 LEVEL 4: CONCURRENCY & ORCHESTRATION
// 📖 Docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise#static_methods
// --------------------------------------------------------------

const p1    = Promise.resolve(10);
const p2    = Promise.resolve(20);
const pFail = Promise.reject(new Error("Something broke!"));

async function runConcurrency() {
  // 1. Promise.all() — runs in parallel, FAILS FAST if ANY rejects
  // const [a, b] = await Promise.all([p1, p2]); // [10, 20]
  // const broken = await Promise.all([p1, pFail]); // Throws! Use allSettled if you need partial results

  // 2. Promise.allSettled() — runs in parallel, waits for ALL, never throws
  // const results = await Promise.allSettled([p1, p2, pFail]);
  // results → [ {status:"fulfilled", value:10}, {status:"fulfilled", value:20}, {status:"rejected", reason: Error} ]

  // 3. Promise.race() — returns the FIRST settled (success OR failure)
  // const first = await Promise.race([p1, p2]); // 10 (whichever resolves first)

  // 4. Promise.any() — returns the FIRST SUCCESSFUL promise (ignores rejections)
  // const winner = await Promise.any([pFail, p1, p2]); // 10
}

// ⚠️ PITFALL: Promise.any() throws AggregateError if ALL promises reject!

// --------------------------------------------------------------
// 📌 LEVEL 5: THE EVENT LOOP & ADVANCED
// 📖 Docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Event_loop
// --------------------------------------------------------------

// 1. Call Stack — synchronous code executes here first
// 2. Microtask Queue — Promise callbacks (.then, await continuations)
// 3. Task Queue (Macrotasks) — setTimeout, setInterval, I/O callbacks

// Priority: Call Stack → Microtasks (all of them!) → ONE Macrotask → repeat

console.log("1. Sync — runs immediately");

setTimeout(() => {
  console.log("4. Macrotask (setTimeout 0ms — runs last)");
}, 0);

Promise.resolve().then(() => {
  console.log("3. Microtask (Promise) — runs before any macrotask");
});

console.log("2. Sync — also runs immediately");

// Expected output order: 1, 2, 3, 4
// Why? Sync runs first → Microtasks flush completely → Then macrotask runs.

// ⚠️ PITFALL: Even setTimeout(fn, 0) runs AFTER all pending Promise callbacks!


// ==============================================================
// ✍️ PRACTICE AREA — Complete each exercise below
// ==============================================================

// ── Exercise 1 ── Basic Promise creation
// TASK: Write a delay(ms) function that returns a Promise which resolves
//       after `ms` milliseconds. This is the building block for many patterns!
// function delay(ms) { return new Promise(??); }
// Self-check (run it):
// delay(100).then(() => console.log("Ex1: ✅ delay works!"));

// ── Exercise 2 ── Convert callback → Promise
// TASK: Wrap the callback-based function below using a Promise.
function callbackFn(value, callback) {
  setTimeout(() => {
    if (value > 0) callback(null, value * 2);
    else callback(new Error("Value must be positive"));
  }, 50);
}
// function promisified(value) {
//   return new Promise((resolve, reject) => {
//     callbackFn(value, (err, result) => { err ? reject(err) : resolve(result); });
//   });
// }
// Self-check:
// promisified(5).then(r => console.log("Ex2:", r === 10 ? "✅ PASS" : "❌ FAIL"));
// promisified(-1).catch(e => console.log("Ex2 error:", e.message));

// ── Exercise 3 ── async/await with error handling
// TASK: Write an async function `fetchWithFallback(url, fallbackValue)` that:
//   - fetches the URL
//   - returns the JSON body if successful
//   - returns `fallbackValue` if the fetch fails (don't throw!)
// async function fetchWithFallback(url, fallbackValue) { ... }

// ── Exercise 4 ── Promise.all() with parallel fetching
// TASK: Given an array of IDs, fetch all users in PARALLEL (not sequentially).
//       Return an array of user objects. Hint: map → Promise.all
// async function fetchUsers(ids) {
//   return Promise.all(ids.map(id => fetch(`https://jsonplaceholder.typicode.com/users/${id}`).then(r => r.json())));
// }
// Self-check (live fetch!):
// fetchUsers([1, 2]).then(users => console.log("Ex4:", users.map(u => u.name)));

// ── Exercise 5 ── Challenge: implement a retryable fetch
// TASK: Write retry(asyncFn, maxRetries) that calls asyncFn up to `maxRetries`
//       times if it fails. Return the result on first success, or throw after all retries.
// async function retry(asyncFn, maxRetries) { ... }
// Self-check:
// let calls = 0;
// const flaky = () => new Promise((res, rej) => ++calls < 3 ? rej(new Error("fail")) : res("ok"));
// retry(flaky, 3).then(r => console.log("Ex5:", r === "ok" && calls === 3 ? "✅ PASS" : "❌ FAIL"));

console.log("▶ Async file loaded. Complete the exercises above!");
