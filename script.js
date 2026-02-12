// Level Configuration
const LEVELS = [
    // HOME ROW
    {
        id: 1,
        name: "HOME ROW - LEFT",
        chars: ['a', 's', 'd', 'f', 'g'],
        interval: 2000,
        practiceWords: ['sad', 'dad', 'fad', 'add', 'gas', 'gag', 'sag']
    },
    {
        id: '1b',
        name: "HOME ROW - LEFT WORDS",
        words: ['ads', 'gas', 'sag', 'fad', 'gaff', 'gag', 'gafs', 'as', 'fads', 'dads', 'dag', 'gad', 'dfg', 'asdf', 'gfsd', 'agfs', 'dasa'],
        chars: ['a', 's', 'd', 'f', 'g'],
        interval: 2200
    },
    {
        id: 2,
        name: "HOME ROW - RIGHT",
        chars: ['h', 'j', 'k', 'l', ';'],
        interval: 1800,
        practiceWords: ['has', 'had', 'hall', 'all', 'ask', 'dash', 'fall']
    },
    {
        id: '2b',
        name: "HOME ROW - RIGHT WORDS",
        words: ['hill', 'jill', 'kill', 'skill', 'hjk', 'jkh', 'klj', 'lkh', ';ll', 'hllj', 'kjh;', 'l;hk', 'jkhl', 'hjkl;', 'kj;h'],
        chars: ['h', 'j', 'k', 'l', ';'],
        interval: 2200
    },
    {
        id: 3,
        name: "HOME ROW - FULL",
        chars: ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';'],
        interval: 1500,
        practiceWords: ['flash', 'glass', 'salsa', 'alfalfa', 'slash', 'ask', 'half']
    },
    {
        id: 4,
        name: "HOME ROW - WORDS",
        words: ['ask', 'all', 'add', 'ads', 'dad', 'fad', 'fall', 'gas', 'glass', 'had', 'has', 'half', 'hall', 'jag', 'lad', 'lag', 'salad', 'sad', 'sash'],
        chars: ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';'], // For display
        interval: 2500,
        practiceWords: ['flask', 'jags', 'halls', 'salls', 'dash']
    },

    // TOP ROW
    {
        id: 5,
        name: "TOP ROW - LEFT",
        chars: ['q', 'w', 'e', 'r', 't'],
        interval: 2000,
        practiceWords: ['we', 'are', 'wet', 'art', 'tree', 'were', 'raw']
    },
    {
        id: '5b',
        name: "TOP ROW - LEFT WORDS",
        words: ['we', 'wet', 'ewe', 'tree', 'wee', 'writ', 'ret', 'qwert', 'trew', 'qwet', 'qret', 'tre', 'teew', 'tewq', 'ertw', 'rqwt', 'wertq', 'qwe', 'retw'],
        chars: ['q', 'w', 'e', 'r', 't'],
        interval: 2200
    },
    {
        id: 6,
        name: "TOP ROW - RIGHT",
        chars: ['p', 'o', 'i', 'u', 'y'],
        interval: 1800,
        practiceWords: ['you', 'up', 'pop', 'top', 'toy', 'pot', 'put']
    },
    {
        id: '6b',
        name: "TOP ROW - RIGHT WORDS",
        words: ['you', 'oui', 'pop', 'pip', 'toy', 'pup', 'up', 'op', 'yip', 'piu', 'yoyo', 'pi', 'ipo', 'puy', 'youp', 'puoy', 'poiu', 'opiy', 'piyu', 'uiop', 'oiu', 'pyu'],
        chars: ['p', 'o', 'i', 'u', 'y'],
        interval: 2200
    },
    {
        id: 7,
        name: "TOP ROW - FULL",
        chars: ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
        interval: 1500,
        practiceWords: ['type', 'try', 'row', 'to', 'pot', 'quit', 'power']
    },
    {
        id: '7b',
        name: "TOP ROW - FULL WORDS",
        words: ['type', 'try', 'row', 'to', 'pot', 'quit', 'power', 'quite', 'quote', 'wrote', 'outer'],
        chars: ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
        interval: 2200
    },
    {
        id: 8,
        name: "TOP ROW - HOME ROW combine WORDS",
        words: ['Wear', 'type', 'asked', 'goes', 'jokes', 'grew', 'pigs', 'had', 'gas', 'gut', 'oil', 'put', 'try', 'is', 'as', 'we', 'you', 'did', 'fall', 'sail', 'rush', 'hush', 'polish', 'squid', 'squash', 'jigsaw', 'tough', 'tougher', 'ought', 'guise', 'aged', 'also', 'arid', 'dark', 'dash', 'data', 'fads', 'fair', 'fees', 'gala', 'gaps', 'hard', 'jars', 'lags', 'oafs', 'oils', 'pals', 'rags', 'raid', 'real', 'said', 'slag', 'soil', 'star', 'tags', 'talk', 'task', 'tear', 'wear', 'year'],
        chars: ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'], // For display
        interval: 2500,
        practiceWords: ['writer', 'topper', 'witty', 'pepper', 'route']
    },

    // BOTTOM ROW
    {
        id: 9,
        name: "BOT ROW - LEFT",
        chars: ['z', 'x', 'c', 'v', 'b'],
        interval: 2000,
        practiceWords: ['cab', 'van', 'ban', 'vac', 'zag', 'bad', 'bed']
    },
    {
        id: '9b',
        name: "BOT ROW - LEFT WORDS",
        words: ['vex', 'cob', 'box', 'buzz', 'cuz', 'cub', 'ebb', 'bzz', 'vxc', 'cvx', 'xbc', 'zbc', 'vzz', 'vcbx', 'bxcv', 'zxvb', 'zvbc', 'cxvb', 'cvbn'],
        chars: ['z', 'x', 'c', 'v', 'b'],
        interval: 2200
    },
    {
        id: 10,
        name: "BOT ROW - RIGHT",
        chars: ['/', '.', ',', 'm', 'n'],
        interval: 1800,
        practiceWords: ['man', 'men', 'moon', 'monk', 'non', 'mom', 'nunu']
    },
    {
        id: '10b',
        name: "BOT ROW - RIGHT WORDS",
        words: ['no', 'on', 'moon', 'noon', 'mom', 'nom', 'mo', 'min', 'nmm', 'mmn', 'mn', 'nm', 'nono', 'momo', 'mnmn', 'nmnm', 'nnn', 'mmm'],
        chars: ['/', '.', ',', 'm', 'n'],
        interval: 2200
    },
    {
        id: 11,
        name: "BOT ROW - FULL",
        chars: ['z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.', '/'],
        interval: 1500,
        practiceWords: ['zone', 'van', 'box', 'name', 'man', 'bomb', 'comb']
    },
    {
        id: '11b',
        name: "BOT ROW - FULL WORDS",
        words: ['zone', 'van', 'box', 'name', 'man', 'bomb', 'comb', 'moon', 'zero', 'vax'],
        chars: ['z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.', '/'],
        interval: 2200
    },
    {
        id: 12,
        name: "BOT ROW - HOME ROW combine WORDS",
        words: ['has', 'as', 'ask', 'adds', 'dab', 'jazz', 'sad', 'glad', 'dash', 'glass', 'fall', 'call', 'cab', 'scan', 'damn', 'gabs', 'gals', 'slag', 'chalk', 'class', 'black', 'lack', 'flack', 'sack', 'mash', 'bash', 'cash', 'hash', 'slash', 'flash', 'calf', 'clan', 'clap', 'clad', 'crab', 'damn', 'dark', 'farm', 'fast', 'flag', 'flak', 'mask', 'slab', 'snag', 'stag', 'vang', 'vass', 'lack', 'lamb', 'land', 'lass', 'mazda', 'salsa', 'sass', 'vaca', 'zags'],
        chars: ['z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.', '/'], // For display
        interval: 2500,
        practiceWords: ['zoom', 'vroom', 'cacao', 'banana', 'mammal']
    }
];

