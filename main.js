// 🚀 MAIN JAVASCRIPT LOGIC

// Initialize everything when the script loads
function init() {
    initLoadingScreen();
    initParticles();
    initTypewriter();
    initMusicToggle();
    initCakeLogic();
    initScrollAnimations();
    initVaultLogic();
    initQuiz();
    initSecretPrank();
    initGlobalInteraction();
}



// 🎵 GLOBAL INTERACTION (FOR AUDIO)
function initGlobalInteraction() {
    const music = document.getElementById('bg-music');
    const startBtn = document.getElementById('start-day-btn');
    let interacted = false;

    const startMusic = (e) => {
        if (interacted) return;

        music.play().then(() => {
            interacted = true;
        }).catch(err => {
            console.warn("Audio playback failed.", err);
        });
    };

    // Listen on multiple events for maximum chance
    window.addEventListener('click', startMusic);
    window.addEventListener('touchstart', startMusic);
    window.addEventListener('scroll', startMusic, { once: true });

    if (startBtn) {
        startBtn.addEventListener('click', (e) => {
            if (typeof createConfetti === 'function') createConfetti();
            startMusic(e);
        });
    }
}

// 1️⃣ LOADING SCREEN
function initLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    const loadingText = loadingScreen?.querySelector('.loading-text');
    if (!loadingScreen || !loadingText) return;

    const messages = [
        "Connecting to your girlfriend's heart...",
        "Downloading girlfriend's sass levels... 99%",
        "Deleting all other boys from existence...",
        "Calculated distance... (Error: Heart is too close)",
        "Preparing virtual hugs... Please wait.",
        "Almost there! Just one more heart-beat..."
    ];

    let msgIndex = 0;
    const interval = setInterval(() => {
        msgIndex = (msgIndex + 1) % messages.length;
        loadingText.innerText = messages[msgIndex];
    }, 600);

    setTimeout(() => {
        clearInterval(interval);
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.style.display = 'none'; // Ensure it's fully gone
            document.body.style.overflow = 'auto';
        }, 1000);
    }, 4500);
}

// 🌸 FLOATING PARTICLES
function initParticles() {
    const container = document.getElementById('particles-container');
    if (!container) return;
    const particleCount = 20;
    const colors = ['#FFD1DC', '#E6E6FA', '#B2E2F2', '#FF8C94']; // Removed #FFFDD0
    for (let i = 0; i < particleCount; i++) {
        createParticle(container, colors);
    }
}

function createParticle(container, colors) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    const size = Math.random() * 10 + 5;
    const left = Math.random() * 100;
    const duration = Math.random() * 10 + 10;
    const delay = Math.random() * 5;

    particle.innerHTML = '✨';
    particle.style.fontSize = `${size}px`;
    particle.style.left = `${left}vw`;
    particle.style.bottom = `-20px`;
    particle.style.animationDuration = `${duration}s`;
    particle.style.animationDelay = `${delay}s`;
    particle.style.opacity = Math.random() * 0.5 + 0.3;
    particle.style.color = colors[Math.floor(Math.random() * colors.length)];

    container.appendChild(particle);

    setTimeout(() => {
        particle.remove();
        createParticle(container, colors);
    }, (duration + delay) * 1000);
}

// ⌨️ TYPEWRITER EFFECT
function initTypewriter() {
    const text = "Even if we’re miles apart… today I’m right there with you.";
    const element = document.getElementById('typewriter');
    if (!element) return;
    let i = 0;

    function speed() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(speed, 50);
        }
    }
    setTimeout(speed, 5000); // Start after loading
}

// 🎵 MUSIC TOGGLE
function initMusicToggle() {
    const music = document.getElementById('bg-music');
    const toggle = document.getElementById('music-toggle');
    if (!music || !toggle) return;
    const status = toggle.querySelector('.status');
    let isPlaying = false;

    toggle.addEventListener('click', () => {
        if (isPlaying) {
            music.pause();
            status.innerText = 'OFF';
        } else {
            music.play().catch(() => console.log("Audio play blocked"));
            status.innerText = 'ON';
        }
        isPlaying = !isPlaying;
    });
}

// 🎂 CAKE LOGIC
function initCakeLogic() {
    const cake = document.getElementById('cake');
    const candle = document.getElementById('candle');
    const flame = document.getElementById('flame');
    const message = document.getElementById('cake-message');
    if (!cake || !candle || !flame || !message) return;
    let state = 0;

    cake.addEventListener('click', () => {
        if (state === 0) {
            candle.style.display = 'block';
            flame.style.display = 'block';
            cake.style.boxShadow = '0 0 30px rgba(255, 204, 0, 0.4)';
            state = 1;
        } else if (state === 1) {
            flame.style.display = 'none';
            cake.style.boxShadow = 'inset 0 -5px 0 rgba(0,0,0,0.05)';
            message.style.opacity = '1';
            createConfetti();
            state = 2;
        }
    });
}

