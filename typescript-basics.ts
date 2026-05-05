// ==============================================================
// 🚀 SENIOR DEV TYPESCRIPT BASICS MASTER CLASS
// ==============================================================
export {}; // Makes this file a module — isolates scope!

/*
  HOW TO USE THIS FILE:
  1. Read each concept + example carefully.
  2. Scroll to the PRACTICE AREA at the bottom.
  3. Complete each exercise, then uncomment the self-check to verify.
  4. Run with: npx ts-node typescript-basics.ts  (or use your IDE)
  5. Look for ⚠️ PITFALL warnings — these are interview favourites!
*/

// --------------------------------------------------------------
// 📌 LEVEL 1: PRIMITIVES & BASIC TYPES
// 📖 Docs: https://www.typescriptlang.org/docs/handbook/2/everyday-types.html
// --------------------------------------------------------------

// 1. Primitives — TS infers types, but explicit annotations document intent
const username: string  = "Fabricio";
const age: number       = 30;
const isActive: boolean = true;

// 2. Arrays & Tuples
const skills: string[]         = ["JS", "TS", "React"];
const point: [number, number]  = [10, 20];   // Exact length and types!
const entry: [string, number]  = ["ID", 42]; // Tuple — order matters

// 3. any vs unknown (the key difference for type safety)
let anything: any = "hello";
anything.fakeMethod(); // 'any' disables ALL checking — avoid it!

let safeUnknown: unknown = "hello";
// safeUnknown.toUpperCase(); // Error! Must narrow the type first:
if (typeof safeUnknown === "string") {
  console.log(safeUnknown.toUpperCase()); // Now TS knows it's a string ✅
}

// ⚠️ PITFALL: Using `any` defeats the whole purpose of TypeScript!
// Always prefer `unknown` for values whose type you're unsure about.

// 4. Type Aliases vs Interfaces — both define shapes, but have key differences
// - `type` can represent unions, primitives, and computed types
// - `interface` is extendable and better for OOP-style contracts
type ID = string | number;          // Type alias: can be a union!
// interface would only allow object shapes.

// --------------------------------------------------------------
// 📌 LEVEL 2: OBJECTS & INTERFACES
// 📖 Docs: https://www.typescriptlang.org/docs/handbook/2/objects.html
// --------------------------------------------------------------

// 1. Interfaces — the standard way to define object shapes
interface User {
  readonly id: number;  // readonly = cannot be changed after creation
  name: string;
  email?: string;       // ? = optional property
}

const u1: User = { id: 1, name: "Alice" };
// u1.id = 2; // ❌ Error: Cannot assign to 'id' — it's read-only!

// 2. Extending Interfaces
interface Admin extends User {
  permissions: string[];
}

// 3. Index Signatures — for objects with dynamic keys
interface ConfigMap {
  [key: string]: string | boolean;
}
const config: ConfigMap = { theme: "dark", isAdmin: true };

// ⚠️ PITFALL: Index signatures allow ANY string key, which reduces safety.
// Prefer explicit properties where possible. Use Record<K, V> instead.

// --------------------------------------------------------------
// 📌 LEVEL 3: FUNCTIONS
// 📖 Docs: https://www.typescriptlang.org/docs/handbook/2/functions.html
// --------------------------------------------------------------

// 1. Function signatures — annotate parameters AND return types
function greet(name: string): string {
  return `Hello, ${name}`;
}

// 2. Type alias for function shapes
type MathOperation = (a: number, b: number) => number;
const addFn: MathOperation = (a, b) => a + b;
const sub:   MathOperation = (a, b) => a - b;

// 3. Optional and default parameters
function createUser(name: string, role: string = "user", age?: number): User {
  return { id: Date.now(), name };
}

// 4. void vs never
// void:  Function completes normally but returns nothing
// never: Function NEVER completes (throws or loops forever)
function logMessage(msg: string): void {
  console.log(msg);
}
function throwError(msg: string): never {
  throw new Error(msg); // TS knows this never returns
}

// ⚠️ PITFALL: Don't confuse `void` and `undefined`.
// A function with `void` return type CAN return undefined, but
// callers are not supposed to use the return value.

// --------------------------------------------------------------
// 📌 LEVEL 4: UNIONS & INTERSECTIONS
// 📖 Docs: https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types
// --------------------------------------------------------------

// 1. Union Types (|) — value can be ONE of several types
type StringOrNumber = string | number;
function printId(id: StringOrNumber) {
  console.log(`ID: ${id}`);
}

// 2. Literal Types — restrict to exact values
type Theme       = "light" | "dark" | "system";
type HttpMethod  = "GET" | "POST" | "PUT" | "DELETE";
const myTheme: Theme = "dark"; // Only these 3 values are valid!

