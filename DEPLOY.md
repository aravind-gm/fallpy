# Flappy Bird - Happy Birthday Mani 🎉🐦

A fun birthday-themed Flappy Bird game with custom graphics and sounds!

## 🎮 Play Online

[Your deployed game will be here after deployment]

## 🚀 Features

- 5-second countdown before game starts
- 4-second grace period with no gravity
- Custom bird image support (bird.png)
- Custom flap sound (flap.wav)
- Birthday theme with "Happy Birthday Mani"
- Score tracking with localStorage
- Responsive design for mobile and desktop
- Easy difficulty with large pipe gaps

## 📦 Deployment Options

### Option 1: Vercel (Recommended - FREE)

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Deploy:
   ```bash
   cd c:\Users\selvi\Downloads\fallpy
   vercel
   ```

3. Follow the prompts:
   - Set up and deploy? **Y**
   - Which scope? Choose your account
   - Link to existing project? **N**
   - Project name? **flappy-bird-birthday**
   - Directory? **./  (current directory)**

4. Your game will be live at: `https://your-project.vercel.app`

### Option 2: Netlify (FREE)

1. Install Netlify CLI:
   ```bash
   npm install -g netlify-cli
   ```

2. Deploy:
   ```bash
   cd c:\Users\selvi\Downloads\fallpy
   netlify deploy --prod
   ```

3. Follow the prompts and your game will be live!

### Option 3: GitHub Pages (FREE)

1. Create a GitHub repository
2. Push your code:
   ```bash
   git init
   git add .
   git commit -m "Birthday Flappy Bird Game"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```

3. Go to repository Settings → Pages
4. Select branch: `main`, folder: `/ (root)`
5. Your game will be at: `https://YOUR_USERNAME.github.io/YOUR_REPO/`

### Option 4: Simple Static Host (FREE)

Upload these files to any static hosting:
- Surge.sh
- Render
- Firebase Hosting
- Cloudflare Pages

## 📁 Files Needed for Deployment

Make sure these files are included:
- ✅ index.html
- ✅ game.js
- ✅ style.css
- ✅ bird.png (optional custom bird)
- ✅ flap.wav (optional custom sound)
- ✅ vercel.json (for Vercel deployment)

## 🎯 Quick Deploy with Vercel (Fastest)

```bash
# Install Vercel
npm install -g vercel

# Navigate to your game folder
cd c:\Users\selvi\Downloads\fallpy

# Deploy instantly
vercel --prod
```

That's it! Your game will be live in seconds! 🚀

## 🎮 Game Controls

- **Space** or **Click** to flap
- Avoid pipes and ground
- Score points by passing pipes
- Try to beat your high score!

## 🎂 Birthday Message

The game displays "HAPPY BIRTHDAY MANI" throughout gameplay!

---

Made with ❤️ for Mani's Birthday! 🎉
