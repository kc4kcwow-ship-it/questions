// --- 0. Welcome Logic & Background Music Trigger ---
let bgMusicStarted = false;

function startJourney() {
    if (!bgMusicStarted) {
        document.getElementById('bg-music').play();
        document.getElementById('bg-music').volume = 0.4; 
        bgMusicStarted = true;
    }
    
    document.getElementById('welcome-screen').classList.remove('active');
    document.getElementById('math-screen').classList.add('active');
}

// --- 1. Math Game Logic ---
let loveScore = 2;

function doubleLove() {
    loveScore *= 2;
    document.getElementById('love-btn').innerText = loveScore + " times 💖"; 
    
    if (loveScore >= 2048) {
        setTimeout(() => {
            document.getElementById('math-screen').classList.remove('active');
            document.getElementById('menu-screen').classList.add('active');
        }, 500);
    }
}

// --- Navigation Logic & Progress Tracking ---
function openScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
}

let completed = { 1: false, 2: false, 3: false };

function returnToMenu(optionNumber) {
    completed[optionNumber] = true;
    
    document.querySelectorAll('video').forEach(video => {
        video.pause();
        video.currentTime = 0;
        video.style.display = 'none';
    });
    
    if (completed[1] && completed[2] && completed[3]) {
        openScreen('finale-screen');
    } else {
        openScreen('menu-screen');
    }
}

// --- 2. Video Logic (UPDATED) ---
function playKissVideo() {
    let count = document.getElementById('kiss-count').value;
    if (count > 0 && count <= 5) {
        let player = document.getElementById('kiss-player');
        player.src = `videos/kiss-${count}.mp4`; 
        player.style.display = 'block';
        player.play();
    }
}

// The New Back-to-Back Pick-up Line Logic
let currentCategory = '';
let sequenceStep = 1;

function playLineSequence(category) {
    currentCategory = category;
    sequenceStep = 1;
    
    let player = document.getElementById('line-player');
    
    // Loads and plays the first video
    player.src = `videos/${currentCategory}-1.mp4`;
    player.style.display = 'block';
    player.play();
    
    // Automatically loads and plays the second video when the first one ends
    player.onended = function() {
        if (sequenceStep === 1) {
            sequenceStep = 2;
            player.src = `videos/${currentCategory}-2.mp4`;
            player.play();
        }
    };
}

// --- 3. Photo Catch Game Logic ---
let caughtCount = 0;
let gameTimer;
let moveInterval;

function startPhotoGame() {
    document.getElementById('photo-intro').style.display = 'block';
    document.getElementById('game-area').style.display = 'none';
    document.getElementById('photo-gallery').style.display = 'none';
    caughtCount = 0;
}

function beginCatchGame() {
    document.getElementById('photo-intro').style.display = 'none';
    const gameArea = document.getElementById('game-area');
    gameArea.style.display = 'block';
    
    let timeLeft = 15; 
    gameArea.innerHTML = `<h3 id="timer-display" class="glow-text">Time: ${timeLeft}s ⏳ | Caught: 0/7 🥝</h3>`;
    
    for(let i=0; i<7; i++) {
        let icon = document.createElement('div');
        icon.className = 'catch-icon';
        
        icon.innerHTML = '🥝';
        icon.style.fontSize = '35px';
        icon.style.display = 'flex';
        icon.style.alignItems = 'center';
        icon.style.justifyContent = 'center';
        
        icon.style.top = Math.random() * 70 + '%'; 
        icon.style.left = Math.random() * 70 + '%';
        icon.onclick = function() {
            this.style.transform = 'scale(0)';
            setTimeout(() => this.style.display = 'none', 200);
            caughtCount++;
            updateDisplay(timeLeft);
            if(caughtCount === 7) winGame();
        };
        gameArea.appendChild(icon);
    }

    moveInterval = setInterval(() => {
        document.querySelectorAll('.catch-icon').forEach(icon => {
            if (icon.style.display !== 'none') {
                icon.style.top = Math.random() * 70 + '%';
                icon.style.left = Math.random() * 70 + '%';
            }
        });
    }, 1200);

    updateDisplay(timeLeft);
    gameTimer = setInterval(() => {
        timeLeft--;
        updateDisplay(timeLeft);
        if (timeLeft <= 0) {
            clearInterval(gameTimer);
            clearInterval(moveInterval);
            if (caughtCount < 7) {
                alert("Time's up! Don't worry, try again. You got this! 💪");
                document.querySelectorAll('.catch-icon').forEach(el => el.remove());
                beginCatchGame(); 
            }
        }
    }, 1000);
}

function updateDisplay(time) {
    let display = document.getElementById('timer-display');
    if(display) display.innerText = `Time: ${time}s ⏳ | Caught: ${caughtCount}/7 🥝`;
}

function winGame() {
    clearInterval(gameTimer);
    clearInterval(moveInterval);
    document.getElementById('game-area').style.display = 'none';
    document.getElementById('photo-gallery').style.display = 'block';
    document.querySelectorAll('.catch-icon').forEach(el => el.remove());
}

// --- 4. Finale Logic ---
let finaleStep = 1;
function nextFinaleStep() {
    let text = document.getElementById('finale-text');
    if (finaleStep === 1) {
        text.innerText = "A little bit more... 💕";
        finaleStep++;
    } else if (finaleStep === 2) {
        text.innerText = "Listen closely... 🎧";
        document.getElementById('finale-audio').play();
        finaleStep++;
    }
}

// --- 5. Smart Background Music Controller (UPDATED) ---
document.addEventListener("DOMContentLoaded", () => {
    const bgMusic = document.getElementById('bg-music');
    const mediaElements = document.querySelectorAll('video, #finale-audio');

    mediaElements.forEach(media => {
        media.addEventListener('play', () => {
            bgMusic.pause();
        });
        
        media.addEventListener('ended', () => {
            // Adds a tiny delay so the music doesn't glitch when switching between videos
            setTimeout(() => {
                let anyPlaying = false;
                document.querySelectorAll('video, #finale-audio').forEach(m => {
                    if (!m.paused && !m.ended) anyPlaying = true;
                });
                if (!anyPlaying) {
                    bgMusic.play();
                }
            }, 100);
        });

        media.addEventListener('pause', () => {
            if (!media.ended) {
                bgMusic.play();
            }
        });
    });
});

// --- 6. Image Enlarge Logic ---
function enlargeImage(imageSrc) {
    document.getElementById('enlarged-img').src = imageSrc;
    document.getElementById('image-modal').style.display = 'flex';
}

function closeImageModal() {
    document.getElementById('image-modal').style.display = 'none';
}