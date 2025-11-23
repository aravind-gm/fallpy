# 🎉 QUICK START GUIDE - Happy Birthday Mani Flappy Bird Game 🐦

## 🚀 Launch in 3 Steps

### Step 1: Start the Server
**Double-click** → `start_server.bat`

The command prompt will appear and say "Starting local web server..."

### Step 2: Open Your Browser
The game will try to open automatically, OR manually go to:
```
http://localhost:8000
```

### Step 3: Click "PLAY NOW"
On the setup page, click the green **"🎮 PLAY NOW"** button to start playing!

---

## 🎮 Controls

| Action | Key |
|--------|-----|
| Make bird flap | **SPACEBAR** |
| Make bird flap | **MOUSE CLICK** |
| Make bird flap | **TOUCH** (mobile) |

---

## 📁 File Explanation

```
fallpy/
├── 📄 index.html          ← Main game (don't open this directly!)
├── 🎨 style.css           ← Game styling and animations
├── 🎮 game.js             ← Game logic
├── setup.html             ← Setup/intro page
├── start_server.bat       ← Launch script (double-click this!)
├── WEB_README.md          ← Full documentation
└── QUICK_START.md         ← This file
```

---

## 🎯 Game Objective

1. **Flap** to keep the bird in the air
2. **Avoid** the green pipes
3. **Don't hit** the ground or ceiling
4. **Pass through** pipes to score points
5. **Beat** your high score!

---

## ⚙️ What You'll See

### 🎉 Menu Screen (Startup Page)
- Big "HAPPY BIRTHDAY MANI" greeting
- Animated balloons 🎈
- Play button

### 🎮 Game Screen
- Your current score in top left
- "HAPPY BIRTHDAY MANI" banner
- Best score in top right
- Yellow bird 🐦
- Green pipes to avoid
- Beautiful sky background

### 🎊 Game Over Screen
- Your final score
- Your best score
- Options to play again or return to menu

---

## 💾 Score Saving

✓ Your **best score** is automatically saved in your browser
✓ It will stay saved even if you close the browser
✓ No accounts or logins needed!

---

## 📱 Mobile Support

The game works great on:
- 📱 Phones
- 📱 Tablets
- 💻 Computers
- 🖥️ Large displays

Just tap the screen to make the bird flap on mobile!

---

## 🔧 If Something Goes Wrong

### "Browser won't open automatically"
→ Manually type `http://localhost:8000` in your browser

### "Can't start server"
→ Make sure Python is installed:
   - Open Command Prompt
   - Type: `python --version`
   - If not found, install Python from python.org

### "No sound"
→ Check your browser's audio settings or system volume

### "Game feels slow"
→ Close other browser tabs or try a different browser

### "Touch not working on mobile"
→ Try using spacebar or mouse click instead, or refresh the page

---

## 🎨 Customization

### Change Name (if not Mani)
1. Open `index.html` with a text editor
2. Find: `<h2 class="birthday-name">MANI</h2>`
3. Replace "MANI" with the name you want
4. Save and refresh browser

### Make Game Harder/Easier
1. Open `game.js` with a text editor
2. Find these lines:
   ```javascript
   const GRAVITY = 0.6;        // Higher = harder
   const PIPE_SPEED = 5;       // Higher = faster
   const PIPE_GAP = 150;       // Lower = harder
   ```
3. Adjust values and save
4. Refresh browser to see changes

---

## 🎁 Features Overview

✨ **Beautiful Graphics**
- Gradient sky background
- Animated bird with rotation
- Decorative flowers on ground
- Particle effects when flapping

🎵 **Sound Effects**
- Flap sound
- Score sound
- Game over sound
- All sounds generated real-time (no files needed!)

🎉 **Birthday Theme**
- "HAPPY BIRTHDAY MANI" messages
- Animated balloons and confetti
- Birthday celebration on game over
- Special decorations throughout

📊 **Game Tracking**
- Real-time score display
- Best score saved
- High score on game over screen

---

## 🌐 How It Works

The game runs entirely in your browser using:
- **HTML** - Structure
- **CSS** - Styling and animations  
- **JavaScript** - Game logic and graphics
- **Canvas** - Drawing the game
- **Web Audio** - Sound effects

No downloads, no plugins, no installations needed!

---

## ✅ Checklist Before Playing

- [ ] Double-click `start_server.bat`
- [ ] Wait for command prompt to appear
- [ ] Browser opens to http://localhost:8000
- [ ] Click "PLAY NOW"
- [ ] Enjoy your birthday game!

---

## 🎊 Have Fun!

You're all set! Go enjoy your special birthday game!

**Remember:** The goal is to have fun, not just chase high scores! 🎉

**Happy Birthday, Mani!** 🎂✨🎈

---

## 📞 Need Help?

1. Check **WEB_README.md** for detailed documentation
2. Try restarting the server
3. Try a different browser
4. Clear browser cache (Ctrl+Shift+Delete)

---

**Enjoy your special day!** 🎉
