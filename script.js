function checkKey() {
    const key = document.getElementById('secretKey').value.toLowerCase();
    const errorMsg = document.getElementById('errorMessage');

    if (key === 'cutie') {
        const music = document.getElementById('bgMusic');
        if (music) {
            music.play().catch(error => console.log("Audio play failed: ", error));
            // Store playing state in sessionStorage if needed, or rely on autoplay on next page
            sessionStorage.setItem('musicPlaying', 'true');
        }
        window.location.href = 'question.html';
    } else {
        errorMsg.textContent = "Oops, wrong key! 🥺 Try again!";
        errorMsg.style.animation = "shake 0.5s ease";
        setTimeout(() => {
            errorMsg.style.animation = "none";
        }, 500);
    }
}

// Add shake animation to CSS dynamically if not present
const styleSheet = document.createElement("style");
styleSheet.innerText = `
@keyframes shake {
    0% { transform: translateX(0); }
    25% { transform: translateX(-5px); }
    50% { transform: translateX(5px); }
    75% { transform: translateX(-5px); }
    100% { transform: translateX(0); }
}
`;
document.head.appendChild(styleSheet);


// Question Page Logic
const noBtn = document.getElementById('noBtn');
if (noBtn) {
    noBtn.addEventListener('mouseover', moveButton);
    noBtn.addEventListener('click', moveButton);
}

function moveButton() {
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);

    noBtn.style.position = 'absolute';
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
}

// Message Page Logic
function typeMessage() {
    const textElement = document.getElementById('typedText');
    if (!textElement) return;

    const message = `My Dearest,

From the moment I met you, my world became brighter. 
You are the reason for my smile and the beat in my heart. 
Every day with you is a beautiful adventure.

I love you more than words can say. 💖

Forever yours,
Your Cutie`;

    let index = 0;
    textElement.textContent = ''; // Clear initial text
    textElement.classList.add('typing-cursor');

    function type() {
        if (index < message.length) {
            textElement.textContent += message.charAt(index);
            index++;
            setTimeout(type, 50); // Typing speed
        } else {
            textElement.classList.remove('typing-cursor');
        }
    }
    type();
}

// Background Hearts
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart-bg');
    heart.innerHTML = '💖';
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = Math.random() * 3 + 2 + "s"; // 2-5s duration
    heart.style.fontSize = Math.random() * 20 + 10 + "px"; // 10-30px size

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 5000);
}

setInterval(createHeart, 300);

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Add Enter key support for password
    const input = document.getElementById('secretKey');
    if (input) {
        input.addEventListener('keypress', function (e) {
            if (e.key === 'Enter') {
                checkKey();
            }
        });
    }

    // Auto-start typing if on message page
    const typeContainer = document.getElementById('typedText');
    if (typeContainer) {
        typeMessage();
    }

    // Unified Music Handling
    const music = document.getElementById('bgMusic');
    if (music) {
        music.volume = 0.2; // Low volume

        // Restore playback position
        const storedTime = sessionStorage.getItem('musicTime');
        if (storedTime) {
            music.currentTime = parseFloat(storedTime);
        }

        // Save position before unloading
        window.addEventListener('beforeunload', () => {
            sessionStorage.setItem('musicTime', music.currentTime);
        });

        const playPromise = music.play();

        if (playPromise !== undefined) {
            playPromise.then(_ => {
                console.log("Audio started automatically");
            }).catch(error => {
                console.log("Audio autoplay prevented. Waiting for interaction.");
                document.addEventListener('click', () => {
                    music.play();
                }, { once: true });
            });
        }
    }
});
