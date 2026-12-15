---
title: 'Git and version control'
summary: 'Git saves snapshots of your project so you can go back in time, try ideas safely and work with other people.'
resources:
  - type: docs
    title: 'Pro Git book'
    url: https://git-scm.com/book/en/v2
  - type: docs
    title: 'GitHub documentation'
    url: https://docs.github.com/en
---

## A save button for your whole project

Git remembers every version of your files. If you break something, you can go back. If you want to try an idea, you can do it on a separate line of work and keep it only if it works.

```figure
type: flow
caption: "The everyday Git cycle."
items:
  - label: Edit files
    note: Work as usual.
    icon: code
  - label: git add
    note: Choose what to save.
    icon: box
  - label: git commit
    note: Save a snapshot with a message.
    icon: check
  - label: git push
    note: Send it to GitHub.
    icon: cloud
```

## Start a project

```bash
git init                  # turn this folder into a Git project
git status                # what has changed?
git add index.html        # choose a file (or "git add ." for all)
git commit -m "Add home page"
```

A **commit** is a snapshot with a short message. Write messages that say what changed, such as `Add contact form`.

## See your history

```bash
git log --oneline
```

```text
a1b2c3d Add contact form
9f8e7d6 Add home page
```

## Branches: try ideas safely

```figure
type: layers
caption: "A branch is a separate line of work."
items:
  - label: main
    note: The stable version.
    icon: check
  - label: feature branch
    note: Your experiment lives here.
    icon: gear
  - label: merge
    note: Bring it back when it works.
    icon: box
```

```bash
git switch -c new-menu    # create and move to a new branch
# ... edit and commit ...
git switch main           # go back to main
git merge new-menu        # bring the work in
```

## Work with GitHub

```bash
git remote add origin https://github.com/you/my-project.git
git push -u origin main   # first push
git pull                  # get changes from others
```

GitHub stores a copy of your project online. It is your backup and the place to share work.

## Undo things

```bash
git restore index.html    # throw away changes you have not committed
git revert a1b2c3d        # make a new commit that undoes an old one
```

## Common mistakes

- Making huge commits with unrelated changes. Commit small, often.
- Committing secrets such as passwords or API keys. Use a `.gitignore` file for files like `.env`.
- Forgetting to `git pull` before starting work.

## Try it yourself

Create a folder, run `git init`, add a file, commit it, change the file, commit again and read `git log --oneline`.
