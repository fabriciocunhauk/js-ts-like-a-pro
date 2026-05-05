// ==============================================================
// 🚀 SENIOR DEV TYPESCRIPT ADVANCED MASTER CLASS
// ==============================================================
export {}; // Makes this file a module — isolates scope!

/*
  HOW TO USE THIS FILE:
  1. Read each concept + example carefully.
  2. Scroll to the PRACTICE AREA at the bottom.
  3. Complete each exercise, then uncomment the self-check to verify.
  4. Run with: npx ts-node typescript-advanced.ts  (or use your IDE)
  5. Look for ⚠️ PITFALL warnings — these are interview favourites!
  PREREQ: Complete typescript-basics.ts first!
*/

// --------------------------------------------------------------
// 📌 LEVEL 1: ENUMS & ASSERTIONS
// 📖 Docs: https://www.typescriptlang.org/docs/handbook/enums.html
// --------------------------------------------------------------

// 1. String Enums — preferred over numeric, values are self-documenting
enum Status {
  Pending  = "PENDING",
  Approved = "APPROVED",
  Rejected = "REJECTED"
}
const currStatus = Status.Pending; // Type is `Status`, value is "PENDING"

// ⚠️ PITFALL: Prefer `const enum` or union literal types over regular enums
// in many modern codebases — regular enums compile to runtime objects (extra bundle cost).
// Modern alternative: type Status = "PENDING" | "APPROVED" | "REJECTED";

// 2. Type Assertions (`as`) — tell TS "I know better than you"
// Only use when you have information TS can't infer.
// const canvas = document.getElementById("main") as HTMLCanvasElement;
// const ctx    = canvas.getContext("2d"); // TS now knows it's a canvas

// 3. Non-null Assertion (`!`) — assert that value is NOT null/undefined
// canvas!.getContext("2d"); // Use sparingly — you're bypassing safety!

// ⚠️ PITFALL: `as` doesn't validate at runtime — it's purely compile-time!
// Casting a string to a number with `as` won't actually convert it.

// --------------------------------------------------------------
// 📌 LEVEL 2: GENERICS
// 📖 Docs: https://www.typescriptlang.org/docs/handbook/2/generics.html
// --------------------------------------------------------------

// 1. Basic Generics — `<T>` is a placeholder filled in at call site
function wrapInArray<T>(value: T): T[] {
  return [value];
}
const stringArr = wrapInArray<string>("hello"); // string[]
const numArr    = wrapInArray(100);             // TS infers number[]

// 2. Multiple Type Parameters
function pair<A, B>(first: A, second: B): [A, B] {
  return [first, second];
}
const p = pair("id", 42); // [string, number]

// 3. Generic Constraints — restrict what T can be
function logLength<T extends { length: number }>(item: T): void {
  console.log(item.length);
}
logLength("hello");   // OK — strings have length
logLength([1, 2, 3]); // OK — arrays have length
// logLength(100);    // ❌ Error — numbers don't have length

// 4. Generic Interfaces — reusable response wrapper pattern
interface ApiResponse<T> {
  data: T;
  status: number;
  message: string;
}
type UserResponse  = ApiResponse<{ name: string; email: string }>;
type NumbersResponse = ApiResponse<number[]>;

// ⚠️ PITFALL: Don't over-generify! If a function only ever works with strings,
// just type it as `string`. Generics shine when truly reusable.

// --------------------------------------------------------------
// 📌 LEVEL 3: UTILITY TYPES (Built-in Type Magic)
// 📖 Docs: https://www.typescriptlang.org/docs/handbook/utility-types.html
// --------------------------------------------------------------

interface Todo {
  title: string;
  description: string;
  completed: boolean;
  createdAt: Date;
}

// 1. Partial<T> — makes ALL properties optional (great for update payloads)
type UpdateTodo = Partial<Todo>;
const patch: UpdateTodo = { completed: true }; // Only update one field!

// 2. Required<T> — opposite of Partial: makes ALL properties required
type FullTodo = Required<Todo>;

// 3. Readonly<T> — prevents mutation after creation
const frozenTodo: Readonly<Todo> = {
  title: "Learn TS", description: "...", completed: false, createdAt: new Date()
};
// frozenTodo.completed = true; // ❌ Error: read-only!

// 4. Pick<T, K> & Omit<T, K>
type TodoPreview     = Pick<Todo, "title" | "completed">; // Only these two fields
type TodoWithoutDesc = Omit<Todo, "description">;         // Everything EXCEPT description

// 5. Record<K, V> — object with specific keys and value types
type Role = "admin" | "user" | "guest";
const roleDescriptions: Record<Role, string> = {
  admin: "Full access",
  user:  "Standard access",
  guest: "Read-only access"
};

// 6. NonNullable<T> — removes null and undefined from a type
type MaybeString = string | null | undefined;
type DefinitelyString = NonNullable<MaybeString>; // string

// 7. ReturnType<T> & Parameters<T> — introspect function types
function createPerson(name: string, age: number) {
  return { name, age };
}
type PersonObj    = ReturnType<typeof createPerson>;   // { name: string, age: number }
type PersonParams = Parameters<typeof createPerson>;   // [string, number]

// ⚠️ PITFALL: Don't manually recreate what Utility Types already do!
// If you find yourself writing `{ [K in keyof T]?: T[K] }`, just use `Partial<T>`.

// --------------------------------------------------------------
// 📌 LEVEL 4: MAPPED TYPES
// 📖 Docs: https://www.typescriptlang.org/docs/handbook/2/mapped-types.html
// --------------------------------------------------------------