class Game {
    constructor() {
        this.score = 0;
        this.lives = 3;
        this.levelIndex = 0; // Index in LEVELS array
        this.isActive = false;
        this.isPaused = false;
        this.unlimitedHealth = false;
        this.lastFrameTime = 0;
        this.gameSpeed = 1.0;

        // Practice Mode State
        this.isPracticeMode = false;
        this.practiceCount = 0;
        this.practiceTarget = 5;

        // DOM Elements
        this.scoreEl = document.getElementById('score');
        this.livesEl = document.getElementById('lives');
        this.levelEl = document.getElementById('level-display');
        this.gameArena = document.getElementById('game-arena');
        this.startScreen = document.getElementById('start-screen');
        this.gameOverScreen = document.getElementById('game-over-screen');
        this.pausedScreen = document.getElementById('paused-screen');
        this.finalScoreEl = document.getElementById('final-score');

        this.skipBtn = document.getElementById('skip-btn');
        this.restartLevelBtn = document.getElementById('restart-level-btn');
        this.prevBtn = document.getElementById('prev-btn');
        this.prevBtn = document.getElementById('prev-btn');
        this.pauseBtn = document.getElementById('pause-btn');
        this.healthBtn = document.getElementById('health-btn');
        this.resumeBtn = document.getElementById('resume-btn');

        this.levelSelect = document.getElementById('level-select');
        this.speedSlider = document.getElementById('speed-slider');
        this.speedVal = document.getElementById('speed-val');

        this.keyboardDeck = document.querySelector('.keyboard-deck');

        // Game Objects
        this.spawner = new Spawner(this);
        this.foods = []; // Active food items

        // Init logic
        this.populateLevelSelect();
        this.bindEvents();
    }

