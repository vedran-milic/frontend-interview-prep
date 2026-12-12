import { inLesson, question, scenario } from "../question.js";

const book = "https://git-scm.com/book/en/v2";
const docs = "https://git-scm.com/docs";
export const objects = { title: "Pro Git: Git objects", url: `${book}/Git-Internals-Git-Objects` };
export const branches = { title: "Pro Git: Branches in a nutshell", url: `${book}/Git-Branching-Branches-in-a-Nutshell` };
export const rebasing = { title: "Pro Git: Rebasing", url: `${book}/Git-Branching-Rebasing` };
export const rewriting = { title: "Pro Git: Rewriting history", url: `${book}/Git-Tools-Rewriting-History` };
export const workflows = { title: "Pro Git: Branching workflows", url: `${book}/Git-Branching-Branching-Workflows` };
export const signing = { title: "Pro Git: Signing your work", url: `${book}/Git-Tools-Signing-Your-Work` };
export const merge = { title: "git-merge", url: `${docs}/git-merge` };
export const reset = { title: "git-reset", url: `${docs}/git-reset` };
export const revert = { title: "git-revert", url: `${docs}/git-revert` };
export const reflog = { title: "git-reflog", url: `${docs}/git-reflog` };
export const gc = { title: "git-gc", url: `${docs}/git-gc` };
export const stash = { title: "git-stash", url: `${docs}/git-stash` };
export const cherryPick = { title: "git-cherry-pick", url: `${docs}/git-cherry-pick` };
export const bisect = { title: "git-bisect", url: `${docs}/git-bisect` };
export const blame = { title: "git-blame", url: `${docs}/git-blame` };
export const log = { title: "git-log", url: `${docs}/git-log` };
export const push = { title: "git-push", url: `${docs}/git-push` };
export const rebase = { title: "git-rebase", url: `${docs}/git-rebase` };
export const rerere = { title: "git-rerere", url: `${docs}/git-rerere` };
export const clone = { title: "git-clone", url: `${docs}/git-clone` };
export const sparse = { title: "git-sparse-checkout", url: `${docs}/git-sparse-checkout` };
export const worktree = { title: "git-worktree", url: `${docs}/git-worktree` };
export const maintenance = { title: "git-maintenance", url: `${docs}/git-maintenance` };
export const trunk = { title: "DORA: Trunk-based development", url: "https://dora.dev/capabilities/trunk-based-development/" };

const bash = "bash";