// 1. Basic Mapped Type — loop over keys to transform a type
type Nullable<T> = {
  [Key in keyof T]: T[Key] | null; // Make every property nullable
};
type NullableTodo = Nullable<Todo>;

// 2. Modifiers in Mapped Types (+/- readonly/?)
type Mutable<T> = {
  -readonly [Key in keyof T]: T[Key]; // Remove readonly from all properties
};
type WritableTodo = Mutable<Readonly<Todo>>;

// 3. Key Remapping with Template Literals
// Dynamically rename keys using backtick syntax
type Getters<T> = {
  [Key in keyof T as `get${Capitalize<string & Key>}`]: () => T[Key];
};
type TodoGetters = Getters<Pick<Todo, "title" | "completed">>;
// Result: { getTitle: () => string; getCompleted: () => boolean }

// ⚠️ PITFALL: `string & Key` is needed because `keyof T` can be string | number | symbol.
// We need to constrain it to just `string` for template literals.

// --------------------------------------------------------------
// 📌 LEVEL 5: CONDITIONAL TYPES & INFER
// 📖 Docs: https://www.typescriptlang.org/docs/handbook/2/conditional-types.html
// --------------------------------------------------------------

// 1. Conditional Types — type-level if/else
// `T extends U ? TrueType : FalseType`
type IsArray<T>    = T extends any[] ? "yes" : "no";
type IsString<T>   = T extends string ? "yes" : "no";

type Test1 = IsArray<string[]>; // "yes"
type Test2 = IsArray<number>;   // "no"
type Test3 = IsString<"hello">; // "yes"

// 2. The `infer` keyword — extract a type from inside another type
// "If T is an Array of SOMETHING, give me that SOMETHING"
type UnboxArray<T> = T extends Array<infer ElementType> ? ElementType : T;
type StrItem = UnboxArray<string[]>; // string
type NumItem = UnboxArray<number>;   // number (not an array, returns as-is)

// 3. A real-world infer pattern — extract Promise resolve type
type Awaited_<T> = T extends Promise<infer Resolved> ? Resolved : T;
type StrResolved = Awaited_<Promise<string>>; // string
// Note: TS 4.5+ has a built-in Awaited<T> utility type!

// 4. Distributive Conditional Types
// When T is a union, conditionals distribute over each member
type ToArray<T>   = T extends any ? T[] : never;
type StrOrNumArr  = ToArray<string | number>; // string[] | number[]


// ==============================================================
// ✍️ PRACTICE AREA — Complete each exercise below
// ==============================================================

// ── Exercise 1 ── Generics: identity function + inference
// TASK: Write a generic `identity<T>(value: T): T` function.
//       Then use it with a string, number, and a Todo object.
//       The type should be inferred automatically each time.
// function identity<T>(value: T): T { ... }
// Self-check (TS compile-time — hover to verify inferred types):
// const s = identity("hello");   // should be string, NOT any
// const n = identity(42);         // should be number
// const t = identity({ title: "test", description: "", completed: false, createdAt: new Date() }); // should be Todo

// ── Exercise 2 ── Utility Types: API update pattern
// TASK: Using the `Todo` interface above, create three derived types:
//   - `CreateTodoDto` — all fields required EXCEPT `completed` and `createdAt`
//   - `UpdateTodoDto` — all fields optional, none readonly
//   - `TodoListItem`  — only `title` and `completed`
// type CreateTodoDto = ...;
// type UpdateTodoDto = ...;
// type TodoListItem  = ...;
// Self-check (TS compile-time):
// const create: CreateTodoDto = { title: "Buy milk", description: "Low-fat" };
// const update: UpdateTodoDto = { completed: true };
// const listItem: TodoListItem = { title: "Buy milk", completed: false };

// ── Exercise 3 ── Mapped Types: make a deep readonly type
// TASK: Create `DeepReadonly<T>` — like Readonly<T> but also makes nested
//       objects readonly recursively.
// type DeepReadonly<T> = {
//   readonly [K in keyof T]: T[K] extends object ? DeepReadonly<T[K]> : T[K];
// };
// Self-check (TS compile-time):
// type NestedObj = { a: { b: { c: number } } };
// type FrozenNested = DeepReadonly<NestedObj>;
// const frozen: FrozenNested = { a: { b: { c: 1 } } };
// frozen.a.b.c = 2; // ❌ Should be a TypeScript error!

// ── Exercise 4 ── Conditional Types: flatten arrays
// TASK: Write `Flatten<T>` — if T is T[], return T; otherwise return T itself.
// type Flatten<T> = T extends Array<infer Item> ? Item : T;
// Self-check (TS compile-time):
// type A = Flatten<string[]>;    // should be string
// type B = Flatten<number[][]>;  // should be number[]
// type C = Flatten<boolean>;     // should be boolean

// ── Exercise 5 ── Challenge: type-safe Builder pattern
// TASK: Implement a type-safe `TodoBuilder` class using the Builder pattern.
//       Each setter should return `this` for chaining. `build()` returns a `Todo`.
//       The trick: use generics to enforce that required fields (title, description)
//       MUST be set before build() can be called.
// class TodoBuilder { ... }
// Usage (should compile):
// const todo = new TodoBuilder()
//   .setTitle("Learn Generics")
//   .setDescription("Study mapped types")
//   .setCompleted(false)
//   .build(); // ✅ returns Todo
// Usage (should be a TYPE ERROR):
// const broken = new TodoBuilder().build(); // ❌ Missing required fields!

console.log("▶ TypeScript Advanced file loaded. Complete the exercises above!");
