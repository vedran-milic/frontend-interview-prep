import { javascriptQuestions } from "./banks/javascript.js";
const equality = { title: "MDN: Equality comparisons", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Equality_comparisons_and_sameness" };
const closures = { title: "MDN: Closures", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures" };
const loop = { title: "MDN: Event loop", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Event_loop" };
const typeOf = { title: "MDN: typeof", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof" };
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
        { type: "p", text: "There are seven primitive types: undefined, null, boolean, number, bigint, string, and symbol. Objects, arrays, and functions are objects. `typeof` is a quick check and a famous trap: `typeof null` is `\"object\"`, a bug from the first JavaScript engine that will not be fixed. `typeof` on a function returns `\"function\"`." },
        { type: "h", text: "`===` is the default" },
        { type: "p", text: "`==` converts values before comparing them. `null == undefined` is true, and `\"1\" == 1` is true. `===` compares without conversion, so both of those are false. In interview code, use `===`. The one deliberate exception is `value == null`, which is true for both `null` and `undefined`." },
        { type: "h", text: "`NaN` and `-0`" },
        { type: "p", text: "`NaN` is the number that is not equal to itself, so `NaN === NaN` is false. Use `Number.isNaN`. `Object.is(NaN, NaN)` is true, and `Object.is(-0, 0)` is false, while `-0 === 0` is true." },
        { type: "p", text: "Assigning a primitive copies the value. Assigning an object copies the reference. Two separately created objects are never `===`, even when their contents match." },
      ],
      sources: [equality, typeOf],
    },
    {
      id: "js-closures",
      level: "senior",
      title: "Closures and scope",
      blocks: [
        { type: "p", text: "A closure is a function plus the variables from the scope where it was created. It keeps the binding, not a copy of the value from the moment the function was created. If that outer variable changes later, the inner function sees the new value." },
        { type: "h", text: "`var` and `let` in a loop" },
        { type: "p", text: "`var` is function-scoped. A loop that schedules functions with `var` shares one `i`, so every callback prints the final number. `let` is block-scoped, and a `for` loop with `let` gives each iteration its own binding, so the callbacks print 0, 1, 2." },
        { type: "code", text: "function counter() {\n  let value = 0;\n  return {\n    inc() { value += 1; return value; },\n  };\n}" },
        { type: "p", text: "That factory is the practical use. The returned method can see `value`. Nothing else can. You do not need a class to keep private state." },
      ],
      sources: [closures],
    },
    {
      id: "js-loop",
      level: "senior",
      title: "The event loop",
      blocks: [
        { type: "p", text: "Your JavaScript runs on one call stack. When that stack is empty, the runtime can start another turn. `setTimeout`, events, and I/O are tasks. Promise callbacks and `queueMicrotask` are microtasks." },
        { type: "p", text: "After the current stack finishes, the engine empties the whole microtask queue before it starts the next task. A promise callback therefore runs before a `setTimeout` of 0, even if the timeout was scheduled first. Microtasks run in the order they were queued, so a `queueMicrotask` callback queued before a `then` callback runs first." },
        { type: "code", text: "console.log(\"A\");\nsetTimeout(() => console.log(\"B\"));\nPromise.resolve().then(() => console.log(\"C\"));\nconsole.log(\"D\");\n// A, D, C, B" },
        { type: "p", text: "An async function always returns a promise. Code before the first `await` runs on the current stack. The part after `await` is scheduled as a microtask. `await` is not a way to pause the browser. It yields so other JavaScript can run." },
      ],
      sources: [loop],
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
