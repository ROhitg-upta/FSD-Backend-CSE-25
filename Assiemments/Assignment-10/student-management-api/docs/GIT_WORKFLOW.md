# Git & GitHub Submission Workflow (Experiment 10)

This guide documents how this MongoDB + Express project is prepared and pushed cleanly to GitHub.

## 1. Pre-Push Checklist
- [x] `README.md` with setup steps, env vars, folder tree, and API docs
- [x] `.gitignore` excluding `node_modules/`, `.env`, logs, and editor files
- [x] `.env.example` committed instead of real credentials
- [x] Clean modular structure (`src/config`, `src/models`, `src/controllers`, `src/routes`, `src/middleware`)
- [x] `package-lock.json` committed for reproducible installs

## 2. Verify Ignored Files
```bash
git check-ignore -v node_modules
git check-ignore -v .env
```

## 3. Standard Push Workflow
```bash
# Check status before staging
git status

# Stage only project files
git add .

# Commit with a clear message
git commit -m "feat: add GitHub-ready Express MongoDB student management API"

# Push to origin main
git push origin main
```

## 4. Verify Repository After Push
```bash
git log -n 3 --oneline
git ls-files | grep -E "node_modules|\.env$" || echo "Clean: no secrets or node_modules tracked."
```
