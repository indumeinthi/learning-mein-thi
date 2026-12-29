# Each File have a logical message
Exactly. You want three separate commits, each with its own descriptive message.
Git commits are logical units, not automatic per-file commits.
Currently, all three new files are staged. Let's separate them.
### **1. Unstage everything in HelperGuides**
From `~/learn`:
```bash
git restore --staged HelperGuides/
```
This does not delete files or undo your changes.
### **2. Commit the moved context.md**
Because you moved it from the repository root, stage both paths:
```bash
git add -A -- context.md HelperGuides/context.md
git commit -m "docs(helper-guides): move project context guide"
```
### **3. Commit gitmanage.md**
```bash
git add HelperGuides/gitmanage.md
git commit -m "docs(helper-guides): add Git workflow guide"
```
### **4. Commit gitmessage.md**
```bash
git add HelperGuides/gitmessage.md
git commit -m "docs(helper-guides): add commit message guide"
```
### **5. Inspect your history**
```bash
git log --oneline
```
Your history will look something like:
```plaintext
abc1234 docs(helper-guides): add commit message guide
def5678 docs(helper-guides): add Git workflow guide
ghi9012 docs(helper-guides): move project context guide
```
The key concept:
- One commit can contain one file.
- One commit can contain multiple files.
- You decide which staged changes belong together.
For your learning lab, use one commit per meaningful change, not necessarily one commit per file.