    populateLevelSelect() {
        LEVELS.forEach((level, index) => {
            const option = document.createElement('option');
            option.value = index;
            option.textContent = level.name;
            this.levelSelect.appendChild(option);
        });
    }

    bindEvents() {
        document.getElementById('start-btn').addEventListener('click', () => this.start());
        document.getElementById('restart-btn').addEventListener('click', () => this.reset());

        // Nav Controls
        this.skipBtn.addEventListener('click', () => {
            if (this.isActive && !this.isPaused) this.nextLevel();
        });
        this.restartLevelBtn.addEventListener('click', () => {
            if (this.isActive && !this.isPaused) this.restartLevel();
        });
        this.prevBtn.addEventListener('click', () => {
            if (this.isActive && !this.isPaused) this.prevLevel();
        });

        // Pause Controls
        this.pauseBtn.addEventListener('click', () => this.togglePause());
        this.resumeBtn.addEventListener('click', () => this.togglePause());

        // Unlimited Health Toggle
        this.healthBtn.addEventListener('click', () => this.toggleHealth());

        // Speed Slider
        this.speedSlider.addEventListener('input', (e) => {
            this.gameSpeed = parseFloat(e.target.value);
            this.speedVal.textContent = this.gameSpeed.toFixed(1);
        });

        window.addEventListener('keydown', (e) => this.handleInput(e));
        // Add "Escape" key to pause
        window.addEventListener('keydown', (e) => {
            if (e.key === "Escape" && this.isActive) this.togglePause();
        });
    }

    start() {
        this.isActive = true;
        this.isPaused = false;
        this.score = 0;
        this.lives = 3;
        this.isPracticeMode = false;
        this.practiceCount = 0;

        // Get selected level & speed
        this.levelIndex = parseInt(this.levelSelect.value) || 0;
        this.gameSpeed = parseFloat(this.speedSlider.value) || 1.0;

        this.foods = [];
        this.loadLevel();

        this.startScreen.classList.add('hidden');
        this.gameOverScreen.classList.add('hidden');
        this.pausedScreen.classList.add('hidden');

        // Start Loop
        this.lastFrameTime = performance.now();
        requestAnimationFrame((t) => this.loop(t));
    }

