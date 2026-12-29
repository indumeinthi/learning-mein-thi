In this order, each commit builds on the one before it. `package.json` and `bun.lock` stay together, since the lockfile has to match.

```bash
git add package.json bun.lock
git commit -m "build(react-router): add react-router dependency"

git add vite.config.ts
git commit -m "chore(react-router): allow Vite access to shared assets"

git add src/main.tsx
git commit -m "feat(react-router): add BrowserRouter and shared font"

git add src/App.tsx
git commit -m "feat(react-router): add font test content to App"

git status
git push
```