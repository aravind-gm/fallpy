// ========================================
// FLAPPY BIRD GAME - CLEAN VERSION
// Happy Birthday Mani Edition
// ========================================

// Canvas Setup
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Game Constants
const GRAVITY = 0.25;           // Much slower falling
const FLAP_POWER = -7.5;        // Gentler flap for easier control
const PIPE_WIDTH = 80;
const PIPE_GAP = 300;           // Much bigger gap for easy passing
const PIPE_SPEED = 2;           // Even slower pipes
const GROUND_HEIGHT = 100;
const BIRD_SIZE = 50;

// Game Variables
let bird = {
    x: 100,
    y: 0,
    velocity: 0,
    size: BIRD_SIZE
};

let pipes = [];
let score = 0;
let bestScore = parseInt(localStorage.getItem('bestScore')) || 0;
let gameActive = false;
let gameStarted = false;
let frameCount = 0;
let countdownTimer = 5;
let graceTimer = 4;
let inCountdown = false;
let inGracePeriod = false;
let birdImage = null;

// Load custom bird image (optional)
const img = new Image();
img.onload = () => { birdImage = img; };
img.onerror = () => { /* Using default bird */ };
img.src = 'bird.png';

// Sound Manager
const soundManager = {
    audioContext: null,
    flapAudio: null,
    
    init() {
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        } catch(e) {
            // Audio not available - using silent mode
        }
        
        // Load custom flap sound
        this.flapAudio = new Audio('flap.wav');
        this.flapAudio.volume = 0.3;
        this.flapAudio.preload = 'auto';
    },
    
    playFlap() {
        // Try custom audio first
        if (this.flapAudio) {
            try {
                this.flapAudio.currentTime = 0;
                this.flapAudio.play().catch(() => {
                    // If custom fails, use synthesized sound
                    this.playSynthFlap();
                });
                return;
            } catch(e) {
                // Fall back to synthesized sound
            }
        }
        this.playSynthFlap();
    },
    
    playSynthFlap() {
        if (!this.audioContext) return;
        const osc = this.audioContext.createOscillator();
        const gain = this.audioContext.createGain();
        osc.connect(gain);
        gain.connect(this.audioContext.destination);
        osc.frequency.value = 600;
        gain.gain.setValueAtTime(0.3, this.audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.1);
        osc.start();
        osc.stop(this.audioContext.currentTime + 0.1);
    },
    
    playScore() {
        if (!this.audioContext) return;
        const osc = this.audioContext.createOscillator();
        const gain = this.audioContext.createGain();
        osc.connect(gain);
        gain.connect(this.audioContext.destination);
        osc.frequency.value = 800;
        gain.gain.setValueAtTime(0.2, this.audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.2);
        osc.start();
        osc.stop(this.audioContext.currentTime + 0.2);
    },
    
    playGameOver() {
        if (!this.audioContext) return;
        const osc = this.audioContext.createOscillator();
        const gain = this.audioContext.createGain();
        osc.connect(gain);
        gain.connect(this.audioContext.destination);
        osc.frequency.value = 400;
        osc.frequency.exponentialRampToValueAtTime(200, this.audioContext.currentTime + 0.5);
        gain.gain.setValueAtTime(0.3, this.audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.5);
        osc.start();
        osc.stop(this.audioContext.currentTime + 0.5);
    }
};

soundManager.init();

// Start Game Function
function startGame() {
    document.getElementById('menu').classList.remove('active');
    document.getElementById('gameContainer').classList.add('active');
    document.getElementById('gameOver').classList.remove('active');
    
    // Reset everything
    bird.y = canvas.height / 2;
    bird.velocity = 0;
    pipes = [];
    score = 0;
    frameCount = 0;
    countdownTimer = 5;
    graceTimer = 4;
    inCountdown = true;
    inGracePeriod = false;
    gameActive = false;
    gameStarted = false;
    
    document.getElementById('score').textContent = '0';
    document.getElementById('bestScore').textContent = bestScore;
    
    gameLoop();
}

function goToMenu() {
    document.getElementById('menu').classList.add('active');
    document.getElementById('gameContainer').classList.remove('active');
    document.getElementById('gameOver').classList.remove('active');
    gameActive = false;
    gameStarted = false;
}

