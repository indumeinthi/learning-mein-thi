Git shows a rename as "deleted" plus "untracked" until you stage both halves. Make two commits, one for the renames and one for the new guide.

**1. Commit the renames**

```bash
git add -u HelperGuides/
git add HelperGuides/{Context,GitManage,GitMessage,GitSituation1}.md
git status
```

- `git add -u` stages changes to files Git **already tracks**, including deletions (the old names). It skips new files.
- The second line stages the new names. `{a,b}` is shell shorthand that expands into separate paths.

`git status` should now show four `renamed:` lines, with `GitMessageEditNeovim.md` still untracked. Then:

```bash
git commit -m "docs(helper-guides): rename guides to PascalCase"
```

**2. Commit the new guide**

```bash
git add HelperGuides/GitMessageEditNeovim.md
git commit -m "docs(helper-guides): add Neovim commit rewording guide"
```

Change that message if the file covers something else.

**3. Check**

```bash
git status
git log --oneline -3
```

**Next time, rename with `git mv`.** It renames the file and stages the change in one step:

```bash
git mv HelperGuides/OldName.md HelperGuides/NewName.md
```

To see a file's history across a rename, use `git log --follow -- HelperGuides/GitManage.md`.