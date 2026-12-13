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
        { type: "p", text: "Big-O describes how the work grows as the input grows. It is about the shape of that growth, not the exact number of steps." },
        { type: "h", text: "Reading a bound" },
        { type: "p", text: "Keep the fastest-growing term and drop constant factors. `3n² + 100n + 7` is O(n²), because for a large n the n² term outweighs the rest." },
        { type: "ul", items: [
          "A loop that touches each of n items once is O(n).",
          "A loop inside a loop over the same collection is O(n²): each of the n outer steps starts another full pass.",
          "A loop that halves what is left on each step runs about log₂ n times, which is O(log n).",
          "A comparison sort is O(n log n) in the worst case. That is the cost of ordering by comparing pairs, whether or not you needed the full order.",
        ] },
        { type: "code", text: "function touchesEveryPair(items) {\n  for (const left of items) {     // n steps\n    for (const right of items) {  // n steps for each of those\n      compare(left, right);       // n × n calls in total: O(n²)\n    }\n  }\n}" },
        { type: "h", text: "What a bound does not tell you" },
        { type: "p", text: "The notation does not tell you which function is faster at a small n. A simple O(n²) scan of 50 items can beat a clever structure whose setup costs more than the scan." },
        { type: "p", text: "So measure at the size you actually have. And still refuse a quadratic helper on a list of hundreds of thousands." },
      ],
      sources: [bigO, comparison],
    },
    {
      id: "algo-collections",
      level: "senior",
      title: "Arrays, maps, and sets",
      blocks: [
        { type: "h", text: "How fast `Map` and `Set` are" },
        { type: "p", text: "Finding a key in a `Map` or a value in a `Set` is faster than scanning every entry. The specification only promises that it is sublinear on average, meaning it grows more slowly than the number of entries. It does not promise O(1), because an engine may use a hash table or a tree, and both meet that rule." },
        { type: "p", text: "In practice, MDN notes that `Set.prototype.has` is faster on average than `Array.prototype.includes` on a collection of the same size." },
        { type: "h", text: "What they store" },
        { type: "p", text: "In a `Map`, each key occurs once. Setting an existing key replaces its value. The value itself may be anything, including an array index. A `Set` stores each value once and iterates in insertion order." },
        { type: "h", text: "`sort` changes the array" },
        { type: "p", text: "`Array.prototype.sort` sorts the array in place and returns that same array, not a copy. A helper that must not change the caller's array copies it first or uses `toSorted`, which returns a new array." },
        { type: "code", text: "const scores = [3, 1, 2];\nconst sorted = scores.sort((a, b) => a - b);\n\nsorted === scores; // true: the same array\nscores;            // [1, 2, 3]: the caller's array changed\n\nconst copy = [3, 1, 2].toSorted((a, b) => a - b); // the original is untouched" },
        { type: "p", text: "The sort is stable: elements that compare equal keep their original order. Sorting people by team keeps each team's members in the order they had before." },
      ],
      sources: [map, set, sort],
    },
    {
      id: "algo-patterns",
      level: "senior",
      title: "Reading a short solution",
      blocks: [
        { type: "p", text: "To find the bound of a short solution, count the loops you can see and how much each one does." },
        { type: "h", text: "Patterns that are still one pass" },
        { type: "ul", items: [
          "Running maximum: one loop that remembers the largest value so far. O(n) time and O(1) extra memory.",
          "Fixed-size window: as the window slides, add the value that enters and subtract the one that leaves, instead of adding up the whole window again. Still one pass.",
          "Two indices on a sorted array: one starts at each end, and they move toward each other. One pass and a constant amount of extra memory.",
        ] },
        { type: "h", text: "Trading memory for time" },
        { type: "p", text: "To find two values that add up to a target, checking every pair takes nested loops. A `Map` of values you have already seen does it in one pass: for each value, look up the one that would complete the pair. Each lookup is sublinear, and the map costs memory proportional to n." },
        { type: "code", text: "function findPair(values, target) {\n  const seen = new Map(); // value -> index\n  for (let i = 0; i < values.length; i++) {\n    const partner = target - values[i];\n    if (seen.has(partner)) return [seen.get(partner), i];\n    seen.set(values[i], i);\n  }\n  return null;\n}" },
        { type: "h", text: "Stacks" },
        { type: "p", text: "A stack is last-in, first-out. Matching brackets is the classic use: push each opener, and pop when a closer arrives. If the popped opener does not match, the string is unbalanced." },
        { type: "h", text: "Walking a tree" },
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