function endGame() {
    gameActive = false;
    soundManager.playGameOver();
    
    if (score > bestScore) {
        bestScore = score;
        localStorage.setItem('bestScore', bestScore);
    }
    
    document.getElementById('finalScore').textContent = score;
    document.getElementById('bestScoreFinal').textContent = bestScore;
    document.getElementById('gameOver').classList.add('active');
    document.getElementById('gameContainer').classList.remove('active');
}

function flapBird() {
    if (gameActive) {
        bird.velocity = FLAP_POWER;
        soundManager.playFlap();
    }
}

// Update Game Logic
function update() {
    // Countdown phase
    if (inCountdown) {
        frameCount++;
        if (frameCount >= 60) { // Every second
            frameCount = 0;
            countdownTimer--;
            if (countdownTimer <= 0) {
                inCountdown = false;
                inGracePeriod = true;
                gameActive = true;
                gameStarted = true;
            }
        }
        // Keep bird centered during countdown
        bird.y = canvas.height / 2;
        bird.velocity = 0;
        return;
    }
    
    // Grace period phase (4 seconds after countdown)
    if (inGracePeriod) {
        frameCount++;
        if (frameCount >= 60) {
            frameCount = 0;
            graceTimer--;
            if (graceTimer <= 0) {
                inGracePeriod = false;
            }
        }
        // Bird can move but NO GRAVITY during grace period
        bird.y += bird.velocity;
        bird.velocity *= 0.9; // Slow down naturally
        
        // Keep bird in bounds during grace period
        if (bird.y < 0) bird.y = 0;
        if (bird.y > canvas.height - GROUND_HEIGHT - bird.size) {
            bird.y = canvas.height - GROUND_HEIGHT - bird.size;
        }
    }
    
    if (!gameActive) return;
    
    // NORMAL GAMEPLAY - Apply gravity ONLY when not in grace period
    if (!inGracePeriod) {
        bird.velocity += GRAVITY;
        bird.y += bird.velocity;
    }
    
    // Check ground collision
    if (bird.y + bird.size >= canvas.height - GROUND_HEIGHT) {
        endGame();
        return;
    }
    
    // Check ceiling collision
    if (bird.y <= 0) {
        endGame();
        return;
    }
    
    // Spawn pipes (only after grace period)
    if (!inGracePeriod && frameCount % 120 === 0) {  // More space between pipes - easier to play
        const gapY = Math.random() * (canvas.height - PIPE_GAP - GROUND_HEIGHT - 150) + 100;
        pipes.push({
            x: canvas.width,
            gapY: gapY,
            scored: false
        });
    }
    
    // Update pipes
    for (let i = pipes.length - 1; i >= 0; i--) {
        pipes[i].x -= PIPE_SPEED;
        
        // Check collision
        if (pipes[i].x < bird.x + bird.size &&
            pipes[i].x + PIPE_WIDTH > bird.x) {
            if (bird.y < pipes[i].gapY || 
                bird.y + bird.size > pipes[i].gapY + PIPE_GAP) {
                endGame();
                return;
            }
        }
        
        // Score point
        if (!pipes[i].scored && pipes[i].x + PIPE_WIDTH < bird.x) {
            pipes[i].scored = true;
            score++;
            document.getElementById('score').textContent = score;
            soundManager.playScore();
        }
        
        // Remove off-screen pipes
        if (pipes[i].x + PIPE_WIDTH < 0) {
            pipes.splice(i, 1);
        }
    }
    
    frameCount++;
}

