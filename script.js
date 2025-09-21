let currentScene = 1;

function nextScene() {
    if (currentScene <= 13) {
        document.getElementById(`scene${currentScene}`).classList.remove("active");
        currentScene++;
        const next = document.getElementById(`scene${currentScene}`);
        if (next) {
            next.classList.add("active");
        }
    }
}

function showYellowFlowers() {
    document.getElementById(`scene14`).classList.remove("active");
    document.getElementById(`scene15`).classList.add("active");
    currentScene = 15; // Actualiza el contador de escena
}

function goToStart() {
    document.getElementById(`scene${currentScene}`).classList.remove("active");
    currentScene = 1;
    document.getElementById(`scene${currentScene}`).classList.add("active");
}

function playAudio() {
    const audio = document.getElementById("background-music");
    audio.play();
}

const heartsContainer = document.getElementById("hearts-container");

function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    
    // Corazones azules para la escena 3 y 9
    if (currentScene === 3 || currentScene === 9) {
        heart.classList.add("blue");
        heart.innerHTML = "💙";
    } else {
        heart.classList.add("red");
        heart.innerHTML = "❤️";
    }

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 20 + 10 + "px";
    heart.style.animationDuration = 3 + Math.random() * 3 + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6000);
}

setInterval(createHeart, 500);