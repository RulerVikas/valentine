/* ---------------------------------------
   🌹 MUSIC SYSTEM
---------------------------------------- */
const song1 = document.getElementById("song1");   // Home + Events
const song2 = document.getElementById("song2");   // About section
const startMusicBtn = document.getElementById("startMusicBtn");
const musicOverlay = document.getElementById("musicOverlay");
const playSpecialSongBtn = document.getElementById("playSpecialSong");

// Prevent both songs from playing together
function stopAllMusic() {
    song1.pause();
    song2.pause();
}

// Start homepage music
startMusicBtn.addEventListener("click", () => {
    musicOverlay.style.display = "none";
    stopAllMusic();
    song1.currentTime = 0;
    song1.play();
});

// About-section special music
playSpecialSongBtn.addEventListener("click", () => {
    stopAllMusic();
    song2.currentTime = 0;
    song2.play();
});

/* Auto-switch music by scroll section */
window.addEventListener("scroll", () => {
    const aboutSection = document.getElementById("about");
    const rect = aboutSection.getBoundingClientRect();

    if (rect.top < window.innerHeight / 2) {
        // Switch to song2
        if (!song2.paused) return;
        stopAllMusic();
        song2.play();
    } else {
        // Switch back to song1
        if (!song1.paused) return;
        stopAllMusic();
        song1.play();
    }
});

/* ---------------------------------------
   ⌨️ TYPEWRITER EFFECT
---------------------------------------- */
const typewriterText = [
    "Love has no distance… only connection ❤️",
    "You are the poem my heart writes every day 💕",
    "Every moment with you feels magical ✨"
];
let i = 0, j = 0;
const speed = 70;

function typeEffect() {
    if (i < typewriterText.length) {
        if (j < typewriterText[i].length) {
            document.getElementById("typewriter").innerHTML += typewriterText[i].charAt(j);
            j++;
            setTimeout(typeEffect, speed);
        } else {
            j = 0;
            i++;
            setTimeout(() => {
                document.getElementById("typewriter").innerHTML = "";
                typeEffect();
            }, 2000);
        }
    }
}
typeEffect();

/* ---------------------------------------
   🌟 SCROLL REVEAL CARDS
---------------------------------------- */
const cards = document.querySelectorAll(".card");

function revealCards() {
    cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        if (rect.top < window.innerHeight - 80) {
            card.style.opacity = "1";
            card.style.transform = "translateY(0px)";
        }
    });
}
window.addEventListener("scroll", revealCards);

/* ---------------------------------------
   🎁 GIFT BOX ANIMATION
---------------------------------------- */
const giftBox = document.getElementById("giftBox");

giftBox.addEventListener("click", () => {
    // Create multiple hearts flying out
    for (let i = 0; i < 15; i++) {
        let heart = document.createElement("div");
        heart.classList.add("heart");
        heart.style.left = (80 + Math.random() * 40) + "px";
        heart.style.top = "80px";
        giftBox.appendChild(heart);

        setTimeout(() => heart.remove(), 2500);
    }

    // Trigger fireworks + proposal after delay
    setTimeout(() => {
        createFireworks();
        showProposal();
    }, 1500);
});

/* ---------------------------------------
   🎆 FIREWORKS
---------------------------------------- */
function createFireworks() {
    for (let i = 0; i < 15; i++) {
        const firework = document.createElement("div");
        firework.classList.add("firework");

        firework.style.left = Math.random() * window.innerWidth + "px";
        firework.style.top = Math.random() * window.innerHeight + "px";

        document.body.appendChild(firework);

        setTimeout(() => firework.remove(), 1200);
    }
}

/* ---------------------------------------
   💍 FINAL PROPOSAL POPUP
---------------------------------------- */
function showProposal() {
    const popup = document.getElementById("proposalPopup");
    popup.style.display = "flex";
}

/* ---------------------------------------
   🌹 FALLING PETALS
---------------------------------------- */
const petalsContainer = document.querySelector(".petals");

function createPetal() {
    const petal = document.createElement("div");
    petal.innerHTML = "🌸";
    petal.style.position = "absolute";
    petal.style.left = Math.random() * window.innerWidth + "px";
    petal.style.fontSize = (20 + Math.random() * 20) + "px";
    petal.style.animation = `fall ${3 + Math.random() * 5}s linear forwards`;

    petalsContainer.appendChild(petal);

    setTimeout(() => petal.remove(), 8000);
}
setInterval(createPetal, 400);

const fallStyle = document.createElement("style");
fallStyle.innerHTML = `
@keyframes fall {
    0% { transform: translateY(-50px) rotate(0); opacity: 1; }
    100% { transform: translateY(100vh) rotate(200deg); opacity: 0; }
}`;
document.head.appendChild(fallStyle);

/* ---------------------------------------
   ❤️ HEART CURSOR TRAIL
---------------------------------------- */
const canvas = document.getElementById("heartCanvas");
const ctx = canvas.getContext("2d");

canvas.width = innerWidth;
canvas.height = innerHeight;

let hearts = [];

function drawHeart(x, y, size) {
    ctx.save();
    ctx.fillStyle = "rgba(255,0,102,0.8)";
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + size / 2, y - size / 2, x + size, y + size / 3, x, y + size);
    ctx.bezierCurveTo(x - size, y + size / 3, x - size / 2, y - size / 2, x, y);
    ctx.fill();
    ctx.restore();
}

window.addEventListener("mousemove", (e) => {
    hearts.push({
        x: e.clientX,
        y: e.clientY,
        size: 10 + Math.random() * 10,
        alpha: 1
    });
});

function animateHearts() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    hearts = hearts.filter(h => h.alpha > 0);

    hearts.forEach(h => {
        drawHeart(h.x, h.y, h.size);
        h.y -= 1;
        h.alpha -= 0.02;
    });

    requestAnimationFrame(animateHearts);
}
animateHearts();

/* Resize Canvas on Window Resize */
window.addEventListener("resize", () => {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
});