function createConfetti() {
    const colors = ['#FFD1DC', '#E6E6FA', '#B2E2F2', '#FFFDD0', '#FF8C94'];
    for (let i = 0; i < 80; i++) {
        const c = document.createElement('div');
        c.style.position = 'fixed';
        c.style.left = '50%';
        c.style.top = '50%';
        c.style.width = Math.random() * 10 + 5 + 'px';
        c.style.height = Math.random() * 10 + 5 + 'px';
        c.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        c.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
        c.style.zIndex = '1000';
        c.style.pointerEvents = 'none';
        document.body.appendChild(c);

        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 15 + 10;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity - 5;

        let x = 0; y = 0; opacity = 1;
        const anim = setInterval(() => {
            x += vx; y += vy;
            c.style.transform = `translate(${x}px, ${y}px) rotate(${x}deg)`;
            opacity -= 0.01;
            c.style.opacity = opacity;
            if (opacity <= 0) { clearInterval(anim); c.remove(); }
        }, 16);
    }
}

// 📜 SCROLL ANIMATIONS
function initScrollAnimations() {
    const sections = document.querySelectorAll('.section');
    const startBtn = document.getElementById('start-day-btn');
    if (!sections.length || !startBtn) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('active');
        });
    }, { threshold: 0.1 });

    sections.forEach(section => observer.observe(section));
    startBtn.addEventListener('click', () => {
        document.getElementById('celebration-room')?.scrollIntoView({ behavior: 'smooth' });
    });
}

// 🔐 VAULT LOGIC
function initVaultLogic() {
    const btn = document.getElementById('unlock-btn');
    const input = document.getElementById('vault-password');
    const messageArea = document.getElementById('vault-message');
    const lockIcon = document.getElementById('vault-lock');
    const heartfeltText = document.getElementById('heartfelt-message');
    if (!btn || !input || !messageArea || !lockIcon || !heartfeltText) return;

    btn.addEventListener('click', () => {
        if (input.value.toLowerCase() === "puchku") {
            document.getElementById('vault-input-area')?.classList.add('hidden');
            messageArea.classList.remove('hidden');
            lockIcon.innerHTML = '🔓';
            lockIcon.classList.add('unlocked');
            triggerHeartfeltTyping(heartfeltText);
        } else {
            alert("Oops! Think of that special word... 💖");
        }
    });
}

function triggerHeartfeltTyping(element) {
    const text = "My Dearest Heart, \n\nFrom our first 'Hi' on Telegram to this very moment, our journey has been my favorite story. I still remember when you thought you had to choose between me and your studies... I'm so glad I didn't let you go. Seeing you succeed and get into IIT was one of my proudest moments. \n\nNow, even with the distance between our colleges, my love for you only grows stronger. We fight, we laugh, and we love—and I wouldn't have it any other way. I love you more than words can say. Happy Birthday, my IITian! ❤️";
    let i = 0; element.innerHTML = "";
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i) === '\n' ? '<br>' : text.charAt(i);
            i++; setTimeout(type, 30);
        }
    }
    type();
}

// 🧩 QUIZ LOGIC
const questions = [
    { q: "Where did we first talk?", a: ["Instagram", "Telegram", "WhatsApp", "On a cloud"], c: 1 },
    { q: "Who said 'I love you' first?", a: ["Me (Your Girl)", "You (The Birthday Boy)", "Both at once", "Still waiting..."], c: 1 },
    { q: "Who gets jealous faster?", a: ["Me (Obviously)", "You (Mr. Cool)", "Our future puppy", "None of us"], c: 0 },
    { q: "What's my favorite thing about you?", a: ["Your smile", "Your voice", "Your heart", "All of the above (Duh!)"], c: 3 },
    { q: "Who is the funniest one in the relationship?", a: ["Me (I'm a comedian)", "You (By accident)", "Both of us (Power duo)", "The phone screen"], c: 0 },
    { q: "If we were in a horror movie, who survives?", a: ["Me (I'd run)", "You (You'd fight)", "Neither (We'd be hugging)", "The ghost (Because we're too cute)"], c: 2 }
];
let currentQ = 0;

function initQuiz() {
    showQuestion();
}

function showQuestion() {
    const qContent = document.getElementById('quiz-content');
    const questionEl = document.getElementById('question');
    const optionsDiv = document.getElementById('options');
    if (!qContent || !questionEl || !optionsDiv) return;

    const q = questions[currentQ];
    questionEl.innerText = q.q;
    optionsDiv.innerHTML = "";

    q.a.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.innerText = opt;
        btn.style.margin = '5px';
        btn.onclick = () => checkQuizAnswer(idx);
        optionsDiv.appendChild(btn);
    });
}

