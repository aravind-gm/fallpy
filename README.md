# 🐦 Flappy Bird Game - Enhanced Edition

A beautiful and engaging Flappy Bird game built with Python and Pygame, featuring stunning graphics, particle effects, and support for custom bird images and flap sounds.

## ✨ Features

- **Custom bird image support** (PNG format) - use your own bird design!
- **Custom flap sound support** (WAV format) - personalize the game audio
- **Realistic physics** with smooth gravity and velocity
- **Enhanced visuals**:
  - Bigger bird (60x50 pixels)
  - Gradient sky background
  - Animated ground with moving pattern
  - 3D-styled pipes with shading
  - Bird rotation based on velocity
  - Particle effects on flap and scoring
  - Glow effect when flapping
- **Sound latency control** (100ms) - adds realistic delay before playing sounds
- **Score tracking** with best score display
- **Beautiful menu and Game Over screens**
- **Responsive and smooth controls**

## Requirements

- Python 3.7+
- Pygame 2.1.0+

## Installation

1. Install dependencies:
```bash
pip install -r requirements.txt
```

## 🎮 Setup Custom Assets

### 1. Bird Image
- Create a PNG image for your bird (recommended size: 60x50 pixels or larger for best quality)
- Save it as `bird.png` in the game folder
- The image will be automatically scaled and rotated based on the bird's velocity
- For best results, use a transparent PNG background
- Update the path in `flappy_bird.py` if using a different filename:
  ```python
  game = FlappyBirdGame(bird_image="your_bird_image.png", flap_sound="your_sound.wav")
  ```

### 2. Flap Sound
- Create or find a WAV audio file for the flap sound (short clips under 1 second recommended)
- Save it as `flap.wav` in the game folder
- The game includes **100ms sound latency** for more realistic gameplay
- Update the path in `flappy_bird.py` if using a different filename

## How to Run

```bash
python flappy_bird.py
```

## Controls

- **SPACE**: Flap (jump), Start game, Restart after game over
- **ESC**: Exit to menu or quit

## Game Rules

- Click SPACE to make the bird flap and stay in the air
- Avoid hitting the green pipes
- Avoid hitting the ground or ceiling
- Each pipe you pass earns 1 point
- Game ends on collision

## File Structure

```
fallpy/
├── flappy_bird.py      # Main game file
├── bird.png            # Your custom bird image (add this)
├── flap.wav            # Your custom flap sound (add this)
└── requirements.txt    # Python dependencies
```

## ⚙️ Customization

You can easily customize the game by modifying the constants at the top of `flappy_bird.py`:

- `SCREEN_WIDTH` / `SCREEN_HEIGHT`: Game window size
- `GRAVITY`: How fast the bird falls
- `FLAP_STRENGTH`: How high the bird jumps
- `PIPE_SPEED`: How fast pipes move
- `PIPE_GAP`: Gap size between pipes
- `BIRD_SIZE`: Bird image dimensions (width, height)
- `SOUND_LATENCY`: Delay in milliseconds before playing flap sound (default: 100ms)

## Fallback Behavior

If the custom image or sound files are not found, the game will:
- Use a default yellow bird for the image
- Continue without sound if the audio file is missing

The game will work fine without custom assets, but using them makes it more fun!

## Tips for Custom Assets

### Bird Image
- Use a PNG with transparent background for best results
- Make sure it's recognizable as a bird
- Size doesn't matter - the game will scale it to 40x30 pixels

### Flap Sound
- Use short audio clips (under 1 second) for better gameplay experience
- WAV format works best with Pygame
- You can convert MP3 to WAV using tools like FFmpeg or Audacity

Enjoy playing! 🎮
