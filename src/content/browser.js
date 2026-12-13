import { browserQuestions } from "./banks/browser.js";
const renderPath = { title: "web.dev: Critical rendering path", url: "https://web.dev/articles/critical-rendering-path" };
const rendering = { title: "web.dev: Layout thrashing", url: "https://web.dev/articles/avoid-large-complex-layouts-and-layout-thrashing" };
const cache = { title: "MDN: HTTP caching", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Caching" };
const cors = { title: "MDN: CORS", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS" };
const xss = { title: "MDN: Cross-site scripting", url: "https://developer.mozilla.org/en-US/docs/Glossary/Cross-site_scripting" };
const cookie = { title: "MDN: Set-Cookie", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Set-Cookie" };
const inp = { title: "web.dev: Interaction to Next Paint", url: "https://web.dev/articles/inp" };
const longTasks = { title: "web.dev: Optimize long tasks", url: "https://web.dev/articles/optimize-long-tasks" };
const bfcache = { title: "web.dev: Back/forward cache", url: "https://web.dev/articles/bfcache" };
const preload = { title: "MDN: rel=preload", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/rel/preload" };
const prefetch = { title: "MDN: rel=prefetch", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/rel/prefetch" };
const vitals = { title: "web.dev: Web Vitals", url: "https://web.dev/articles/vitals" };
const cls = { title: "web.dev: Cumulative Layout Shift", url: "https://web.dev/articles/cls" };
const optimizeLcp = { title: "web.dev: Optimize LCP", url: "https://web.dev/articles/optimize-lcp" };
const budgets = { title: "web.dev: Performance budgets 101", url: "https://web.dev/articles/performance-budgets-101" };
const thirdParty = { title: "web.dev: Efficiently load third-party JavaScript", url: "https://web.dev/articles/efficiently-load-third-party-javascript" };
const csp = { title: "MDN: Content Security Policy", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP" };
const strictCsp = { title: "web.dev: Strict CSP", url: "https://web.dev/articles/strict-csp" };
const reportOnly = { title: "MDN: Content-Security-Policy-Report-Only", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy-Report-Only" };

export const browserModule = {
  id: "browser",
  title: "Browser",
  group: "Platform",
  summary: "Rendering, caching, cookies, and Web Vitals at Senior. A shared shell and its performance at Staff. Budgets and security rollouts at Lead.",
  lessons: [
    {
      id: "browser-render",
      level: "senior",
      title: "How a page renders",
      blocks: [
        { type: "p", text: "The browser takes the same steps every time it turns HTML and CSS into pixels. Knowing them explains most rendering performance advice." },
        { type: "h", text: "The rendering steps" },
        { type: "ul", items: [
          "Parse: HTML becomes the DOM, and CSS becomes the CSSOM.",
          "Render tree: the browser combines the two and leaves out nodes that are not displayed, such as those with `display: none`.",
          "Layout: each box gets a size and a position.",
          "Paint: the boxes are filled in with pixels.",
          "Composite: the painted layers are stacked into the final image, often on the GPU.",
        ] },
        { type: "h", text: "What a change costs" },
        { type: "p", text: "A change redoes the steps from where it enters. Changing `transform` or `opacity` can stay on the compositor, the last step. Changing `width`, `height`, or anything else that moves other boxes forces layout again, and paint after it." },
        { type: "h", text: "Layout thrashing" },
        { type: "p", text: "Reading a layout property such as `offsetHeight` makes the browser compute layout right away, so the answer is current. A loop that reads layout and then writes a style forces a new layout on every iteration. That is layout thrashing. Do all the reads first, then all the writes." },
        { type: "code", text: "// Thrashing: each read forces layout after the previous write\nfor (const box of boxes) {\n  box.style.height = `${box.offsetHeight + 10}px`;\n}\n\n// Better: read everything, then write everything\nconst heights = boxes.map((box) => box.offsetHeight);\nboxes.forEach((box, i) => {\n  box.style.height = `${heights[i] + 10}px`;\n});" },
        { type: "h", text: "Scripts and the first paint" },
        { type: "p", text: "JavaScript that runs before the first paint delays it. A plain `<script>` blocks parsing of the rest of the HTML. Two attributes change that:" },
        { type: "ul", items: [
          "`defer`: runs after the document is parsed, in the order the scripts appear.",
          "`async`: runs as soon as it has downloaded, in whatever order the downloads finish.",
        ] },
      ],
      sources: [renderPath, rendering],
    },
    {
      id: "browser-cache",
      level: "senior",
      title: "Network and caching",
      blocks: [
        { type: "p", text: "`Cache-Control` decides if a response may be stored and for how long. A hashed filename plus `max-age` of a year is the usual setup for built JS and CSS: the URL changes when the bytes change, so a long cache is safe. `index.html` stays short-lived so users pick up the new filenames." },
        { type: "p", text: "`no-store` means do not keep a copy. `no-cache` means a stored copy must be revalidated before reuse. It does not mean \"do not cache\". `ETag` and `Last-Modified` let the server answer 304 when the bytes are unchanged." },
        { type: "p", text: "A CDN caches at the edge using those same headers. If the response is private or tied to a cookie, it should not be cached as a shared response. `Cache-Control: private` keeps it in the browser only." },
      ],
      sources: [cache],
    },
    {
      id: "browser-security",
      level: "senior",
      title: "XSS, CORS, and cookies",
      blocks: [
        { type: "h", text: "Cross-site scripting" },
        { type: "p", text: "Cross-site scripting (XSS) is getting markup into a page that the browser then runs as script. `innerHTML` parses its string as HTML, so a string that contains an event handler or a script can run. `textContent` inserts plain text, so nothing in it runs." },
        { type: "code", text: "const name = '<img src=x onerror=\"alert(1)\">';\n\nel.innerHTML = name;   // parsed as HTML: the onerror handler runs\nel.textContent = name; // shown as text: nothing runs" },
        { type: "p", text: "In Vue, `{{ }}` escapes HTML and `v-html` does not. A Content-Security-Policy that disallows inline script limits what a missed hole can do." },
        { type: "h", text: "Same-origin policy and CORS" },
        { type: "p", text: "The same-origin policy stops a page's script from reading responses from another origin. CORS (cross-origin resource sharing) is how a server relaxes that for origins it chooses, by sending `Access-Control-Allow-Origin`." },
        { type: "p", text: "CORS is not authentication. It decides which pages' scripts may read a response, not who may call the endpoint. A route that sends data to anyone who asks is public, whatever its CORS headers say, and `Access-Control-Allow-Origin: *` lets every site's script read it too. Requests that carry credentials, such as cookies, cannot use `*` at all." },
        { type: "h", text: "Preflight requests" },
        { type: "p", text: "Some requests are \"simple\" and go straight to the server. For the others, the browser first sends an `OPTIONS` request, the preflight, to ask whether the real request is allowed." },
        { type: "p", text: "A POST with `Content-Type: application/json` is not simple, so it gets a preflight. The API must allow that method and the `Content-Type` header in its answer, or the real request never leaves the browser." },
        { type: "p", text: "Tools like curl do not enforce CORS. That is why a request can work in a terminal and fail in the page." },
        { type: "h", text: "`SameSite` cookies" },
        { type: "p", text: "`SameSite` controls whether a cookie is sent along with requests that come from another site:" },
        { type: "ul", items: [
          "`Strict`: sent only on same-site requests, not even when the user follows a link from another site.",
          "`Lax`: also sent on top-level GET navigations from another site. Not on cross-site POSTs or subresources.",
          "`None`: sent cross-site, and must be `Secure`, or the browser rejects the cookie.",
        ] },
      ],
      sources: [xss, cors, cookie],
    },
    {
      id: "browser-vitals",
      level: "senior",
      title: "Responsiveness, loading, and navigation",
      blocks: [
        { type: "p", text: "The Core Web Vitals are Largest Contentful Paint (how fast the main content renders), Interaction to Next Paint (how fast the page responds to input), and Cumulative Layout Shift (how much the layout jumps)." },
        { type: "h", text: "Long tasks and INP" },
        { type: "p", text: "The main thread runs your JavaScript, style, layout, and paint. A task that keeps it busy for 50ms or more is a long task. INP measures from an interaction to the next frame, so any long task in between, yours or a third party's, makes the interaction feel slow." },
        { type: "h", text: "Hints" },
        { type: "p", text: "`rel=\"preload\"` fetches a resource the current page needs, earlier than the parser would find it, such as a font referenced from CSS. `rel=\"prefetch\"` fetches, at low priority, something a future navigation may need. Preloading something you do not use wastes bandwidth the page needed." },
        { type: "h", text: "Back/forward cache" },
        { type: "p", text: "The back/forward cache keeps a full snapshot of a page so Back is instant. An `unload` listener can make a page ineligible. Use `pagehide` for end-of-session work, and `pageshow` with `event.persisted` to know you were restored from the cache." },
      ],
      sources: [vitals, inp, preload, prefetch, bfcache],
    },
    {
      id: "browser-platform",
      level: "staff",
      title: "Performance of a shared shell",
      blocks: [
        { type: "p", text: "When many teams ship into one shell, the shell's defaults are everyone's performance. A tag, an image component, or a table that the platform ships runs on every page." },
        { type: "h", text: "Defaults that hurt everyone" },
        { type: "ul", items: [
          "An image component that allows missing dimensions causes layout shift wherever it is used. Require width and height, or an aspect ratio.",
          "A component that lazy-loads every image also lazy-loads the hero, which is often the LCP element. Let callers mark it eager, with `fetchpriority=\"high\"`.",
          "A table that renders thousands of rows makes every interaction slower. Virtualize by default.",
          "An `unload` listener in a shared snippet can take every page out of the back/forward cache.",
        ] },
        { type: "h", text: "Long tasks" },
        { type: "p", text: "Break expensive work into smaller tasks and yield between them, so the browser can paint and handle input. Show feedback, such as a pending state, before the expensive part starts." },
        { type: "h", text: "Prefetch with intent" },
        { type: "p", text: "Prefetching every link spends the user's data and your origin's capacity on pages nobody opens. Prefetch the likely next step, such as the second page of a checkout." },
        { type: "h", text: "Measure in the field" },
        { type: "p", text: "Lab tools such as Lighthouse are good for debugging a single run. Budgets that other teams must meet come from field data of real users, because device and network spread is the point." },
        { type: "h", text: "Cookie scope" },
        { type: "p", text: "A cookie named with the `__Host-` prefix must be `Secure`, have `Path=/`, and have no `Domain`. A subdomain cannot set or overwrite it, which protects a shared session cookie." },
      ],
      sources: [cls, optimizeLcp, longTasks, prefetch, vitals, cookie],
    },
    {
      id: "browser-csp",
      level: "staff",
      title: "CSP and credentialed CORS",
      blocks: [
        { type: "p", text: "A Content Security Policy tells the browser which scripts, styles, and connections a document may use. It is a second layer behind output encoding: when an injection slips through, the policy can stop it from running." },
        { type: "p", text: "`Content-Security-Policy-Report-Only` sends violation reports and blocks nothing. It is how you find the inline scripts and third-party hosts the product still depends on before you enforce." },
        { type: "p", text: "A strict policy uses a nonce or hash per script instead of a list of hosts. web.dev notes that host allowlists are often bypassable." },
        { type: "h", text: "Credentials across origins" },
        { type: "p", text: "When several frontends call a shared API with cookies, the API has to echo one specific allowed origin in `Access-Control-Allow-Origin`, plus `Access-Control-Allow-Credentials: true`. The wildcard does not work for credentialed requests." },
      ],
      sources: [csp, reportOnly, strictCsp, cors],
    },
    {
      id: "browser-budgets",
      level: "lead",
      title: "Setting and enforcing performance budgets",
      blocks: [
        { type: "h", text: "Pick the number" },
        { type: "p", text: "Use the Web Vitals at the 75th percentile of real page loads, and segment by device type. A blended number can look fine while low-end phones struggle." },
        { type: "h", text: "Enforce it before merge" },
        { type: "p", text: "A budget works when a build fails on it. Check bundle size and lab metrics in CI to catch regressions while the author still remembers the change, then confirm in field data." },
        { type: "h", text: "Fix shared causes first" },
        { type: "p", text: "If the LCP element on most routes is the shell's hero, or INP jumped when a tag was added, the fix is in the shell. Turning off a tag and watching the field number recover is faster than asking every team to optimize." },
        { type: "h", text: "Third parties" },
        { type: "p", text: "Every new third-party script needs an owner, async or deferred loading, and a measured cost on a slice of traffic before it reaches everyone." },
        { type: "p", text: "Done means the field metric moved for the pages you changed. A green lab score is a signal, not the result." },
      ],
      sources: [vitals, budgets, thirdParty, inp],
    },
    {
      id: "browser-security-rollout",
      level: "lead",
      title: "Rolling out CSP and cookie changes",
      blocks: [
        { type: "p", text: "Security headers apply to every page on the origin at once, so they roll out like any risky change: observe, fix, enforce, and keep a fast way back." },
        { type: "ul", items: [
          "Start with a strict policy in report-only mode and collect violations per team.",
          "Fix or remove the inline scripts and hosts the reports show.",
          "Enforce, with the previous header ready to serve again. The browser applies whatever policy arrives with each document, so reverting the header restores the old behavior on the next load.",
        ] },
        { type: "h", text: "Cookie changes" },
        { type: "p", text: "Moving a session cookie from `Lax` to `Strict` changes cross-site navigations: a user returning from an OAuth provider or clicking a link in an email arrives without the cookie and looks signed out. List those flows before the switch." },
      ],
      sources: [reportOnly, strictCsp, csp, cookie],
    },
  ],
  questions: browserQuestions,
};
