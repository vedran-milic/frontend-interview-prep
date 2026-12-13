import { systemQuestions } from "./banks/system.js";
const vitals = { title: "web.dev: Web Vitals", url: "https://web.dev/articles/vitals" };
const performance = { title: "Vue: Performance", url: "https://vuejs.org/guide/best-practices/performance.html" };
const stateManagement = { title: "Vue: State management", url: "https://vuejs.org/guide/scaling-up/state-management.html" };
const oneWay = { title: "Vue: One-way data flow", url: "https://vuejs.org/guide/components/props.html#one-way-data-flow" };
const asyncComp = { title: "Vue: Async components", url: "https://vuejs.org/guide/components/async.html" };
const optimize = { title: "web.dev: Learn performance", url: "https://web.dev/learn/performance" };
const rendering = { title: "web.dev: Rendering on the web", url: "https://web.dev/articles/rendering-on-the-web" };
const searchParams = { title: "MDN: URLSearchParams", url: "https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams" };
const cls = { title: "web.dev: Cumulative Layout Shift", url: "https://web.dev/articles/cls" };
const inp = { title: "web.dev: Interaction to Next Paint", url: "https://web.dev/articles/inp" };
const customProps = { title: "MDN: CSS custom properties", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties" };
const customEvent = { title: "MDN: CustomEvent", url: "https://developer.mozilla.org/en-US/docs/Web/API/CustomEvent" };
const button = { title: "MDN: button element", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button" };
const cache = { title: "MDN: HTTP caching", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Caching" };
const errorBudget = { title: "Google SRE book: Embracing risk", url: "https://sre.google/sre-book/embracing-risk/" };
const cascading = { title: "Google SRE book: Addressing cascading failures", url: "https://sre.google/sre-book/addressing-cascading-failures/" };

export const systemModule = {
  id: "system",
  title: "Frontend system design",
  group: "Architecture",
  summary: "Component boundaries, state, and performance at Senior. Rendering strategy and platform contracts at Staff. Flags, budgets, and sequencing migrations at Lead.",
  lessons: [
    {
      id: "sys-boundaries",
      level: "senior",
      title: "Component boundaries and loading",
      blocks: [
        { type: "p", text: "Split a screen by what changes for different reasons. A presentational component receives data as props and emits events. It does not know where the data came from. The page, or a small container, loads the data and passes it down." },
        { type: "p", text: "Group files by feature: the jobs screen keeps its components, its composable, and its API call in one folder. A shared folder is for pieces two features use. Moving something there before a second feature needs it creates a junk drawer." },
        { type: "h", text: "Load what the route renders" },
        { type: "p", text: "A chart library used on one route belongs in that route's chunk, loaded with a dynamic import. `defineAsyncComponent` takes a `loadingComponent` shown after `delay`, and an `errorComponent` shown if loading fails or takes longer than `timeout`." },
        { type: "h", text: "Prop identity" },
        { type: "p", text: "A child updates when one of its props changes. A parent that builds a new object or arrow function inline on every render gives the child a new value each time, so it updates even when nothing meaningful changed. A string with the same text is the same value." },
      ],
      sources: [oneWay, asyncComp, performance],
    },
    {
      id: "sys-state",
      level: "senior",
      title: "Where state lives",
      blocks: [
        { type: "p", text: "Most state questions come down to sorting state into a few kinds, because each kind belongs in a different place." },
        { type: "h", text: "UI state" },
        { type: "p", text: "UI state that one component uses stays in that component: an open menu, a draft before submit, which row is expanded. Lift it to the closest common parent when two siblings must agree." },
        { type: "h", text: "Server state" },
        { type: "p", text: "Server state is data the server owns, such as the job list, the current user, or the company score. Its source of truth is already on the server. Keep one cache for it, separate from UI flags." },
        { type: "ul", items: [
          "Do not copy a fetched list into five components that each edit their own copy.",
          "Do not let a background refetch overwrite a draft the user is typing.",
        ] },
        { type: "p", text: "An optimistic update shows the change before the server confirms it. If the request fails, roll the cache back and tell the user." },
        { type: "h", text: "URL state" },
        { type: "p", text: "The URL is state too. A filter, a selected id, or a tab that should survive a refresh belongs in the query string. Then Back, sharing a link, and reloading all do the right thing without a store." },
        { type: "h", text: "When to use a global store" },
        { type: "p", text: "A global store for every ref makes every screen depend on every other screen. The Vue guide reaches for a store when lifting state to a common ancestor becomes cumbersome across distant components." },
      ],
      sources: [stateManagement, searchParams],
    },
    {
      id: "sys-performance",
      level: "senior",
      title: "Client performance",
      blocks: [
        { type: "p", text: "Start from a measurement. Largest Contentful Paint is how fast the main content shows. Interaction to Next Paint is how fast a tap produces a frame. A profile tells you which function is expensive. Guessing and then memoizing everything is how you add complexity without moving the number." },
        { type: "p", text: "Split code by route so the home screen does not download the quiz. Virtualize a list of hundreds of rows so you do not create a DOM node for every row. Set width and height on images so the layout does not jump when they load." },
        { type: "p", text: "Debounce the request that a search box fires. Do not debounce the state that paints the letters, or typing feels late. Show the characters immediately, and delay the network." },
      ],
      sources: [vitals, optimize, performance],
    },
    {
      id: "sys-rendering",
      level: "staff",
      title: "Choosing rendering per route",
      blocks: [
        { type: "p", text: "There is no single right rendering strategy for a product. Each route has its own constraints: who sees it, whether it is personalized, whether search engines need it, and how fast the data arrives." },
        { type: "ul", items: [
          "Static rendering builds HTML ahead of time. It fits public pages like articles and docs, and caches well on a CDN.",
          "Server rendering builds HTML per request. It fits personalized pages that must show content fast, at the cost of server work and a slower first byte when data is slow.",
          "Client rendering ships JavaScript that builds the page in the browser. It fits app-like screens behind login, at the cost of more JavaScript before content.",
        ] },
        { type: "p", text: "Server rendering waits for data before it sends HTML. If one API is slow, render the shell and the fast data first, and load slow widgets after, so the slowest dependency does not set the first byte for the whole page." },
      ],
      sources: [rendering],
    },
    {
      id: "sys-platform",
      level: "staff",
      title: "Platform contracts",
      blocks: [
        { type: "p", text: "A platform team owns things many teams depend on: the shell, the design system, tokens, flags. Each one is a contract, and changing it is a change in other teams' products." },
        { type: "h", text: "Tokens" },
        { type: "p", text: "Design tokens shipped as CSS custom properties are names other code reads. Renaming one means shipping the new name with the old one as an alias until consumers move. Because custom properties cascade, a dark theme can redefine the same names under a selector or `prefers-color-scheme` without changing components." },
        { type: "h", text: "Semantics" },
        { type: "p", text: "A design-system button must be a `button` element. A clickable `div` is not focusable, does not activate from the keyboard, and is not announced as a button." },
        { type: "h", text: "Flags without a flash" },
        { type: "p", text: "If flags load in the browser after mount, users see the default variant and then the real one. Decide flags before render, on the server or at the edge, so the first paint is already right." },
        { type: "h", text: "Micro-frontends cost JavaScript" },
        { type: "p", text: "Separate deployable apps in one shell let teams release independently. The cost is more code on the main thread: each app's runtime, and duplicate framework copies if they do not share one. Name that cost in INP before agreeing." },
        { type: "h", text: "One owner for server state" },
        { type: "p", text: "If the shell and a nested app both cache the current user, the two copies drift. Pick one owner and pass the data down, or expose it through a documented contract." },
      ],
      sources: [customProps, button, cls, inp, stateManagement],
    },
    {
      id: "sys-flags",
      level: "lead",
      title: "Shipping risky changes behind flags",
      blocks: [
        { type: "p", text: "A flag separates deploying code from exposing it. That only helps if the default is the path you already trust, and you can turn the new path off faster than you can ship a fix." },
        { type: "ul", items: [
          "Default to the old path. The flag turns the new one on for a growing slice.",
          "Judge it with field metrics for the affected routes, plus errors. A green lab run is not the result.",
          "When the new path regresses, turn the flag off first and investigate second.",
          "If the flag service itself is down, the client times out quickly and uses safe defaults instead of blocking the page.",
        ] },
        { type: "h", text: "Rolling back a bundle" },
        { type: "p", text: "Hashed asset URLs make rollback cheap: the old file is still on the CDN under its old name. Serving the previous HTML document points users back at it." },
        { type: "h", text: "Error budgets" },
        { type: "p", text: "An error budget is the amount of unreliability a service is allowed in a period, derived from its target. While budget remains, teams ship. When it is spent, feature releases pause and the time goes to reliability. It turns \"should we ship\" into a number both product and engineering agreed on." },
      ],
      sources: [vitals, cache, cascading, errorBudget],
    },
    {
      id: "sys-sequencing",
      level: "lead",
      title: "Sequencing platform work",
      blocks: [
        { type: "p", text: "Lead-level system design is mostly about order: which change goes first, which ones never go together, and how you know each step worked." },
        { type: "ul", items: [
          "Fix shared causes before asking teams for local work. If the LCP element on most routes is the shell's hero, that is the first fix.",
          "Do not combine two large changes in one release. A micro-frontend split and a design-system rewrite together give you two suspects for every regression.",
          "Move one feature's dependency at a time. Remove a store field only when nothing reads it.",
          "Keep strategy per page. One rendering strategy for everything makes each page pay for the others' constraints.",
        ] },
        { type: "h", text: "Contracts between apps" },
        { type: "p", text: "When independently deployed apps must talk, prefer a browser-level contract over a shared runtime. A documented `CustomEvent` with a typed `detail` lets the cart tell the header about a new count without both importing the same store and releasing together." },
        { type: "p", text: "Match the tool to the audience. An internal admin tool for 50 people behind login does not need server rendering for search or slow phones." },
      ],
      sources: [rendering, customEvent, stateManagement, inp],
    },
  ],
  questions: systemQuestions,
};