// 3. Intersection Types (&) — value must satisfy ALL types
interface HasName { name: string; }
interface HasAge  { age: number; }
type PersonInfo = HasName & HasAge; // Must have BOTH name AND age

const pInfo: PersonInfo = { name: "Alice", age: 30 }; // ✅

// ⚠️ PITFALL: If you intersect incompatible property types (e.g., { a: string } & { a: number })
// the result type for that property is `never` — nothing can satisfy it!

// --------------------------------------------------------------
// 📌 LEVEL 5: NARROWING & TYPE GUARDS
// 📖 Docs: https://www.typescriptlang.org/docs/handbook/2/narrowing.html
// --------------------------------------------------------------

// 1. typeof guard
function processData(data: string | number) {
  if (typeof data === "string") {
    return data.toUpperCase(); // TS knows it's a string here
  }
  return data.toFixed(2);     // TS knows it's a number here
}

// 2. instanceof guard — for class instances
function formatDate(input: string | Date): string {
  if (input instanceof Date) {
    return input.toISOString(); // TS narrows to Date
  }
  return new Date(input).toISOString();
}

// 3. in operator guard — check for property existence
interface Fish { swim: () => void; }
interface Bird { fly: () => void; }
function move(animal: Fish | Bird) {
  if ("swim" in animal) {
    animal.swim(); // TS narrows to Fish
  } else {
    animal.fly();  // TS narrows to Bird
  }
}

// 4. Custom Type Predicates — reusable type guards
function isString(value: unknown): value is string {
  return typeof value === "string";
}
// Now TS trusts your guard everywhere you use isString(x)


// ==============================================================
// ✍️ PRACTICE AREA — Complete each exercise below
// ==============================================================

// ── Exercise 1 ── Interfaces & Optional Properties
// TASK: Define a `Product` interface with:
//   - `id` (readonly number), `name` (string), `price` (number),
//     `description` (optional string), `category` (literal: "electronics" | "clothing" | "food")
// Then create a valid Product object.
// interface Product { ... }
// const laptop: Product = { ... };
// Self-check:
// console.log("Ex1:", laptop.id && laptop.name && laptop.category ? "✅ PASS" : "❌ FAIL");

// ── Exercise 2 ── Function overloads
// TASK: Type the `format` function so that:
//   - When called with a `string`, it returns a string (trimmed + lowercased)
//   - When called with a `number`, it returns a string (fixed to 2 decimals)
// function format(input: string): string;
// function format(input: number): string;
// function format(input: string | number): string { ... }
// Self-check:
// console.log("Ex2a:", format("  HELLO  ") === "hello" ? "✅ PASS" : "❌ FAIL");
// console.log("Ex2b:", format(3.14159) === "3.14" ? "✅ PASS" : "❌ FAIL");

// ── Exercise 3 ── Union + Narrowing
// TASK: Write `describeValue(val: string | number | boolean): string` that:
//   - For string: returns "string of length N"
//   - For number: returns "number, odd/even"
//   - For boolean: returns "boolean: true/false"
// function describeValue(val: string | number | boolean): string { ... }
// Self-check:
// console.log("Ex3a:", describeValue("hello") === "string of length 5" ? "✅ PASS" : "❌ FAIL");
// console.log("Ex3b:", describeValue(4) === "number, even" ? "✅ PASS" : "❌ FAIL");
// console.log("Ex3c:", describeValue(true) === "boolean: true" ? "✅ PASS" : "❌ FAIL");

// ── Exercise 4 ── Custom Type Guard
// TASK: Write a type guard `isUser(obj: unknown): obj is User`
//       that validates an unknown value is a valid User object.
// function isUser(obj: unknown): obj is User { ... }
// Self-check:
// console.log("Ex4:", isUser({ id: 1, name: "Alice" }) ? "✅ PASS" : "❌ FAIL");
// console.log("Ex4:", isUser({ name: "Alice" }) === false ? "✅ PASS" : "❌ FAIL (missing id)");

// ── Exercise 5 ── Challenge: Build a type-safe event emitter
// TASK: Create a simple `EventEmitter<T>` class where T is a map of event names
//       to their payload types. The `on()` and `emit()` methods must be fully type-safe.
// type EventMap = { click: { x: number; y: number }; keydown: { key: string } };
// class EventEmitter<T extends Record<string, unknown>> { ... }
// const emitter = new EventEmitter<EventMap>();
// emitter.on("click", (e) => console.log(e.x, e.y)); // ✅ e is {x: number, y: number}
// emitter.emit("click", { x: 10, y: 20 }); // ✅
// emitter.emit("click", { key: "a" }); // ❌ Type error!

console.log("▶ TypeScript Basics file loaded. Complete the exercises above!");
