You're editing the text **after the `#`**. That part is only a label, and Git ignores changes to it. On this screen, change just the word `pick`.

**Fix this screen.** Type these in order:

| Keys | What it does |
|---|---|
| `Esc` | Leaves INSERT mode |
| `:e!` then `Enter` | Throws away your unsaved edits |
| `gg` then `0` | Puts the cursor on the first `pick` |
| `cw`, type `reword`, `Esc` | Changes that word |
| `j` then `0` | Moves to the second `pick` |
| `.` | Repeats the last change |

The top two lines should now start like this, with the other two still on `pick`:

```text
reword 2997316 # docs(git-situation-guide): ...
reword cc90f14 # docs(helper-guides): ...
pick 4f87186 # docs(readme): add root README
pick d605597 # docs(helper-guides): fix ...
```

Then type `:wq` and press `Enter`.

**A new screen opens with the first message.** This is where you edit the text:

1. Press `gg`, then `cc` (clears the first line and enters INSERT mode).
2. Type `docs(helper-guides): add staging and commit guide`
3. Press `Esc`, type `:wq`, press `Enter`.

**It opens once more for the second message.** Do the same, typing:

```text
docs(helper-guides): note Iosevka font license
```

After the terminal says `Successfully rebased`, run `git log --oneline -5` and paste me the result.