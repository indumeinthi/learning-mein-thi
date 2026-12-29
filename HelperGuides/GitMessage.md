Think of a Git commit message as a small, permanent record of an engineering decision. When you look at your Git history six months later, you should understand what changed and why without opening every file.
I recommend using Conventional Commits throughout `~/learn`.
## **1. The standard format**
```plaintext
<type>(<scope>): <short description>
```
Example:
```plaintext
feat(react-router): implement declarative routing
```
There are three parts:

| Part        | Meaning                | Example                         |
| ----------- | ---------------------- | ------------------------------- |
| Type        | What kind of change?   | `feat`                          |
| Scope       | Where did you make it? | `react-router`                  |
| Description | What did you change?   | `implement declarative routing` |

## **2. Understand the types**
These are the types I recommend using:
| Type       | When to use                         | Example                     |
| ---------- | ----------------------------------- | --------------------------- |
| `feat`     | Add functionality                   | Add nested routes           |
| `fix`      | Correct incorrect behavior          | Fix route matching          |
| `docs`     | Add or update documentation         | Document loaders            |
| `refactor` | Improve internal code structure     | Extract route configuration |
| `test`     | Add or modify tests                 | Test nested routes          |
| `perf`     | Improve performance                 | Reduce unnecessary renders  |
| `style`    | Formatting changes only             | Format TypeScript files     |
| `chore`    | Setup and maintenance               | Configure Vite              |
| `build`    | Change build system or dependencies | Configure production build  |
| `ci`       | Change CI/CD pipelines              | Add GitHub Actions workflow |

Important distinctions:
- `feat` means you added a capability.
- `fix` means something was broken and you corrected it.
- `refactor` means the implementation changed, but its external behavior did not.
- `docs` means documentation changed, not application functionality.
- `chore` means maintenance that does not fit the other categories.

## **3. How to write the description**
The description should:
- Start with an action verb.
- Describe the actual change.
- Use imperative mood.
- Avoid unnecessary words.
- Avoid ending with a period.

Think of it as completing this sentence:

"This commit will..."

| Bad                     | Better                           |
| ----------------------- | -------------------------------- |
| `added routing`         | `add declarative routing`        |
| `fixing the navbar`     | `fix navbar navigation`          |
| `changes in App.tsx`    | `extract application routes`     |
| `updated files`         | `add nested route configuration` |
| `some css improvements` | `improve navigation layout`      |

Prefer `add`, `implement`, `fix`, `remove`, `configure`, `extract`, `document`, `test`.




## **5. Writing longer commit messages**
Not every commit needs only one line.
For significant changes, use:
```plaintext
<type>(<scope>): <summary>

<body explaining what and why>

<footer>
```
Example:
```plaintext
feat(react-router): implement declarative routing

Add BrowserRouter, Routes and Route configuration.
Implement navigation between application pages using Link
and NavLink.

Separate routing examples into dedicated components.
```
The body is useful when the reason behind a change is not obvious from its description.
The footer can reference issues or breaking changes:
```plaintext
fix(react-router): update route configuration
BREAKING CHANGE: replace the previous route configuration API.
```

## **6. Your actual Git commit history**
Imagine you spend several days learning React Router.
Your history might look like this:

```plaintext
chore(react-router): scaffold Vite React TypeScript project
feat(react-router): implement declarative routing
feat(react-router): add nested route configuration
feat(react-router): implement dynamic route parameters
feat(react-router): add Link and NavLink navigation
feat(react-router): implement programmatic navigation
feat(react-router): add route error handling
docs(react-router): document declarative routing concepts
test(react-router): cover nested route matching
refactor(react-router): separate route definitions
```
This creates a readable progression of your implementation.

## **7. Your daily workflow**
```bash
# 1. Check modifications
git status
# 2. Stage your project
git add web/frontend/react-router/
# 3. Inspect changes
git diff --cached
# 4. Commit
git commit -m "feat(react-router): implement nested routes"
# 5. Inspect history
git log --oneline --graph
```

My recommendation: memorize this one template:
```plaintext
feat(scope): add something
fix(scope): correct something
docs(scope): document something
refactor(scope): restructure something
chore(scope): configure something
```