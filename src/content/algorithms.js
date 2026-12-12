import { algorithmQuestions } from "./banks/algorithms.js";

const bigO = { title: "Wikipedia: Big O notation", url: "https://en.wikipedia.org/wiki/Big_O_notation" };
const map = { title: "MDN: Map", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map" };
const set = { title: "MDN: Set", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set" };
const sort = { title: "MDN: Array.prototype.sort", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort" };
const comparison = { title: "Wikipedia: Comparison sort", url: "https://en.wikipedia.org/wiki/Comparison_sort" };
const binarySearch = { title: "Wikipedia: Binary search", url: "https://en.wikipedia.org/wiki/Binary_search_algorithm" };
const partialSort = { title: "Wikipedia: Partial sorting", url: "https://en.wikipedia.org/wiki/Partial_sorting" };
const bfs = { title: "Wikipedia: Breadth-first search", url: "https://en.wikipedia.org/wiki/Breadth-first_search" };
const stack = { title: "Wikipedia: Stack (abstract data type)", url: "https://en.wikipedia.org/wiki/Stack_(abstract_data_type)" };
const dynamicArray = { title: "Wikipedia: Dynamic array", url: "https://en.wikipedia.org/wiki/Dynamic_array" };
const recursion = { title: "MDN: Too much recursion", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Too_much_recursion" };

export const algorithmsModule = {
  id: "algorithms",
  title: "Algorithms",
  group: "Architecture",
  summary: "Original problems in the interview shape: an example, an approach, and the bound. Constraints at Staff. What a shared helper promises, and when the slower one is right, at Lead.",
  lessons: [
    {
      id: "algo-bounds",
      level: "senior",
      title: "What a bound counts",
      blocks: [
        { type: "p", text: "Big-O describes how the work grows as the input grows. It keeps the fastest-growing term and drops constant factors, so `3n² + 100n + 7` is O(n²). A loop that touches each of n items once is O(n). A loop inside a loop over the same collection is O(n²), because each of the n outer steps starts another pass. A loop that halves its input on each step runs about log₂ n times, which is O(log n)." },
        { type: "p", text: "The notation does not tell you which function is faster at a small n. A simple O(n²) scan of 50 items can beat a clever structure whose setup costs more than the scan. You measure at the size you actually have, and you still refuse a quadratic helper on a list of hundreds of thousands." },
        { type: "code", text: "function touchesEveryPair(items) {\n  for (const left of items) {\n    for (const right of items) {\n      compare(left, right);\n    }\n  }\n}" },
        { type: "p", text: "A comparison sort is O(n log n) in the worst case. That is the cost of ordering by comparing pairs, whether or not you needed the full order." },
      ],
      sources: [bigO, comparison],
    },
    {
      id: "algo-collections",
      level: "senior",
      title: "Arrays, maps, and sets",
      blocks: [
        { type: "p", text: "`Map` and `Set` access is sublinear on average: better than scanning every entry, and not a promise of O(1). A hash table or a tree can both meet that rule. MDN notes that `Set.prototype.has` is faster on average than `Array.prototype.includes` on a collection of the same size." },
        { type: "p", text: "In a `Map`, a key occurs once. Setting it again replaces the value. The value itself may be anything, including an index. A `Set` stores each value once and iterates in insertion order." },
        { type: "p", text: "`Array.prototype.sort` sorts the array in place, returns that same array, and is stable. Elements that compare equal keep their original order. A helper that must not change the caller's array copies first or uses `toSorted`." },
      ],
      sources: [map, set, sort],
    },
    {
      id: "algo-patterns",
      level: "senior",
      title: "Reading a short solution",
      blocks: [
        { type: "p", text: "Count the loops you can see. One pass that remembers the largest value is O(n) time and O(1) extra memory. A fixed window that adds the entering value and subtracts the leaving one is still one pass. Two indices moving toward each other on a sorted array are one pass and a constant amount of extra memory." },
        { type: "p", text: "A `Map` of values you have already seen turns a pair search into one pass plus a sublinear lookup, at the cost of memory proportional to n." },
        { type: "p", text: "A stack is last-in, first-out. Matching brackets is the classic use: push each opener, and pop when a closer arrives. If the popped opener does not match, the string is unbalanced." },
        { type: "p", text: "A queue that pushes each tree node once and pops it once visits n nodes. That walk is O(n). It is not a nested loop just because the data is a tree." },
      ],
      sources: [bigO, map, stack],
    },
    {
      id: "algo-constraints",
      level: "staff",
      title: "Working under constraints",
      blocks: [
        { type: "p", text: "Staff-level questions add a constraint that rules out the first answer. Read it as a filter on the approaches, then pick what remains." },
        { type: "ul", items: [
          "Already sorted: two indices from the ends, or binary search, which halves the range on each step and costs O(log n) per lookup.",
          "Extra memory must stay constant: no `Map` or copy of the input. If the array is also unsorted and cannot be reordered, the pair loops are what remain, at O(n²) time.",
          "Data arrives as a stream you cannot store: keep a running answer, such as the largest value so far.",
          "Must not mutate the caller's array: copy before `sort`, or use `toSorted`.",
          "Ties must keep their order: rely on the stable default sort.",
        ] },
        { type: "p", text: "Answering with the bound and the constraint together is the point: \"O(n) time, O(1) extra memory, because the input is sorted\"." },
      ],
      sources: [binarySearch, sort, bigO],
    },
    {
      id: "algo-structures",
      level: "staff",
      title: "Choosing a structure",
      blocks: [
        { type: "ul", items: [
          "`Map` when you need to look up a value by key, such as the index of a value already seen.",
          "`Set` to remove duplicates while keeping first-seen order: `[...new Set(items)]`.",
          "A min-heap of size k for the top k of n items. Each item costs O(log k), so the whole pass is O(n log k), which beats sorting everything when k is small.",
          "A queue for breadth-first search. It visits nodes in order of distance from the start, so the first time it reaches a target is along a path with the fewest edges.",
          "A stack for depth-first walks and matching pairs.",
        ] },
        { type: "p", text: "Depth-first search can find a target sooner, but not necessarily by the shortest path. When the question says \"fewest steps\" and every step costs the same, the answer is breadth-first." },
      ],
      sources: [map, set, partialSort, bfs],
    },
    {
      id: "algo-contracts",
      level: "lead",
      title: "Bounds in a shared helper's contract",
      blocks: [
        { type: "p", text: "A helper that other teams import has a contract, and its cost is part of it. Callers decide whether to call it on every keystroke based on what you wrote down." },
        { type: "ul", items: [
          "State the time bound per call. An O(n²) helper called from an input handler costs O(n²) on every key.",
          "State the extra memory. Building a `Map` of rows the screen already holds doubles what is in memory.",
          "State whether the input is mutated. `sort` reorders in place, and a caller rendering that array will see it change.",
          "State stability when order of ties matters.",
          "Use amortized bounds correctly. A growable array copies its contents on some appends, but over n appends the total is O(n), so each is O(1) amortized.",
        ] },
        { type: "h", text: "Depth" },
        { type: "p", text: "Recursion uses the call stack. A chain deep enough throws `RangeError: Maximum call stack size exceeded`. A helper that walks user-provided trees should use an explicit stack or queue." },
      ],
      sources: [bigO, sort, dynamicArray, recursion],
    },
    {
      id: "algo-tradeoffs",
      level: "lead",
      title: "When the slower one is right",
      blocks: [
        { type: "p", text: "Big-O compares growth, not speed at your size. A nested loop over 50 settings, run once on submit, is fine and easy to read. The same loop over 100,000 messages on every keystroke is about ten billion steps per key." },
        { type: "p", text: "Before banning a simple scan, ask for a measurement at the real n. Before approving one, ask what n will be in a year and how often it runs." },
        { type: "h", text: "Precompute once" },
        { type: "p", text: "Many interactive costs drop by paying once up front. Sorting 200,000 names once costs O(n log n). After that, names with the same prefix sit together, so each keystroke needs two binary searches, O(log n), plus the matches." },
        { type: "p", text: "Keeping a sorted list sorted is cheaper than sorting it again: when one row changes, remove it, binary-search its new position, and insert it. That is O(log n) to find plus at most O(n) to move elements, instead of O(n log n)." },
        { type: "p", text: "For a top-k on a small menu, sort it. For a top-k on a large live list, document the bound and use a partial approach." },
      ],
      sources: [bigO, binarySearch, comparison, partialSort],
    },
  ],
  questions: algorithmQuestions,
};