export const gitQuestions = [
  ...inLesson("git-model", [
    question("git-q1", "senior", "What is a Git branch?", ["A full copy of the project files", "A movable pointer to a commit", "A folder on the server", "A list of changed files"], 1, "Pro Git describes a branch as a lightweight movable pointer to a commit. Creating one writes a small file with a commit hash.", branches),
    question("git-q2", "senior", "What does a commit object store?", ["A diff against its parent", "A tree, parent commits, author, and message", "Only the files that changed", "A copy of the working directory's index"], 1, "A commit points to a tree, the snapshot of the project, plus its parents, author, committer, and message. Diffs are computed when you ask for them.", objects),
    question("git-q3", "senior", "What does `HEAD` usually point to?", ["The newest commit on the remote", "The branch you have checked out", "The first commit in the repository", "The last commit you pushed"], 1, "`HEAD` normally points to the current branch, which points to a commit. When it points straight at a commit, you are in detached HEAD state.", branches),
    question("git-q4", "senior", "When does `git merge` do a fast-forward?", ["Whenever there are no conflicts", "When the current branch is an ancestor of the other", "When both branches have new commits", "Only with the `--squash` flag"], 1, "If the current branch has no commits the other lacks, Git moves the pointer forward and creates no merge commit. `--no-ff` forces one.", merge),
    question("git-q5", "senior", "What is the main rule for rebasing?", ["Never rebase a local branch", "Don't rebase commits others may have based work on", "Always rebase before every commit", "Only rebase branches with merge commits"], 1, "Pro Git: do not rebase commits that exist outside your repository and that people may have based work on. Rebasing replaces commits with new ones.", rebasing),
    question("git-q6", "senior", "What identifies a Git object?", ["An incrementing number", "A hash of its content", "The file path", "The time it was created"], 1, "Git is a content-addressable store: each object is stored under a hash of its content, so the same content always has the same name.", objects),
  ]),
  ...inLesson("git-recovery", [
    question("git-q7", "senior", "You need to undo a commit that is already on the shared `main`. What do you use?", ["`git reset --hard` and force push", "`git revert` to add an undoing commit", "Delete the branch and recreate it", "`git stash` the commit away"], 1, "`git revert` records a new commit that reverses an earlier one, so shared history is not rewritten.", revert),
    question("git-q8", "senior", "What does `git reset --soft HEAD~1` do?", ["Deletes the last commit and its changes", "Moves the branch back, keeping changes staged", "Reverts the last commit with a new one", "Discards changes in the working tree"], 1, "`--soft` moves the branch pointer and leaves the index and working tree untouched, so the changes stay staged. `--mixed` unstages them, and `--hard` discards them.", reset),
    question("git-q9", "senior", "You ran `git reset --hard` and lost a commit. How do you find it?", ["It is gone for good", "`git reflog` shows where HEAD has been", "`git log --all` on the remote", "`git status` lists lost commits"], 1, "The reflog records when branch tips and HEAD were updated, so you can find the old commit and reset or branch to it.", reflog),
    question("git-q10", "senior", "How long do reflog entries last by default?", ["Forever", "90 days, or 30 if unreachable", "Until the next `git push`", "Until you close the terminal"], 1, "`gc.reflogExpire` defaults to 90 days and `gc.reflogExpireUnreachable` to 30 days. After that, `git gc` can prune them.", gc),
    question("git-q11", "senior", "You have half-done work and need to switch branches for a hotfix. What fits?", ["Commit the work to `main`", "`git stash`, then `stash pop`", "Discard the changes first", "Copy the files to a temp folder"], 1, "`git stash` saves local modifications and returns to a clean working tree. `git stash pop` reapplies them later.", stash),
    question("git-q12", "senior", "What does `git cherry-pick <commit>` do?", ["Moves a branch pointer to that commit", "Applies that commit's changes as a new commit", "Deletes the commit from history", "Merges the commit's whole branch"], 1, "`cherry-pick` applies the change introduced by an existing commit and records it as a new commit on the current branch.", cherryPick),
  ]),
  ...inLesson("git-history", [
    question("git-q13", "staff", "How do you combine a fixup commit into an earlier one before opening a pull request?", ["`git merge --squash` on main", "Interactive rebase with `fixup`", "`git revert` both commits", "`git stash` then commit again"], 1, "`git rebase -i` lets you reorder, edit, squash, or fixup commits. `fixup` folds a commit into the one before it and drops its message.", rewriting),
    question("git-q14", "staff", "What does `git commit --fixup=<sha>` plus `rebase -i --autosquash` do?", ["Creates a merge commit for it", "Folds the fixup into its target", "Pushes the fixup to the remote", "Reverts the target commit first"], 1, "With `--autosquash`, commits named `fixup! …` are moved after their target and marked `fixup` in the rebase todo list.", rebase),
    question("git-q15", "staff", "A bug appeared somewhere in the last 400 commits. How many tests does `git bisect` need, roughly?", ["About 400", "About 9", "About 200", "About 40"], 1, "Bisect does a binary search: each step halves the range, so 400 commits take about log2(400), or roughly 9 steps.", bisect),
    question("git-q16", "staff", "In `git bisect run ./test.sh`, what exit code tells Git to skip a commit?", ["0", "125", "1", "255"], 1, "Exit 0 marks the commit good, 1 to 127 except 125 marks it bad, and 125 means it cannot be tested and should be skipped.", bisect, "git bisect start HEAD v2.3.0\ngit bisect run ./test.sh", bash),
    question("git-q17", "staff", "Why use `git push --force-with-lease` over `--force`?", ["It is faster on large repositories", "It refuses if the remote moved since you fetched", "It merges remote changes first", "It keeps a backup branch on the remote"], 1, "`--force-with-lease` only overwrites the remote ref if it still matches what you expect, so you don't erase a teammate's new commits.", push),
    question("git-q18", "staff", "How do you find the commit that added or removed a string like `legacyAuth`?", ["`git blame` on every file", "`git log -S legacyAuth`", "`git grep` on the current tree", "`git status --all`"], 1, "The `-S` pickaxe option finds commits that change the number of occurrences of a string, which shows when it was added or removed.", log),
  ]),
  ...inLesson("git-workflows", [
    question("git-q19", "staff", "What does DORA recommend for branch lifetime in trunk-based development?", ["Feature branches that live for weeks", "Merge to trunk at least once a day", "One branch per developer per quarter", "Merge only at the end of a release"], 1, "DORA's trunk-based development guidance: three or fewer active branches, and merge branches into trunk at least once a day.", trunk),
    question("git-q20", "staff", "What risk do long-lived feature branches bring?", ["They use too much disk space", "Larger merges and later integration", "They cannot be pushed to remotes", "They break `git log` output"], 1, "The longer branches diverge, the larger and riskier the merge. DORA ties short-lived branches and frequent integration to better delivery.", trunk),
    scenario("You ship from release branches. A security fix lands on `main` and must also go to `release/4.2`.", question("git-q21", "staff", "What is the usual move?", ["Merge `main` into the release branch", "Cherry-pick the fix onto the release branch", "Rebase the release branch onto `main`", "Copy the files by hand"], 1, "Cherry-picking applies just that change. Merging `main` would bring every unreleased commit into the release.", cherryPick)),
    question("git-q22", "staff", "What does `git rerere` do?", ["Reruns the last command", "Reuses recorded conflict resolutions", "Restores deleted branches", "Rewrites commit authors"], 1, "rerere, \"reuse recorded resolution\", remembers how you resolved a conflict and applies the same resolution when it appears again.", rerere),
    question("git-q23", "staff", "What does squash merging a pull request trade away?", ["The final code changes", "The individual commits within the branch", "The ability to revert the change", "The pull request description"], 1, "`git merge --squash` produces one commit with the combined change, so main stays linear but the branch's separate commits are not kept there.", merge),
    question("git-q24", "staff", "When is a merge commit (`--no-ff`) preferred over fast-forward?", ["When you want to hide history", "When you want the branch recorded as a unit", "When the branch has no commits", "When you want to avoid conflicts"], 1, "`--no-ff` always creates a merge commit, which keeps the feature visible as a group and lets you revert it in one step.", merge),
  ]),
  ...inLesson("git-monorepo", [
    scenario("Cloning the company monorepo takes 20 minutes and most of the time goes to downloading old file versions.", question("git-q25", "lead", "Which clone option helps most?", ["`git clone --mirror`", "A partial clone with `--filter=blob:none`", "`git clone --bare`", "Cloning with `--recurse-submodules`"], 1, "A blobless partial clone downloads commits and trees but fetches file contents on demand, which avoids downloading every historical version.", clone)),
    question("git-q26", "lead", "A developer only works in `apps/web` of a large monorepo. What limits the files checked out?", ["`git stash`", "`git sparse-checkout`", "`git worktree`", "`git rerere`"], 1, "`git sparse-checkout` restricts the working tree to chosen directories. Cone mode matches whole directories and is fast.", sparse),
    question("git-q27", "lead", "What does `git worktree add` give you?", ["A copy of the remote", "A second working tree on another branch", "A shallow clone of history", "A backup of the index"], 1, "A linked worktree checks out another branch in a separate directory that shares the same repository, so you skip a second clone.", worktree),
    scenario("A mass reformat touched every file, and now `git blame` points at the formatting commit everywhere.", question("git-q28", "lead", "What do you set up?", ["Revert the formatting commit", "An ignore-revs file for blame", "A new repository from scratch", "Squash all history into one commit"], 1, "`git blame --ignore-revs-file` (or `blame.ignoreRevsFile`) skips listed commits and attributes lines to the change before them.", blame)),
    question("git-q29", "lead", "How do you keep Git fast on large repositories over time?", ["Delete old history every year", "Run `git maintenance start`", "Turn off garbage collection", "Clone the repository again weekly"], 1, "`git maintenance start` schedules tasks such as commit-graph updates, prefetch, and incremental repacks in the background.", maintenance),
    question("git-q30", "lead", "Why does rebasing a shared branch cause trouble for others?", ["Rebase deletes the remote", "It replaces commits that others built on", "It changes file permissions", "Rebased commits cannot be pushed"], 1, "Rebase creates new commits with new hashes. Anyone who based work on the old ones has to reconcile duplicated history.", rebasing),
  ]),
  ...inLesson("git-process", [
    scenario("A bad merge broke production. Teams keep pushing to `main`, and you need the fastest safe rollback.", question("git-q31", "lead", "What do you do?", ["Reset `main` and force push", "`git revert -m 1` the merge commit", "Delete the release tag", "Cherry-pick every older commit"], 1, "Reverting with `-m 1` keeps the first parent's side and records an undoing commit, without rewriting history others have pulled.", revert)),
    question("git-q32", "lead", "After reverting a merge, the team fixes the branch and merges again. Why are some changes missing?", ["Git lost the commits", "The revert said those changes are unwanted", "The merge was a fast-forward", "Rerere replayed old conflicts"], 1, "Reverting a merge declares you don't want its changes, so later merges only bring commits that weren't part of it. Revert the revert first.", revert),
    question("git-q33", "lead", "What do signed commits or tags give you?", ["Faster pushes", "Verification of who created them", "Automatic code review", "Encrypted file contents"], 1, "GPG or SSH signatures let others verify that a commit or tag came from the holder of a key.", signing),
    question("git-q34", "lead", "Teams argue between Git Flow and trunk-based development for a web app shipped many times a day. What fits better?", ["Git Flow with long release branches", "Trunk-based with short-lived branches", "One branch per customer", "Merging only once a month"], 1, "DORA associates trunk-based development, with short-lived branches and daily merges, with higher delivery performance.", trunk),
    question("git-q35", "lead", "When are long-running release branches still justified?", ["Never", "When several shipped versions need patches", "When the team is small", "When the code is in TypeScript"], 1, "Pro Git describes long-running branches for different stability levels. Supporting several released versions at once is the typical reason.", workflows),
    question("git-q36", "lead", "Which history policy makes `git bisect` most useful?", ["Huge commits with many changes", "Small commits where each one builds and passes", "Commits that only build every tenth time", "One commit per release"], 1, "Bisect tests commits one by one. If each one builds, it narrows to a small change. Broken commits must be skipped, which blurs the result.", bisect),
  ]),
];
