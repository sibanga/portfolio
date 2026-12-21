# 🚀 GitHub Pages Deployment - Fix 404 Error

## The Problem
GitHub Pages is looking for `index.html` in the root of your repository, but it's in the `port146` folder.

## ✅ SOLUTION: Deploy from Root Directory

### Step 1: Initialize Git Repository
Open Command Prompt or PowerShell in the `port146` folder and run:

```bash
cd C:\Users\SIBANGA\OneDrive\Desktop\portfoly\port146
git init
```

### Step 2: Add All Files
```bash
git add .
```

### Step 3: Commit Files
```bash
git commit -m "Initial portfolio deployment"
```

### Step 4: Create GitHub Repository
1. Go to https://github.com/new
2. Repository name: **portfolio** (or any name you want)
3. Make it **Public**
4. **DO NOT** add README, .gitignore, or license
5. Click "Create repository"

### Step 5: Push to GitHub
GitHub will show you commands. Use these (replace with your username):

```bash
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/portfolio.git
git push -u origin main
```

### Step 6: Enable GitHub Pages
1. Go to your repository on GitHub
2. Click **Settings** (top right)
3. Click **Pages** (left sidebar)
4. Under "Source":
   - Branch: Select **main**
   - Folder: Select **/ (root)**
5. Click **Save**

### Step 7: Wait 1-2 Minutes
GitHub Pages takes a minute to build. Your site will be live at:
```
https://YOUR-USERNAME.github.io/portfolio/
```

---

## ⚠️ Common Issues & Fixes

### Issue 1: Still Getting 404?
**Cause:** Files are in wrong location
**Fix:** Your `index.html` MUST be in the repository root (not in a subfolder)

**Check:** On GitHub, when you open your repository, you should see:
```
✅ index.html
✅ style.css
✅ script.js
✅ data.json
```

NOT:
```
❌ port146/index.html
❌ port146/style.css
```

### Issue 2: "fatal: not a git repository"
**Fix:** Run `git init` first

### Issue 3: Can't push to GitHub
**Fix:** Make sure you:
1. Created the repository on GitHub first
2. Used the correct repository URL
3. Have Git installed

---

## 🎯 ALTERNATIVE: Use Netlify (Easier)

If GitHub Pages is too complicated, try Netlify instead:

### Option A: Drag & Drop (Easiest)
1. Go to https://app.netlify.com/drop
2. Drag the ENTIRE `port146` folder onto the page
3. Done! Your site is live instantly
4. You'll get a URL like: `random-name-123.netlify.app`

### Option B: Netlify CLI
```bash
npm install -g netlify-cli
cd C:\Users\SIBANGA\OneDrive\Desktop\portfoly\port146
netlify deploy
```

---

## 📝 Quick Verification Checklist

Before deploying, verify these files are in your folder:

```
port146/
├── ✅ index.html
├── ✅ style.css
├── ✅ script.js
├── ✅ data.json
└── ✅ README.md
```

**The index.html file MUST be in the root directory you're deploying!**

---

## 🆘 Still Having Issues?

### Test Locally First:
1. Open File Explorer
2. Navigate to: `C:\Users\SIBANGA\OneDrive\Desktop\portfoly\port146`
3. Double-click `index.html`
4. If it works in browser → Files are correct, deployment issue only
5. If it doesn't work → Code issue

### Deploy to Netlify Instead:
It's much simpler and handles folder structure automatically!

1. Create free account at netlify.com
2. Drag `port146` folder to netlify.com/drop
3. Live in 5 seconds!

---

## 🎉 After Successful Deployment

1. Test your live URL
2. Update your resume with portfolio link
3. Share on LinkedIn: https://linkedin.com/in/sibanga
4. Add to GitHub profile README

Your portfolio URL will be:
- GitHub Pages: `https://sibanga.github.io/portfolio/`
- Netlify: `https://random-name.netlify.app` (can customize)

---

## Need Help?

If you're still stuck:
1. Tell me the exact error message
2. Tell me your GitHub username
3. Tell me the repository name
4. Share a screenshot

I'll help you fix it!