function checkQuizAnswer(idx) {
    const feedback = document.getElementById('quiz-feedback');
    if (!feedback) return;
    if (idx === questions[currentQ].c) {
        feedback.innerText = "Correct! You know us so well! 🥰";
        currentQ++;
        if (currentQ < questions.length) {
            setTimeout(() => { feedback.innerText = ""; showQuestion(); }, 1500);
        } else {
            feedback.innerText = "Wow! You passed the love test! 🏆 Scroll down for your prize!";
        }
    } else {
        feedback.innerText = "Wrong! Are you sure? Try again! 😂";
    }
}

// 🧺 CATCH MY LOVE GAME
let catchScore = 0;
let catchGameActive = false;
window.startCatchGame = function () {
    if (catchGameActive) return;
    catchGameActive = true;
    catchScore = 0;
    const scoreEl = document.getElementById('score');
    const feedback = document.getElementById('catch-feedback');
    const area = document.getElementById('catch-game-area');
    const basket = document.getElementById('basket');
    if (!scoreEl || !feedback || !area || !basket) return;

    scoreEl.innerText = `Score: ${catchScore}`;
    feedback.innerText = "";

    const updateBasket = (clientX) => {
        const rect = area.getBoundingClientRect();
        let x = clientX - rect.left - 25;
        x = Math.max(0, Math.min(x, rect.width - 50));
        basket.style.left = `${x}px`;
    };

    const mouseHandler = (e) => updateBasket(e.clientX);
    const touchHandler = (e) => { updateBasket(e.touches[0].clientX); e.preventDefault(); };

    area.addEventListener('mousemove', mouseHandler);
    area.addEventListener('touchstart', touchHandler, { passive: false });
    area.addEventListener('touchmove', touchHandler, { passive: false });

    const spawnInterval = setInterval(() => {
        if (!catchGameActive) { clearInterval(spawnInterval); return; }
        spawnHeart(area, basket);
    }, 800);

    setTimeout(() => {
        catchGameActive = false;
        clearInterval(spawnInterval);
        area.removeEventListener('mousemove', mouseHandler);
        area.removeEventListener('touchstart', touchHandler);
        area.removeEventListener('touchmove', touchHandler);
        showCatchResult();
    }, 15000);
};

function spawnHeart(area, basket) {
    const heart = document.createElement('div');
    heart.innerHTML = '❤️';
    heart.style.position = 'absolute';
    heart.style.top = '-50px';
    heart.style.left = `${Math.random() * (area.clientWidth - 30)}px`;
    heart.style.fontSize = '2rem';
    heart.style.transition = 'top 4s linear';
    heart.style.zIndex = '5';
    area.appendChild(heart);

    requestAnimationFrame(() => requestAnimationFrame(() => {
        heart.style.top = `${area.clientHeight + 50}px`;
    }));

    const checkInterval = setInterval(() => {
        const hRect = heart.getBoundingClientRect();
        const bRect = basket.getBoundingClientRect();
        if (hRect.bottom >= bRect.top + 10 && hRect.right >= bRect.left && hRect.left <= bRect.right && hRect.top <= bRect.bottom) {
            catchScore++;
            document.getElementById('score').innerText = `Score: ${catchScore}`;
            heart.remove(); clearInterval(checkInterval);
        } else if (hRect.top > area.clientHeight + 50) {
            heart.remove(); clearInterval(checkInterval);
        }
    }, 50);
}

function showCatchResult() {
    const feedback = document.getElementById('catch-feedback');
    if (!feedback) return;
    if (catchScore === 0) feedback.innerText = "0 hearts? Distracted by my beauty? 😂";
    else if (catchScore < 10) feedback.innerText = "Hmm, almost there! 😉";
    else feedback.innerText = "Perfect score! 😍 Now catch me for real!";
}

// 🎁 SECRET BUTTON PRANK
function initSecretPrank() {
    const secretBtn = document.getElementById('secret-btn');
    if (!secretBtn) return;
    secretBtn.addEventListener('mouseover', () => {
        const x = Math.random() * (window.innerWidth - 100);
        const y = Math.random() * (window.innerHeight - 50);
        secretBtn.style.position = 'fixed';
        secretBtn.style.left = `${x}px`;
        secretBtn.style.top = `${y}px`;
        secretBtn.innerText = "Can't catch me! 😜";
    });
    secretBtn.addEventListener('click', () => alert("Superhero! ❤️"));
}

// Start
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
