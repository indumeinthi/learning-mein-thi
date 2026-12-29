What you're seeing is completely normal. Git is showing `?? web/` because the entire directory is currently untracked. Git automatically collapses untracked directories instead of listing every file inside them.

You should make your next commit a single logical unit: initializing your React Router learning project.

## **1. Stage the project**

Run everything from your repository root:

```bash
cd ~/learn

git status --short --untracked-files=all
```

Now add your project:

```bash
git add -A -- web/frontend/react-router/
```

This stages all new, modified and deleted files inside that project.

## **2. Inspect before committing**

Never commit blindly. Review what you are about to record:

```bash
# See staged files
git status

# See staged changes summary
git diff --cached --stat

# Inspect actual changes
git diff --cached

# Check whitespace errors
git diff --cached --check
```

You should see your Vite configuration, package files, React components and other project files that are not ignored.

## **3. Commit with a meaningful message**

My recommendation

```bash
git commit -m "chore(react-router): scaffold Vite React TypeScript project"
```

This follows Conventional Commits.

## **4. Understand the commit message structure**

```plaintext
<type>(<scope>): <description>
```

| Part        | Meaning          | Example                         |
| ----------- | ---------------- | ------------------------------- |
| type        | Nature of change | `feat`, `fix`, `chore`          |
| scope       | Affected area    | `react-router`, `web`, `ai-ml`  |
| description | What changed     | `implement declarative routing` |

Common types:

| Type       | Use                                        |
| ---------- | ------------------------------------------ |
| `feat`     | New functionality                          |
| `fix`      | Bug fixes                                  |
| `refactor` | Restructure code without changing behavior |
| `docs`     | Documentation                              |
| `chore`    | Setup, configuration, maintenance          |
| `test`     | Add or modify tests                        |
| `perf`     | Performance improvements                   |
| `style`    | Formatting without logic changes           |

## **5. Your future workflow**

Suppose you now implement different React Router concepts.

```bash
# Initial project setup
git add -A -- web/frontend/react-router/
git commit -m "chore(react-router): scaffold Vite React TypeScript project"

# Implement declarative routing
git add -A -- web/frontend/react-router/
git commit -m "feat(react-router): implement declarative routing"

# Add navigation components
git add -A -- web/frontend/react-router/
git commit -m "feat(react-router): add Link and NavLink navigation"

# Document routing concepts
git add -A -- web/frontend/react-router/
git commit -m "docs(react-router): document declarative routing concepts"

# Fix a routing bug
git add -A -- web/frontend/react-router/
git commit -m "fix(react-router): correct nested route matching"
```

## **6. One important rule for your learning monorepo**

Commit based on logical changes, not individual files or folders.

For example, implementing declarative routing might modify five files. Those five files can belong in one commit because they implement one meaningful change.

Your Git history should tell the story of how your engineering lab evolved.

Inspect it using:

```bash
git log --oneline --graph --decorate --all
```

My recommendation: use Conventional Commits consistently throughout `~/learn`. It will make your history readable, searchable and useful as your collection grows.