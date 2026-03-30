/* git_data.js */
(function(){
'use strict';
window.GIT_COURSE = {
  id:'git', label:'Git & GitHub', icon:'🌿', color:'#f05032',
  description:'Version control mastery — commits, branches, merging, PRs and CI/CD workflows.',
  topics:[
    {
      id:'git_basics', icon:'🌿', title:'Git Fundamentals',
      meta:'Beginner · ~25 min',
      content:`
<div class="t-section"><h3>What is Git?</h3>
<p>Git is a distributed version control system created by <strong>Linus Torvalds</strong> in 2005 to manage Linux kernel development. It tracks changes, enables collaboration, and lets you travel back in time through your code history.</p>
<div class="info-box">💡 Every professional developer uses Git daily. It's not optional.</div>
</div>
<div class="t-section"><h3>Essential Commands</h3>
<pre class="code-block"># Setup (first time only)
git config --global user.name  "Your Name"
git config --global user.email "you@example.com"
git config --global core.editor "code --wait"    # use VS Code

# Start a project
git init                    # initialize repo in current folder
git clone URL               # clone existing repo

# Daily workflow
git status                  # what changed?
git add filename            # stage specific file
git add .                   # stage all changes
git commit -m "message"     # save snapshot

# History
git log --oneline --graph   # compact history with branches
git diff                    # unstaged changes
git diff --staged           # staged changes</pre>
</div>
<div class="t-section"><h3>Undoing Things</h3>
<pre class="code-block">git restore filename        # discard unstaged changes
git restore --staged file   # unstage a file
git commit --amend -m "new message"   # fix last commit message

# Revert vs Reset
git revert HEAD             # new commit that undoes last (safe for shared)
git reset HEAD~1            # undo last commit, keep changes staged
git reset HEAD~1 --hard     # undo last commit AND discard changes (dangerous!)

# Stash — save work in progress
git stash                   # save current changes
git stash list              # see all stashes
git stash pop               # restore latest stash</pre>
</div>`,
      questions:[
        {q:"Git was created by:",opts:["Linus Torvalds","Mark Zuckerberg","Guido van Rossum","Bjarne Stroustrup"],ans:0,code:"// Git by Linus Torvalds, 2005"},
        {q:"git init does:",opts:["Clone a repo","Commit changes","Push to GitHub","Initialize a new local repository"],ans:3,code:"git init  // creates .git folder"},
        {q:"git add . stages:",opts:["One file","Nothing","All modified/new files","Last commit"],ans:2,code:"git add .  // stage all"},
        {q:"git commit -m 'msg' does:",opts:["Pushes to remote","Stages files","Saves a snapshot to local history","Reverts changes"],ans:2,code:"git commit -m 'Add feature'"},
        {q:"git status shows:",opts:["Remote branches","Commit history","Diff of changes","Current state of working tree and staging"],ans:3,code:"git status  // what's changed"},
        {q:"git log --oneline shows:",opts:["Remote branches","Staged changes","Compact one-line-per-commit history","Config settings"],ans:2,code:"git log --oneline  // compact log"},
        {q:"git stash is used to:",opts:["Delete changes","Push without committing","Temporarily save uncommitted changes","Merge branches"],ans:2,code:"git stash  // save WIP"},
        {q:"git revert HEAD creates:",opts:["Deletes last commit","Resets to previous commit","New commit undoing last commit","Error"],ans:2,code:"git revert HEAD  // safe undo"},
        {q:"git reset HEAD~1 --hard does:",opts:["Undo commit keeping changes","Create new branch","Delete remote branch","Undo commit AND discard all changes"],ans:3,code:"// DANGEROUS — data loss possible"},
        {q:"git diff shows:",opts:["Log history","Branch list","Remote changes","Unstaged changes"],ans:3,code:"git diff  // unstaged changes"}
      ]
    },
    {
      id:'git_branches', icon:'🌲', title:'Branching & Merging',
      meta:'Intermediate · ~30 min',
      content:`
<div class="t-section"><h3>Branches</h3>
<pre class="code-block">git branch                     # list branches
git branch feature-login       # create branch
git switch feature-login       # switch to branch (modern)
git checkout -b feature-login  # create + switch (classic)

# Delete
git branch -d feature-login    # delete merged branch
git branch -D feature-login    # force delete

# Rename
git branch -m old-name new-name</pre>
</div>
<div class="t-section"><h3>Merging & Rebasing</h3>
<pre class="code-block"># Merge feature into main
git switch main
git merge feature-login         # creates merge commit

# Fast-forward merge (linear history)
git merge --ff-only feature     # only if no divergence

# Rebase (cleaner linear history)
git switch feature
git rebase main                 # reapply commits on top of main

# Resolve conflicts
# 1. Edit conflicted files (remove <<<< ==== >>>> markers)
# 2. git add resolved-file
# 3. git merge --continue  OR  git rebase --continue

# Cherry-pick — apply specific commit
git cherry-pick abc123def</pre>
</div>
<div class="t-section"><h3>GitHub Workflow</h3>
<pre class="code-block"># Connect local to GitHub
git remote add origin https://github.com/user/repo.git
git push -u origin main     # first push (-u sets upstream)

# Daily remote workflow
git pull                    # fetch + merge (= git fetch + git merge)
git fetch origin            # fetch only (don't merge)
git push origin feature     # push feature branch

# Pull Request (PR) workflow:
# 1. Create branch locally
# 2. Make commits
# 3. Push branch to GitHub
# 4. Open PR on GitHub
# 5. Code review
# 6. Merge PR
# 7. Delete branch

# Tags for releases
git tag v1.0.0
git tag -a v1.0.0 -m "Release 1.0"
git push origin --tags</pre>
</div>`,
      questions:[
        {q:"git switch -c branch creates and:",opts:["Deletes branch","Merges branch","Switches to it","Lists all branches"],ans:2,code:"git switch -c new-branch"},
        {q:"git merge creates:",opts:["A new branch","A merge commit combining branches","A rebase","A tag"],ans:1,code:"git merge feature  // merge commit"},
        {q:"git rebase vs merge:",opts:["Same result","Rebase rewrites history for linear log; merge preserves branch history","Merge is always better","Rebase only for remote"],ans:1,code:"// Rebase: linear history\n// Merge: preserves branch structure"},
        {q:"Merge conflict happens when:",opts:["Files are too large","Same lines edited differently in two branches","Branch is behind remote","You have uncommitted changes"],ans:1,code:"// Edit conflicts, then:\ngit add file\ngit merge --continue"},
        {q:"git pull is equivalent to:",opts:["git fetch","git push + fetch","git fetch + git merge","git rebase"],ans:2,code:"git pull = git fetch + git merge"},
        {q:"git push -u origin main -u flag does:",opts:["Force push","Upload all tags","Set upstream tracking branch","Skip checks"],ans:2,code:"git push -u origin main  // -u = set-upstream"},
        {q:"git cherry-pick abc123 does:",opts:["Deletes commit","Creates new branch","Applies that specific commit to current branch","Reverts commit"],ans:2,code:"git cherry-pick abc123  // pick one commit"},
        {q:"Fork on GitHub is:",opts:["Branch of a repo","Your personal copy of someone else's repo","A PR","A tag"],ans:1,code:"// Fork → clone → change → PR"},
        {q:"git fetch vs git pull:",opts:["Same","fetch downloads but doesn't merge; pull downloads and merges","pull is safer","fetch modifies working directory"],ans:1,code:"git fetch  // safe, no merge"},
        {q:"Protected branches prevent:",opts:["Viewing code","Creating PRs","Direct pushes to main/master","Cloning"],ans:2,code:"// GitHub: Settings → Branch protection rules"}
      ]
    }
  ]
};
if (!window.ALL_COURSES) window.ALL_COURSES = [];
window.ALL_COURSES.push(window.GIT_COURSE);
})();
