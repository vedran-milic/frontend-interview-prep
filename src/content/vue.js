import { vueQuestions } from "./banks/vue.js";
const reactivity = { title: "Vue: Reactivity fundamentals", url: "https://vuejs.org/guide/essentials/reactivity-fundamentals.html" };
const computed = { title: "Vue: Computed", url: "https://vuejs.org/guide/essentials/computed.html" };
const watchers = { title: "Vue: Watchers", url: "https://vuejs.org/guide/essentials/watchers.html" };
const list = { title: "Vue: List rendering", url: "https://vuejs.org/guide/essentials/list.html" };
const performance = { title: "Vue: Performance", url: "https://vuejs.org/guide/best-practices/performance.html" };
const composables = { title: "Vue: Composables", url: "https://vuejs.org/guide/reusability/composables.html" };
const vModel = { title: "Vue: Component v-model", url: "https://vuejs.org/guide/components/v-model.html" };
const props = { title: "Vue: Props", url: "https://vuejs.org/guide/components/props.html" };
const provide = { title: "Vue: Provide / inject", url: "https://vuejs.org/guide/components/provide-inject.html" };
const attrs = { title: "Vue: Fallthrough attributes", url: "https://vuejs.org/guide/components/attrs.html" };
const slots = { title: "Vue: Slots", url: "https://vuejs.org/guide/components/slots.html" };
const teleport = { title: "Vue: Teleport", url: "https://vuejs.org/guide/built-ins/teleport.html" };
const rawHtml = { title: "Vue: Raw HTML", url: "https://vuejs.org/guide/essentials/template-syntax.html#raw-html" };
const vMemo = { title: "Vue: v-memo", url: "https://vuejs.org/api/built-in-directives.html#v-memo" };
const ssrGuide = { title: "Vue: Server-side rendering", url: "https://vuejs.org/guide/scaling-up/ssr.html" };
const errorCaptured = { title: "Vue: onErrorCaptured", url: "https://vuejs.org/api/composition-api-lifecycle.html#onerrorcaptured" };
const mixins = { title: "Vue: Composables vs mixins", url: "https://vuejs.org/guide/reusability/composables.html#vs-mixins" };
const faq = { title: "Vue: Composition API FAQ", url: "https://vuejs.org/guide/extras/composition-api-faq.html" };
const semverDeprecation = { title: "Semantic Versioning: deprecating functionality", url: "https://semver.org/#how-should-i-handle-deprecating-functionality" };

