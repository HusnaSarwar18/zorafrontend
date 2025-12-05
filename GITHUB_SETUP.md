# GitHub Setup Instructions

Follow these steps to push your code to GitHub:

## Step 1: Install Git (if not already installed)
1. Download Git from: https://git-scm.com/download/win
2. Install it with default settings
3. Restart your terminal/command prompt after installation

## Step 2: Initialize Git Repository
Open PowerShell or Command Prompt in your project directory and run:

```bash
cd C:\Users\HusnaSarwar\Downloads\Zora-main
git init
```

## Step 3: Add All Files
```bash
git add .
```

## Step 4: Create Initial Commit
```bash
git commit -m "Initial commit: Responsive design and visual enhancements"
```

Or with a more detailed message:
```bash
git commit -m "feat: Add responsive design and visual enhancements

- Made project fully responsive for all devices
- Enhanced visual design with glassmorphism effects
- Added smooth animations and transitions
- Improved mobile menu functionality
- Enhanced buttons, cards, and forms with modern effects
- Added backdrop blur and gradient effects throughout"
```

## Step 5: Create GitHub Repository
1. Go to https://github.com
2. Click the "+" icon in the top right
3. Select "New repository"
4. Name it (e.g., "Zora" or "vedron-website")
5. **DO NOT** initialize with README, .gitignore, or license (we already have these)
6. Click "Create repository"

## Step 6: Connect Local Repository to GitHub
After creating the repository, GitHub will show you commands. Use these:

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` and `YOUR_REPO_NAME` with your actual GitHub username and repository name.

## Alternative: Using GitHub Desktop
If you prefer a GUI:
1. Download GitHub Desktop: https://desktop.github.com/
2. Open GitHub Desktop
3. File → Add Local Repository
4. Select your project folder
5. Commit your changes
6. Publish to GitHub

## Troubleshooting
- If you get authentication errors, you may need to set up SSH keys or use a Personal Access Token
- For HTTPS, GitHub may prompt for username and password (use Personal Access Token as password)