    togglePause() {
        if (!this.isActive) return;

        this.isPaused = !this.isPaused;

        if (this.isPaused) {
            this.pausedScreen.classList.remove('hidden');
            this.pauseBtn.classList.add('active-control');
        } else {
            this.pausedScreen.classList.add('hidden');
            this.pauseBtn.classList.remove('active-control');
            this.lastFrameTime = performance.now();
            requestAnimationFrame((t) => this.loop(t));
        }
    }

    toggleHealth() {
        this.unlimitedHealth = !this.unlimitedHealth;
        if (this.unlimitedHealth) {
            this.healthBtn.style.color = "#00ff00";
            this.healthBtn.style.borderColor = "#00ff00";
            this.healthBtn.style.boxShadow = "0 0 10px #00ff00";
        } else {
            this.healthBtn.style.color = "";
            this.healthBtn.style.borderColor = "";
            this.healthBtn.style.boxShadow = "";
        }
        this.updateUI();
    }

    loadLevel() {
        // Safety check
        if (this.levelIndex >= LEVELS.length) this.levelIndex = 0;
        if (this.levelIndex < 0) this.levelIndex = 0;

        const config = LEVELS[this.levelIndex];
        this.levelEl.textContent = config.name;
        this.levelEl.style.color = ""; // Reset color from practice
        this.spawner.setConfig(config);

        // Update Keyboard Visuals
        this.updateKeyboard(config.chars);

        // Flash level name effect
        this.levelEl.style.transform = "scale(1.5)";
        this.levelEl.style.color = "#fff";
        setTimeout(() => {
            this.levelEl.style.transform = "scale(1)";
            this.levelEl.style.color = "";
        }, 500);

        this.updateUI();
    }

    updateKeyboard(chars) {
        if (!this.keyboardDeck) return;

        this.keyboardDeck.innerHTML = '';
        const row = document.createElement('div');
        row.classList.add('key-row');

        chars.forEach(char => {
            const keyDiv = document.createElement('div');
            keyDiv.classList.add('key');
            keyDiv.dataset.key = char.toLowerCase();
            keyDiv.textContent = char.toUpperCase();
            row.appendChild(keyDiv);
        });

        this.keyboardDeck.appendChild(row);
    }

    startPractice() {
        this.isPracticeMode = true;
        this.practiceCount = 0;

        // Clear existing foods
        this.foods.forEach(f => f.destroy());
        this.foods = [];

        const config = LEVELS[this.levelIndex];
        // Use practiceWords if available, else fallback to something or skip
        const practiceWords = config.practiceWords || config.words || config.chars;

        // Create temporary config for Spawner
        const practiceConfig = {
            ...config,
            words: practiceWords,
            interval: config.interval * 1.2 // Slightly slower for practice?
        };

        this.spawner.setConfig(practiceConfig);

        // Visual indicator
        this.levelEl.textContent = "PRACTICE ROUND";
        this.levelEl.style.color = "#00f0ff";
        this.levelEl.style.transform = "scale(1.2)";

        this.updateUI();
    }

    restartLevel() {
        this.foods.forEach(f => f.destroy());
        this.foods = [];
        this.lives = 3;

        // Reset specific practice stats if we are restarts
        if (this.isPracticeMode) {
            this.practiceCount = 0;
            this.updateUI();
            // Maybe flash "Restarting Practice" logic here if needed
        }

        this.loadLevel();
        // Ensure UI updates
        this.updateUI();

        // Visual feedback
        this.gameArena.classList.add('shake');
        setTimeout(() => this.gameArena.classList.remove('shake'), 200);
    }

    nextLevel() {
        if (this.levelIndex < LEVELS.length - 1) {
            this.levelIndex++;
            this.foods.forEach(f => f.destroy()); // Clear screen
            this.foods = [];
            this.isPracticeMode = false;
            this.loadLevel();
        } else {
            console.log("Max level reached!");
        }
    }

    prevLevel() {
        if (this.levelIndex > 0) {
            this.levelIndex--;
            this.foods.forEach(f => f.destroy()); // Clear screen
            this.foods = [];
            this.loadLevel();
        }
    }

