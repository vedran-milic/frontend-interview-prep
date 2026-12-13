# Interview prep

A local frontend interview track for Senior, Staff, and Lead engineers. Fourteen modules are grouped on the home page:

- **Language:** JavaScript, TypeScript
- **Framework:** Vue
- **Platform:** Browser, CSS, Accessibility, Security, Caching and data
- **Architecture:** System design, Software design, Algorithms
- **Practice:** Testing, Git, Leadership

Each module has lessons and a quiz of eight questions at each level. A level is passed when its latest attempt scores at least 80 percent, and a module is complete when all three levels are passed. Choices are shuffled on every attempt. From the results page you can review every question or only the ones you missed, open the lesson behind each question, and redo the quiz. A redo fills at least half the new quiz with questions you missed, when there are enough of them.

Other pages:

- **Search** finds words across lesson text and every question's scenario, prompt, code, choices, and explanation.
- **Flags** lists questions you marked "This looks wrong" in a review, with your note, and copies them as text.
- **Back up** downloads progress as JSON and imports it again, in this or another browser.

Progress stays in this browser's localStorage under `interview-prep-progress`, with one quiz in progress per module and level.

## License

Copyright (c) 2026 Vedran Milic. Released under the [MIT License](LICENSE).

## Run

```powershell
npm install
npm run dev
```

## GitHub Pages

The site deploys from `main` via [.github/workflows/pages.yml](.github/workflows/pages.yml) to:

https://vedran-milic.github.io/frontend-interview-prep/

In the GitHub repo, set **Settings → Pages → Source** to **GitHub Actions**. After the first successful workflow run, the site is live. Deep links work because the build copies `index.html` to `404.html`.

Local `npm run dev` still serves from `/`. The Pages base path is applied only when `GITHUB_PAGES=true` during `npm run build`.

## Checks

```powershell
npm test             # content rules, quiz logic, progress, search
npm run audit        # warnings for answer giveaways
npm run check:links  # fetches every citation and lists failures
```

Run all three after changing content. `npm test` must pass. Read every `npm run audit` warning, and fix the ones that are real giveaways. Run `npm run check:links` before adding a new source.

## Authoring

Each module has two files: `src/content/<module>.js` holds the lessons, and `src/content/banks/<module>.js` holds the sources and the questions. Register a new module in `src/content/index.js`.

### Levels

- **Senior:** how a thing works and how to use it correctly. Mechanics, APIs, and common bugs.
- **Staff:** designing for several teams or a whole app. Trade-offs, shared libraries, rendering and caching strategy, and debugging across systems.
- **Lead:** decisions with organizational reach. Rollouts, migrations, incidents, standards, and how to measure them.

A question's lesson must be at the same level or a lower one. Each module needs at least one lesson and at least 12 questions per level. Staff and Lead banks should include scenario questions.

### Module and lesson shape

```js
export const cssModule = {
  id: "css",
  title: "CSS",
  group: "Platform",          // Language, Framework, Platform, Architecture, or Practice
  summary: "One sentence per level.",
  lessons: [
    {
      id: "css-cascade",
      level: "senior",        // senior, staff, or lead
      title: "Cascade and specificity",
      blocks: [
        { type: "p", text: "Paragraph with `inline code`." },
        { type: "h", text: "Subheading" },
        { type: "ul", items: ["One point", "Another point"] },
        { type: "code", language: "css", code: ".card { color: red; }" },
      ],
      sources: [specificity],  // at least one
    },
  ],
  questions: cssQuestions,
};
```

Code blocks support `javascript`, `typescript`, `css`, `html`, `bash`, and `http`. Any other language renders as plain text.

### Question shape

Use the helpers in `src/content/question.js`:

```js
export const specificity = { title: "MDN: Specificity", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Specificity" };

export const cssQuestions = [
  ...inLesson("css-cascade", [
    question("css-q1", "senior", "Prompt with `code`?",
      ["Choice A", "Choice B", "Choice C", "Choice D"],
      1,                       // index of the correct choice
      "Explanation that the source confirms.",
      specificity,
      ".optional { code: block; }", "css"),
    scenario("A situation in one or two sentences.",
      question("css-q2", "staff", "What do you do?", [/* four choices */], 0, "Why.", specificity)),
  ]),
];
```

- Every question has exactly four distinct choices. The quiz shuffles them, so the authored position does not matter.
- Keep the correct choice about as long and as specific as the distractors. Write distractors that a real candidate might pick.
- Keep question ids stable. Saved attempts and flags refer to them.
- The explanation says why the answer is right, in terms the cited page confirms.

### Citations

- Every lesson and question cites an `https` page from a primary source: specifications, official documentation, or the maintainers' own guides.
- The allowed hosts are listed in `test/content.test.mjs`. Add a host there only when it is a primary source.
- Each claim in an explanation must be checkable from its link. If the page does not say it, change the claim or the source.

### Fixing a flagged question

Open **Flags**, copy the list, and find each id in `src/content/banks`. Check the claim against the source, fix the question, run the checks, then remove the flag.