export const vueModule = {
  id: "vue",
  title: "Vue",
  group: "Framework",
  summary: "Reactivity and rendering cost at Senior. A component library and server rendering at Staff. Migrations and running that library across teams at Lead.",
  lessons: [
    {
      id: "vue-reactivity",
      level: "senior",
      title: "Reactivity",
      blocks: [
        { type: "p", text: "Vue 3 tracks plain objects with proxies. `reactive()` returns that proxy. `ref()` boxes any value, including a number or string, in an object with a `.value` property so the primitive can be swapped and still be tracked." },
        { type: "p", text: "Templates unwrap top-level refs. In script you read and write `ref.value`. Destructuring a reactive object copies the current values and leaves the proxy behind, so those locals do not update. `toRefs()` gives you refs that stay connected." },
        { type: "h", text: "`computed` and `watch`" },
        { type: "p", text: "`computed()` reruns when a dependency changes and then caches the result. `watch()` is for a side effect when a specific source changes. `watchEffect()` runs immediately and tracks whatever you read while it runs. Use `computed` for derived data, and keep it free of side effects. Use `watch` when you need to call an API or write to `localStorage`." },
      ],
      sources: [reactivity, computed, watchers],
    },
    {
      id: "vue-watchers",
      level: "senior",
      title: "Watchers in depth",
      blocks: [
        { type: "h", text: "What is tracked" },
        { type: "p", text: "`watch` on a `reactive` object is deep: nested mutations trigger it. `watch` on a getter, such as `() => state.user`, fires only when the getter returns a different value, unless you pass `deep: true`. `watchEffect` tracks what it reads during its synchronous run. In an async effect, reads after the first `await` are not tracked." },
        { type: "h", text: "Cleanup" },
        { type: "p", text: "The third argument to a `watch` callback is `onCleanup`. The function you register runs before the watcher runs again and when it is stopped. That is where you abort the previous request, so a slow old response cannot overwrite a newer one." },
        { type: "code", text: "watch(id, (newId, oldId, onCleanup) => {\n  const controller = new AbortController();\n  onCleanup(() => controller.abort());\n  fetch(`/api/${newId}`, { signal: controller.signal });\n});" },
        { type: "h", text: "Timing" },
        { type: "p", text: "By default a watcher callback runs before the owner component's DOM updates. Set `flush: 'post'` when the callback needs to read the updated DOM. `flush: 'sync'` runs on every assignment and is rarely what you want for arrays." },
        { type: "h", text: "Lifetime" },
        { type: "p", text: "A watcher created synchronously during setup is stopped when the component unmounts. A watcher created later, in a `setTimeout` or after an `await`, is not bound to the component. Keep the stop handle it returns and call it yourself." },
      ],
      sources: [watchers],
    },
    {
      id: "vue-components",
      level: "senior",
      title: "Components and composables",
      blocks: [
        { type: "p", text: "In `script setup`, `defineProps` declares inputs and `defineEmits` declares outputs. Props flow one way. If the child needs to change something the parent owns, it emits an event. Mutating a prop works only by accident, and Vue warns about it." },
        { type: "p", text: "A component `v-model` is that pattern with a name: the parent passes `modelValue` and listens for `update:modelValue`. `defineModel()` declares both and gives the child a ref that emits when assigned." },
        { type: "p", text: "A composable is a function, named with `use`, that calls Vue APIs and returns state. Call it at the top of setup, synchronously. Calling it later from a click handler loses the current component instance, so lifecycle hooks and `inject` inside it fail." },
        { type: "p", text: "`provide` and `inject` pass a value past intermediate components, which fits a theme or a form context. It is a poor replacement for props when only one child needs the value, because the data flow becomes invisible." },
        { type: "p", text: "`v-for` needs a stable `:key` that identifies the item, usually an id. The array index as a key makes Vue reuse the wrong DOM node when the list is sorted or filtered." },
      ],
      sources: [props, vModel, composables, list],
    },
    {
      id: "vue-render",
      level: "senior",
      title: "Rendering cost",
      blocks: [
        { type: "p", text: "A component updates when its own reactive state changes or when a prop changes. A `computed` that nobody reads does not schedule work. State that only one row cares about should live in that row, not on the page, or every row re-renders for one field." },
        { type: "p", text: "`shallowRef` tracks the replacement of `.value`, not deep property edits. That fits a large object you treat as immutable: you replace the whole value when data arrives." },
        { type: "p", text: "`nextTick` resolves after Vue has flushed the DOM update for the current change. Use it when you must measure an element you just revealed. It is not a sleep function." },
        { type: "p", text: "`v-memo=\"[a, b]\"` skips updates for a subtree while every value in the array is unchanged. `v-once` renders once and never updates. The docs describe `v-memo` as a micro-optimization for performance-critical cases. The performance guide starts with stable keys, `computed` caching, and the profiler." },
      ],
      sources: [performance, reactivity, vMemo],
    },
    {
      id: "vue-library",
      level: "staff",
      title: "Building a component library",
      blocks: [
        { type: "p", text: "A design-system component is used by apps you do not own. Its props, events, slots, and defaults are a public API, and every change to them is a change in someone else's app." },
        { type: "h", text: "Inputs" },
        { type: "p", text: "Take data as props. A button that injects the app's store works in one app. A button that takes `user` as a prop works in all of them. Use `provide` and `inject` for context that every descendant shares, such as a theme, and let apps override it by providing the same key closer to their components." },
        { type: "p", text: "A composable that calls `inject` has to run during setup. Return functions from it so a click handler can call them later." },
        { type: "p", text: "When callers need to supply markup, such as a custom card header, expose a named slot with fallback content. Do not accept an HTML string." },
        { type: "h", text: "Attributes and events" },
        { type: "p", text: "Anything a caller passes that is not a declared prop or emit falls through to the root element. Declare every event in `defineEmits`, or a listener also lands on the root DOM node. With more than one root node there is no automatic fallthrough. Set `inheritAttrs: false` and bind `$attrs` where it belongs." },
        { type: "h", text: "Defaults are API" },
        { type: "p", text: "A default applies to every caller that omits the prop. Changing a default from `false` to `true` changes those apps without touching their code. Treat it as a breaking change." },
        { type: "h", text: "Overlays" },
        { type: "p", text: "A modal that uses `position: fixed` breaks when an ancestor has `transform`, and its `z-index` is limited by its stacking context. `<Teleport to=\"body\">` moves the DOM out while the component keeps its props and events." },
        { type: "h", text: "HTML strings" },
        { type: "p", text: "`v-html` parses its string as HTML. A shared rich-text component must sanitize untrusted input or accept structured content instead." },
      ],
      sources: [props, provide, slots, attrs, teleport, rawHtml],
    },
    {
      id: "vue-ssr",
      level: "staff",
      title: "Server rendering and hydration",
      blocks: [
        { type: "p", text: "With server-side rendering, the server renders HTML and the client hydrates it: Vue builds the same component tree in the browser and attaches to the existing DOM instead of creating new nodes." },
        { type: "h", text: "Hydration mismatches" },
        { type: "p", text: "Hydration assumes the client render produces the same markup as the server. Common causes of a mismatch are invalid HTML nesting, random values, `Date.now()` during render, and a server and client in different time zones formatting the same timestamp differently." },
        { type: "p", text: "Fixes: compute such values once on the server and pass them down, format dates with a fixed time zone, or render the value only after the component mounts in the browser." },
        { type: "h", text: "Cross-request state" },
        { type: "p", text: "In the browser a module runs once per page load. On the server a module stays loaded and serves every request. A module-level `ref` holding the current user is shared between requests, so one user can see another's data. Create per-request state inside the app instance for each request." },
      ],
      sources: [ssrGuide],
    },
    {
      id: "vue-migration",
      level: "lead",
      title: "Migrating off the Options API and mixins",
      blocks: [
        { type: "p", text: "The Options API and the Composition API are both supported and can be mixed in one tree. That is what makes an incremental migration possible: feature teams keep shipping on routes nobody has touched yet." },
        { type: "h", text: "Why move off mixins" },
        { type: "p", text: "Mixins inject properties into the component. Two mixins can register the same key and collide, and a reader cannot tell which mixin a property came from. A composable returns its state, and the caller names what it destructures. Vue keeps mixins for migration and no longer recommends them." },
        { type: "h", text: "The order" },
        { type: "ul", items: [
          "Move one component at a time. Its props and events stay the same, so its parent does not change.",
          "Replace each mixin use with a composable in that component.",
          "Delete the mixin only when nothing lists it any more.",
          "Check watchers: one created after an `await` is not stopped on unmount.",
        ] },
        { type: "p", text: "A freeze is the expensive way to do this. A long-lived branch is worse, because every feature merged meanwhile has to be migrated twice." },
      ],
      sources: [faq, mixins, props],
    },
    {
      id: "vue-platform",
      level: "lead",
      title: "Running a component platform",
      blocks: [
        { type: "h", text: "Breaking changes" },
        { type: "p", text: "Renaming a prop that thirty apps use is a deprecation, not a rename. Semantic Versioning asks for at least one minor release that marks the old API as deprecated before a major release removes it. Accept both names, warn in development when the old one is used, and remove it in the next major." },
        { type: "h", text: "Rollouts that can fail in production only" },
        { type: "p", text: "Server rendering adds failure modes your local machine may not show, such as time zone differences. Ship SSR-affecting changes one route at a time and watch for hydration mismatch warnings." },
        { type: "h", text: "Failure isolation" },
        { type: "p", text: "When several teams put widgets on one page, one widget's render error should not blank the page. A boundary component built on `onErrorCaptured` can render a fallback for its subtree, report the error, and return `false` to stop propagation." },
        { type: "h", text: "Performance defaults" },
        { type: "p", text: "Defaults spread to every app. `v-memo` with a wrong dependency array silently skips updates, so it should not be a library default. Ask for a profile that shows the cost before adding an optimization everyone inherits." },
      ],
      sources: [semverDeprecation, ssrGuide, errorCaptured, vMemo],
    },
  ],
  questions: vueQuestions,
};