    reset() {
        // Clear arena
        this.gameArena.innerHTML = '';
        // Re-append screens 
        this.gameArena.appendChild(this.gameOverScreen);
        this.gameArena.appendChild(this.startScreen);
        this.gameArena.appendChild(this.pausedScreen);

        // Don't auto-start, let user choose level again
        this.startScreen.classList.remove('hidden');
        this.gameOverScreen.classList.add('hidden');
        this.pausedScreen.classList.add('hidden');
        this.startScreen.classList.remove('hidden');
        this.gameOverScreen.classList.add('hidden');
        this.pausedScreen.classList.add('hidden');
        this.isActive = false;
        this.isPracticeMode = false;
    }

    gameOver() {
        this.isActive = false;
        this.isPracticeMode = false;
        this.isPaused = false;
        this.finalScoreEl.textContent = this.score;
        this.gameOverScreen.classList.remove('hidden');
    }

    loop(timestamp) {
        if (!this.isActive || this.isPaused) return;

        const deltaTime = timestamp - this.lastFrameTime;
        this.lastFrameTime = timestamp;

        this.update(deltaTime);

        requestAnimationFrame((t) => this.loop(t));
    }

    update(deltaTime) {
        // Spawn Food (adjusted by Speed)
        this.spawner.update(deltaTime, this.gameSpeed);

        // Update Foods (adjusted by Speed)
        for (let i = this.foods.length - 1; i >= 0; i--) {
            const food = this.foods[i];
            food.update(deltaTime, this.gameSpeed);

            if (food.isMissed) {
                this.foods.splice(i, 1);
                this.loseLife();
            }
        }
    }

    handleInput(e) {
        if (!this.isActive || this.isPaused) return;

        const key = e.key.toLowerCase();

        // Find matching food (prioritize lowest/closest to bottom)
        // We filter for foods that start with the key
        const potentialTargets = this.foods.filter(f => !f.isSliced && f.text.toLowerCase().startsWith(key));

        if (potentialTargets.length > 0) {
            // Pick the one closest to bottom (highest Y)
            const target = potentialTargets.reduce((prev, current) => (prev.y > current.y) ? prev : current);

            const sliced = target.hit(key);
            this.highlightKey(key);

            if (sliced) {
                // If fully sliced (empty string remaining), remove it
                if (target.isCompleted) {
                    const index = this.foods.indexOf(target);
                    if (index > -1) {
                        this.foods.splice(index, 1);

                        if (this.isPracticeMode) {
                            this.practiceCount++;
                            this.updateUI();
                            if (this.practiceCount >= this.practiceTarget) {
                                // Practice Complete!
                                this.isPracticeMode = false;
                                this.nextLevel();
                            }
                        } else {
                            this.addScore();
                        }
                    }
                }
            }
        } else {
            // Miss/Penalty
        }
    }

    addScore() {
        this.score += 10;
        this.checkProgression();
        this.updateUI();
    }

    loseLife() {
        if (this.unlimitedHealth) return; // God mode

        this.lives--;
        this.updateUI();

        // Screen shake effect
        this.gameArena.classList.add('shake');
        setTimeout(() => this.gameArena.classList.remove('shake'), 200);

        if (this.lives <= 0) {
            this.gameOver();
        }
    }

    checkProgression() {
        // Auto-progress every 300 points or so
        if (!this.isPracticeMode && this.score > 0 && this.score % 300 === 0) {
            // Only trigger practice for Left/Right partial levels characters AND Full Row characters
            // New Indices (Total 20 levels):
            // 0: Home-L, 1: Home-L-W
            // 2: Home-R, 3: Home-R-W
            // 4: Home-Full, 5: Home-Words
            // 6: Top-L, 7: Top-L-W
            // 8: Top-R, 9: Top-R-W
            // 10: Top-Full, 11: Top-Full-W (New)
            // 12: Top-Home-W (Renamed)
            // 13: Bot-L, 14: Bot-L-W
            // 15: Bot-R, 16: Bot-R-W
            // 17: Bot-Full, 18: Bot-Full-W (New)
            // 19: Bot-Cumulative-W (Renamed)

            // Practice triggers: 0, 2, 6, 8, 10, 13, 15, 17
            const practiceLevels = [0, 2, 6, 8, 10, 13, 15, 17];

            if (practiceLevels.includes(this.levelIndex)) {
                this.startPractice();
            } else {
                this.nextLevel();
            }
        }
    }