// Draw Everything
function draw() {
    // Sky gradient
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, '#87CEEB');
    gradient.addColorStop(0.7, '#E0F6FF');
    gradient.addColorStop(1, '#90EE90');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Background birthday text
    ctx.save();
    ctx.globalAlpha = 0.08;
    ctx.font = 'bold 70px Arial';
    ctx.fillStyle = '#FFD700';
    ctx.textAlign = 'center';
    ctx.fillText('🎉 HAPPY BIRTHDAY MANI 🎉', canvas.width / 2, canvas.height / 2);
    ctx.restore();
    
    // Draw pipes
    ctx.fillStyle = '#32CD32';
    ctx.strokeStyle = '#228B22';
    ctx.lineWidth = 3;
    
    pipes.forEach(pipe => {
        // Top pipe
        ctx.fillRect(pipe.x, 0, PIPE_WIDTH, pipe.gapY);
        ctx.strokeRect(pipe.x, 0, PIPE_WIDTH, pipe.gapY);
        
        // Top pipe cap
        ctx.fillStyle = '#228B22';
        ctx.fillRect(pipe.x - 5, pipe.gapY - 20, PIPE_WIDTH + 10, 20);
        
        // Bottom pipe
        ctx.fillStyle = '#32CD32';
        const bottomY = pipe.gapY + PIPE_GAP;
        const bottomHeight = canvas.height - GROUND_HEIGHT - bottomY;
        ctx.fillRect(pipe.x, bottomY, PIPE_WIDTH, bottomHeight);
        ctx.strokeRect(pipe.x, bottomY, PIPE_WIDTH, bottomHeight);
        
        // Bottom pipe cap
        ctx.fillStyle = '#228B22';
        ctx.fillRect(pipe.x - 5, bottomY, PIPE_WIDTH + 10, 20);
    });
    
    // Ground
    ctx.fillStyle = '#228B22';
    ctx.fillRect(0, canvas.height - GROUND_HEIGHT, canvas.width, GROUND_HEIGHT);
    ctx.strokeStyle = '#32CD32';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, canvas.height - GROUND_HEIGHT);
    ctx.lineTo(canvas.width, canvas.height - GROUND_HEIGHT);
    ctx.stroke();
    
    // Draw bird
    ctx.save();
    ctx.translate(bird.x + bird.size / 2, bird.y + bird.size / 2);
    const rotation = Math.min(Math.max(bird.velocity * 3, -30), 90);
    ctx.rotate((rotation * Math.PI) / 180);
    
    if (birdImage && birdImage.complete) {
        ctx.drawImage(birdImage, -bird.size / 2, -bird.size / 2, bird.size, bird.size);
    } else {
        // Default bird
        ctx.fillStyle = '#FFD700';
        ctx.beginPath();
        ctx.arc(0, 0, bird.size / 2, 0, Math.PI * 2);
        ctx.fill();
        
        // Eye
        ctx.fillStyle = 'black';
        ctx.beginPath();
        ctx.arc(bird.size / 4, -bird.size / 4, 3, 0, Math.PI * 2);
        ctx.fill();
        
        // Beak
        ctx.fillStyle = '#FF6347';
        ctx.beginPath();
        ctx.moveTo(bird.size / 2, 0);
        ctx.lineTo(bird.size / 2 + 10, -3);
        ctx.lineTo(bird.size / 2 + 10, 3);
        ctx.closePath();
        ctx.fill();
    }
    ctx.restore();
    
    // Countdown overlay
    if (inCountdown) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.font = 'bold 150px Arial';
        ctx.fillStyle = '#FFD700';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.shadowColor = 'rgba(0, 0, 0, 0.7)';
        ctx.shadowBlur = 15;
        
        if (countdownTimer > 0) {
            ctx.fillText(countdownTimer, canvas.width / 2, canvas.height / 2);
        } else {
            ctx.font = 'bold 80px Arial';
            ctx.fillStyle = '#00FF00';
            ctx.fillText('GO!', canvas.width / 2, canvas.height / 2);
        }
        ctx.shadowBlur = 0;
    }
    
    // Grace period indicator
    if (inGracePeriod && gameStarted) {
        ctx.font = 'bold 45px Arial';
        ctx.fillStyle = '#00FF00';
        ctx.textAlign = 'center';
        ctx.shadowColor = 'rgba(0, 0, 0, 0.8)';
        ctx.shadowBlur = 10;
        ctx.fillText(`🪶 No Gravity: ${graceTimer}s`, canvas.width / 2, 60);
        ctx.shadowBlur = 0;
    }
}

// Game Loop
function gameLoop() {
    update();
    draw();
    
    if (gameActive || inCountdown) {
        requestAnimationFrame(gameLoop);
    }
}

// Input Controls
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        e.preventDefault();
        flapBird();
    }
});

canvas.addEventListener('click', () => {
    flapBird();
});

canvas.addEventListener('touchstart', (e) => {
    e.preventDefault();
    flapBird();
});

// Initialize display
document.getElementById('bestScore').textContent = bestScore;
