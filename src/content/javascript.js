import { javascriptQuestions } from "./banks/javascript.js";
const equality = { title: "MDN: Equality comparisons", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Equality_comparisons_and_sameness" };
const closures = { title: "MDN: Closures", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures" };
const loop = { title: "MDN: Event loop", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Event_loop" };
const typeOf = { title: "MDN: typeof", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof" };
const primitive = { title: "MDN: Primitive", url: "https://developer.mozilla.org/en-US/docs/Glossary/Primitive" };
const isNaNPage = { title: "MDN: Number.isNaN", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/isNaN" };
const microtasks = { title: "MDN: Using microtasks with queueMicrotask()", url: "https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide" };
const asyncFunction = { title: "MDN: async function", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function" };
const thisPage = { title: "MDN: this", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this" };
const proto = { title: "MDN: Inheritance and the prototype chain", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Inheritance_and_the_prototype_chain" };
const promise = { title: "MDN: Promise", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" };
const clone = { title: "MDN: structuredClone", url: "https://developer.mozilla.org/en-US/docs/Web/API/Window/structuredClone" };
const abort = { title: "MDN: AbortController", url: "https://developer.mozilla.org/en-US/docs/Web/API/AbortController" };
const signalAny = { title: "MDN: AbortSignal.any", url: "https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal/any_static" };
const fetchPage = { title: "MDN: Using Fetch", url: "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch" };
const responseClone = { title: "MDN: Response.clone", url: "https://developer.mozilla.org/en-US/docs/Web/API/Response/clone" };
const idempotent = { title: "MDN: Idempotent", url: "https://developer.mozilla.org/en-US/docs/Glossary/Idempotent" };
const idempotencyKey = { title: "IETF draft: The Idempotency-Key HTTP header field", url: "https://datatracker.ietf.org/doc/draft-ietf-httpapi-idempotency-key-header/" };
const weakMap = { title: "MDN: WeakMap", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap" };
const iteration = { title: "MDN: Iteration protocols", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" };
const retryAfter = { title: "MDN: Retry-After", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Retry-After" };
const overload = { title: "Google SRE book: Handling overload", url: "https://sre.google/sre-book/handling-overload/" };

export const javascriptModule = {
  id: "javascript",
  title: "JavaScript",
  group: "Language",
  summary: "Equality, closures, and the event loop at Senior. A shared fetch client at Staff. Rolling it out without duplicate charges or retry storms at Lead.",
  lessons: [
    {
      id: "js-types",
      level: "senior",
      title: "Types and equality",
      blocks: [
        { type: "p", text: "Every JavaScript value is either a primitive or an object. That split decides what `typeof` reports and what `===` actually compares." },
        { type: "h", text: "Primitives and objects" },
        { type: "p", text: "There are seven primitive types: string, number, bigint, boolean, undefined, symbol, and null. Everything else is an object, including arrays and functions." },
        { type: "h", text: "`typeof` and its two surprises" },
        { type: "p", text: "`typeof` returns a string that names the type of a value." },
        { type: "code", text: "typeof \"hi\"           // \"string\"\ntypeof 42             // \"number\"\ntypeof undefined      // \"undefined\"\ntypeof []             // \"object\"\ntypeof function () {} // \"function\"\ntypeof null           // \"object\"" },
        { type: "p", text: "`typeof null` is `\"object\"`, even though `null` is a primitive. The first JavaScript implementation gave `null` the same type tag as objects. A fix was proposed and rejected, so check for null with `value === null`." },
        { type: "p", text: "Functions are objects, but `typeof` gives them their own answer: `\"function\"`." },
        { type: "h", text: "Objects are compared by reference" },
        { type: "p", text: "Assigning a primitive copies the value. Assigning an object copies a reference to the same object. On objects, `===` asks whether both sides are the same object, not whether they look alike." },
        { type: "code", text: "const a = { id: 1 };\nconst b = a;         // the same object\nconst c = { id: 1 }; // a new object with the same contents\n\na === b // true\na === c // false" },
        { type: "p", text: "JavaScript has no built-in deep comparison. To compare contents, compare the fields you care about." },
        { type: "h", text: "`===` and `==`" },
        { type: "p", text: "`===` (strict equality) never converts types. If the two sides have different types, the result is false. `==` (loose equality) converts one or both sides first, and the rules are hard to predict:" },
        { type: "code", text: "\"1\" == 1          // true: the string becomes a number\n0 == \"\"           // true\n0 == false        // true: false becomes 0\nnull == undefined // true\nnull == false     // false: null only equals undefined\n\n\"1\" === 1          // false\nnull === undefined // false" },
        { type: "p", text: "Use `===` by default. The one common deliberate use of `==` is `value == null`, which is true when `value` is `null` or `undefined`, and false otherwise." },
        { type: "h", text: "Two number edge cases: `NaN` and `-0`" },
        { type: "p", text: "`NaN` (\"not a number\") is a number value that stands for an invalid result, such as `0 / 0`. It is the only value that is not equal to itself, so `value === NaN` is always false. Use `Number.isNaN(value)` instead. Avoid the global `isNaN`: it converts its argument to a number first, so `isNaN(\"blabla\")` is true." },
        { type: "p", text: "JavaScript also has a negative zero. `-0 === 0` is true, which is what you want almost every time." },
        { type: "p", text: "`Object.is(a, b)` is a third way to compare. It behaves like `===` except in these two cases: it treats `NaN` as equal to `NaN`, and `-0` as different from `0`." },
        { type: "code", text: "NaN === NaN         // false\nObject.is(NaN, NaN) // true\n\n-0 === 0            // true\nObject.is(-0, 0)    // false" },
      ],
      sources: [equality, typeOf, primitive, isNaNPage],
    },
    {
      id: "js-closures",
      level: "senior",
      title: "Closures and scope",
      blocks: [
        { type: "p", text: "Scope decides which variables a piece of code can see. A closure lets a function keep using those variables after the code that created them has finished." },
        { type: "h", text: "Scope is decided where code is written" },
        { type: "p", text: "JavaScript uses lexical scope: a function can read variables from the scopes around the place where it is written. Where it is called from does not matter." },
        { type: "code", text: "const greeting = \"Hi\";\n\nfunction outer() {\n  const name = \"Ada\";\n  function inner() {\n    return `${greeting}, ${name}`; // sees both outer variables\n  }\n  return inner();\n}" },
        { type: "h", text: "Function scope and block scope" },
        { type: "p", text: "A `var` belongs to the whole function it is declared in, or to the global scope outside a function. Curly braces of an `if` or a loop do not contain it. `let` and `const` belong to the nearest block in curly braces." },
        { type: "code", text: "function demo() {\n  if (true) {\n    var a = 1;\n    let b = 2;\n  }\n  console.log(a); // 1\n  console.log(b); // ReferenceError: b is not defined\n}" },
        { type: "h", text: "What a closure is" },
        { type: "p", text: "When a function is created, it keeps a reference to the variables that are in scope at that point. The function together with those variables is a closure. Every function forms one. You notice it when a function outlives the scope it was created in." },
        { type: "code", text: "function makeGreeter(name) {\n  return function () {\n    return `Hi, ${name}`;\n  };\n}\n\nconst greetAda = makeGreeter(\"Ada\");\ngreetAda(); // \"Hi, Ada\", even though makeGreeter has already returned" },
        { type: "h", text: "It keeps the variable, not a snapshot" },
        { type: "p", text: "A closure holds the variable itself, also called the binding, not a copy of its value. If the variable changes later, the function sees the new value." },
        { type: "code", text: "let count = 1;\nconst read = () => count;\n\ncount = 2;\nread(); // 2" },
        { type: "h", text: "Closures in a loop" },
        { type: "p", text: "This is where scope and closures meet. With `var`, the whole loop shares one `i`. The functions run after the loop has finished, when that shared `i` is 3." },
        { type: "code", text: "const callbacks = [];\nfor (var i = 0; i < 3; i++) {\n  callbacks.push(() => i);\n}\ncallbacks.map((fn) => fn()); // [3, 3, 3]" },
        { type: "p", text: "With `let`, each iteration of a `for` loop gets its own `i`, so each function closes over a different variable." },
        { type: "code", text: "const callbacks = [];\nfor (let i = 0; i < 3; i++) {\n  callbacks.push(() => i);\n}\ncallbacks.map((fn) => fn()); // [0, 1, 2]" },
        { type: "p", text: "The same thing happens with `setTimeout` callbacks or event handlers created in a loop." },
        { type: "h", text: "Private state" },
        { type: "p", text: "The practical use is a factory function that keeps a variable only the functions it returns can reach. You do not need a class for private state." },
        { type: "code", text: "function counter() {\n  let value = 0;\n  return {\n    inc() { value += 1; return value; },\n  };\n}\n\nconst c = counter();\nc.inc(); // 1\nc.inc(); // 2\nc.value; // undefined: nothing outside can read or change it" },
        { type: "p", text: "Each call to `counter()` creates a new `value`, so two counters never share state." },
      ],
      sources: [closures],
    },
    {
      id: "js-loop",
      level: "senior",
      title: "The event loop",
      blocks: [
        { type: "p", text: "JavaScript runs one piece of code at a time, on a single call stack. The event loop decides what runs next once that stack is empty. Most output-order questions come down to one rule: all queued microtasks run before the next task." },
        { type: "h", text: "Tasks" },
        { type: "p", text: "A task is a unit of work the browser schedules: running a script, dispatching an event such as a click, or firing a `setTimeout` or `setInterval` callback. The event loop runs tasks one at a time, oldest first." },
        { type: "h", text: "Microtasks" },
        { type: "p", text: "A microtask is a callback that runs as soon as the current code finishes, before the event loop moves on to another task. Promise callbacks (`then`, `catch`, `finally`) and callbacks passed to `queueMicrotask` are microtasks." },
        { type: "h", text: "One turn of the loop" },
        { type: "ul", items: [
          "Run one task until the call stack is empty.",
          "Run every queued microtask, in the order they were queued. Microtasks added during this step also run now.",
          "Let the browser update the rendering, if it needs to.",
          "Move on to the next task.",
        ] },
        { type: "p", text: "Because the microtask queue is always emptied completely, a microtask that keeps queueing more microtasks blocks every later task and the rendering." },
        { type: "h", text: "Reading an output-order question" },
        { type: "code", text: "console.log(\"1\");\nsetTimeout(() => console.log(\"2\"), 0);\nqueueMicrotask(() => console.log(\"3\"));\nPromise.resolve().then(() => console.log(\"4\"));\nconsole.log(\"5\");\n// 1, 5, 3, 4, 2" },
        { type: "ul", items: [
          "`1` and `5` are plain synchronous code. They run on the current stack.",
          "`setTimeout` queues a task. `queueMicrotask` and `then` each queue a microtask, in that order.",
          "The script finishes, so the microtasks run: `3`, then `4`.",
          "Only then does the timeout task run: `2`. A delay of 0 means the next free task slot, not right away.",
        ] },
        { type: "h", text: "`async` and `await`" },
        { type: "p", text: "An async function always returns a promise. Its body runs synchronously up to the first `await`. There the function pauses and control goes back to the caller. The rest of the function runs later as a microtask, as if it were in a `then` callback." },
        { type: "code", text: "async function load() {\n  console.log(\"B\");\n  await null;\n  console.log(\"D\");\n}\n\nconsole.log(\"A\");\nload();\nconsole.log(\"C\");\n// A, B, C, D" },
        { type: "p", text: "`await` pauses only that one function, not the page. Other code keeps running until the awaited promise settles." },
      ],
      sources: [loop, microtasks, asyncFunction],
    },
    {
      id: "js-functions",
      level: "senior",
      title: "`this`, prototypes, and promise combinators",
      blocks: [
        { type: "h", text: "`this` is decided by the call" },
        { type: "p", text: "In a regular function, `this` depends on how the function is called. `user.hello()` sets `this` to `user`. Copying the method into a variable and calling `hello()` drops that, and in strict mode `this` is `undefined`, so `this.name` throws a `TypeError`." },
        { type: "p", text: "An arrow function has no `this` of its own. It uses the `this` of the scope it was written in. An object literal is not a scope, so an arrow function written as a property of a literal does not see that object." },
        { type: "p", text: "`call(thisArg, a, b)` and `apply(thisArg, [a, b])` call the function right away with an explicit `this`. `apply` takes the arguments as an array. `bind` returns a new function with `this` fixed and does not call it." },
        { type: "h", text: "The prototype chain" },
        { type: "p", text: "Every object has an internal `[[Prototype]]` link. Reading a property the object does not have continues along that chain until the property is found or the chain ends in `null`, which gives `undefined`. Classes are syntax over this same mechanism." },
        { type: "h", text: "Promise combinators" },
        { type: "ul", items: [
          "`Promise.all` fulfills with every value, or rejects with the first rejection.",
          "`Promise.allSettled` waits for everything and reports each input as fulfilled or rejected.",
          "`Promise.race` settles like the first input to settle, fulfilled or rejected.",
          "`Promise.any` fulfills with the first fulfillment. If all reject, it rejects with an `AggregateError`.",
        ] },
        { type: "p", text: "None of these cancel the inputs that lost. A losing `fetch` keeps running until something aborts it." },
        { type: "h", text: "Copying data" },
        { type: "p", text: "`structuredClone` makes a deep copy of plain data, `Map`, `Set`, `Date`, and more. It throws a `DataCloneError` on a function or a DOM node, because those are not structured-cloneable." },
      ],
      sources: [thisPage, proto, promise, clone],
    },
    {
      id: "js-client",
      level: "staff",
      title: "A shared fetch client",
      blocks: [
        { type: "p", text: "A wrapper many teams import is a platform. Its defaults become everyone's behavior, so it has to be explicit about three things: what counts as failure, who can cancel, and what is safe to repeat." },
        { type: "h", text: "What counts as failure" },
        { type: "p", text: "`fetch` rejects only when the request could not complete, such as a network failure or an abort. A 404 or a 500 fulfills with a `Response` whose `ok` is false. A shared client has to decide, in one place, whether a non-OK status throws or returns." },
        { type: "h", text: "Who can cancel" },
        { type: "p", text: "The caller owns cancellation. It passes an `AbortSignal`, and the client hands that signal to `fetch`. Calling `abort()` rejects the fetch with an `AbortError`. A signal that is already aborted stays aborted, so a fetch given it rejects at once." },
        { type: "p", text: "To combine the caller's signal with a timeout, use `AbortSignal.any`. It aborts as soon as any of its inputs aborts." },
        { type: "code", text: "async function request(url, { signal, timeoutMs = 10000 } = {}) {\n  const combined = AbortSignal.any([\n    signal ?? new AbortController().signal,\n    AbortSignal.timeout(timeoutMs),\n  ]);\n  const response = await fetch(url, { signal: combined });\n  if (!response.ok) throw new Error(`HTTP ${response.status}`);\n  return response;\n}" },
        { type: "p", text: "Aborting is also how you keep stale results off screen: when a search query changes, abort the previous request so only the latest one can resolve." },
        { type: "h", text: "Reading the body once" },
        { type: "p", text: "A response body is a stream. After `json()` or `text()` reads it, a second read fails. If logging and feature code both need the body, call `response.clone()` before the first read." },
        { type: "h", text: "What is safe to repeat" },
        { type: "p", text: "GET, HEAD, PUT, and DELETE are idempotent: sending the same request twice leaves the server in the same state as sending it once. POST is not. A client that silently retries a POST can create two orders." },
        { type: "p", text: "For independent widgets, `Promise.allSettled` lets four widgets render when the fifth fails. `Promise.all` would reject the whole set." },
      ],
      sources: [fetchPage, abort, signalAny, responseClone, idempotent],
    },
    {
      id: "js-memory",
      level: "staff",
      title: "References, memory, and iteration",
      blocks: [
        { type: "p", text: "A cache in a shared library outlives the screens that fill it. If it is a `Map` keyed by objects, those objects stay reachable as long as the map does, even after the DOM node or component that created them is gone." },
        { type: "p", text: "A `WeakMap` holds its keys weakly. When nothing else references the key object, the entry can be garbage-collected. Keys must be objects, and a `WeakMap` cannot be iterated, because its contents depend on the collector." },
        { type: "h", text: "What a helper accepts" },
        { type: "p", text: "`for...of`, spread, and `Array.from` use the iterable protocol: they call `[Symbol.iterator]()`. Arrays, strings, `Map`, and `Set` provide it. A plain object does not, so `for (const x of {})` throws a `TypeError`. A shared helper should say it takes an iterable and convert with `Object.values` or `Object.entries` when it needs to." },
      ],
      sources: [weakMap, iteration],
    },
    {
      id: "js-rollout",
      level: "lead",
      title: "Rolling out a shared client",
      blocks: [
        { type: "p", text: "Replacing a client used by every screen is a migration, not a refactor. The goal is that each step is small, observable, and reversible." },
        { type: "h", text: "Measure first" },
        { type: "p", text: "Count network failures and non-OK statuses separately before you change anything. `fetch` does not reject on a 500, so a dashboard that only counts thrown errors misses most server failures. With a baseline you can tell whether the new client made things better or worse." },
        { type: "h", text: "Change behavior behind an option" },
        { type: "p", text: "Throwing on `!response.ok`, adding a default timeout, or adding retries all change what existing callers see. Ship each one as an option, move the callers that depend on the old behavior, then flip the default. A timeout default that is shorter than a real report export cancels work that would have succeeded." },
        { type: "h", text: "Order by risk" },
        { type: "p", text: "Move idempotent reads first. If the new retry logic misbehaves on a GET, the worst case is extra load. On a POST it can be a duplicate effect." },
        { type: "h", text: "Keep secrets and noise out of logs" },
        { type: "p", text: "A shared error log should never print the `Authorization` header. It also should not report an `AbortError` as a failure: that is a user leaving the page or typing a new query." },
        { type: "h", text: "Deduplication needs ownership" },
        { type: "p", text: "Sharing one in-flight GET between callers saves requests, but an abort from one caller would reject it for all of them. The shared request needs its own controller, aborted only when no caller is still waiting." },
        { type: "p", text: "A route is done when it no longer imports the old client and its HTTP errors show up as failed statuses in the numbers you measured at the start." },
      ],
      sources: [fetchPage, abort, idempotent],
    },
    {
      id: "js-overload",
      level: "lead",
      title: "Retries, overload, and duplicate effects",
      blocks: [
        { type: "p", text: "Retries help with brief failures and hurt during an outage. When a dependency is overloaded, every client that retries immediately multiplies the load it cannot handle." },
        { type: "ul", items: [
          "Cap attempts per request. The SRE book suggests a small fixed number, such as three.",
          "Keep a per-client retry budget: stop retrying when retries are more than a small share of all requests.",
          "Back off, and honor `Retry-After` when a 429 or 503 response includes it.",
          "Have a switch that turns retries off during an incident.",
        ] },
        { type: "h", text: "Duplicate effects" },
        { type: "p", text: "When a POST's response is lost, the client cannot know whether the server applied it. The standard fix is an idempotency key: the client generates one value per logical operation, such as one checkout, and sends it with every attempt. The server stores the first result for that key and returns it for repeats. There is an IETF draft that standardizes this as the `Idempotency-Key` header." },
        { type: "p", text: "Disabling the button for a few seconds hides the symptom on fast networks. It does not help when the first request is still in flight after the button comes back." },
      ],
      sources: [overload, retryAfter, idempotencyKey],
    },
  ],
  questions: javascriptQuestions,
};