    updateUI() {
        this.scoreEl.textContent = this.score;
        this.livesEl.textContent = this.unlimitedHealth ? '∞' : '❤'.repeat(this.lives);

        if (this.isPracticeMode) {
            this.levelEl.textContent = `PRACTICE: ${this.practiceCount}/${this.practiceTarget}`;
        }
    }

    highlightKey(key) {
        // Only works for single chars in the visualizer, might not work for symbols like ',' or '.' if not mapped
        // Just a best effort visual
        const keyEl = document.querySelector(`.key[data-key="${key}"]`);
        if (keyEl) {
            keyEl.classList.add('active');
            setTimeout(() => keyEl.classList.remove('active'), 150);
        }
    }
}

class Spawner {
    constructor(game) {
        this.game = game;
        this.timer = 0;
        this.config = LEVELS[0];
    }

    setConfig(config) {
        this.config = config;
        this.timer = 0;
    }

    update(deltaTime, gameSpeed) {
        // Adjust timer increment by gameSpeed (higher speed = faster timer = faster spawns)
        // OR adjust interval. Adjusting timer is simpler.
        this.timer += deltaTime * gameSpeed;

        if (this.timer >= this.config.interval) {
            this.spawn();
            this.timer = 0;
        }
    }

    spawn() {
        let content;
        if (this.config.words) {
            content = this.config.words[Math.floor(Math.random() * this.config.words.length)];
        } else {
            content = this.config.chars[Math.floor(Math.random() * this.config.chars.length)];
        }

        const food = new FoodItem(content, this.game.gameArena);
        this.game.foods.push(food);
    }
}

class FoodItem {
    constructor(text, container) {
        this.originalText = text;
        this.text = text; // Remaining text to type
        this.container = container;

        this.element = document.createElement('div');
        this.element.classList.add('food-item');
        this.updateDisplay();

        // Random horizontal position (10% to 80%) - adjust for wider words
        this.x = 10 + Math.random() * 70;
        this.y = -60;
        this.baseSpeed = 0.15 + Math.random() * 0.1;
        this.speed = this.baseSpeed;

        this.isCompleted = false;
        this.isMissed = false;

        this.element.style.left = `${this.x}%`;
        this.container.appendChild(this.element);
    }

    updateDisplay() {
        // Visual: Matched part dim/green, Remaining part regular
        // For simplicity, just show remaining text
        this.element.textContent = this.text.toUpperCase();

        // If word mode, maybe make it wider
        if (this.originalText.length > 1) {
            this.element.style.width = 'auto';
            this.element.style.padding = '0 15px';
        }
    }

    update(deltaTime, gameSpeed) {
        if (this.isCompleted) return;

        // Speed multiplier
        const currentSpeed = this.baseSpeed * gameSpeed;

        this.y += currentSpeed * deltaTime;
        this.element.style.top = `${this.y}px`;

        if (this.y > this.container.clientHeight) {
            this.isMissed = true;
            this.destroy();
        }
    }

    hit(char) {
        if (this.text.toLowerCase().startsWith(char)) {
            // Slice off first char
            this.text = this.text.substring(1);

            // Visual feedback for hit (pulse)
            this.element.style.transform = "scale(1.2)";
            setTimeout(() => this.element.style.transform = "scale(1)", 100);

            if (this.text.length === 0) {
                this.isCompleted = true;
                this.slice();
                return true; // Fully destroyed
            }

            this.updateDisplay();
            return false; // Still alive
        }
        return false;
    }

    slice() {
        this.element.classList.add('sliced');
        // Remove from DOM after animation
        setTimeout(() => {
            this.destroy();
        }, 200);
    }

    destroy() {
        if (this.element.parentNode) {
            this.element.parentNode.removeChild(this.element);
        }
    }
}

// Init Game
window.onload = () => {
    const game = new Game();
};
