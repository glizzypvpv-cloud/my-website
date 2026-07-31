// ==========================
// CLOCK
// ==========================

function updateClock(){

    const now = new Date();

    let h = String(now.getHours()).padStart(2,"0");
    let m = String(now.getMinutes()).padStart(2,"0");
    let s = String(now.getSeconds()).padStart(2,"0");

    document.getElementById("clock").innerHTML =
    h + ":" + m + ":" + s;

}

updateClock();

setInterval(updateClock,1000);


// ==========================
// SKILLS
// ==========================

const progressBars = document.querySelectorAll(".progress");

progressBars.forEach(bar => {

    const progress = bar.getAttribute("data-progress");

    bar.style.width = progress + "%";

});


// ==========================
// EXPLORE BUTTON
// ==========================

const enterBtn = document.getElementById("enterBtn");

enterBtn.addEventListener("click", function(){

    document.getElementById("about").scrollIntoView({
        behavior: "smooth"
    });

});
// ==========================
// ANIMATED PARTICLE BACKGROUND
// ==========================

tsParticles.load("tsparticles", {

    background: {
        color: {
            value: "#070b12"
        }
    },

    fpsLimit: 60,

    particles: {

        number: {
            value: 80,
            density: {
                enable: true,
                area: 900
            }
        },

        color: {
            value: "#00bfff"
        },

        shape: {
            type: "circle"
        },

        opacity: {
            value: 0.6,
            random: true
        },

        size: {
            value: {
                min: 1,
                max: 3
            },
            random: true
        },

        links: {

            enable: true,

            distance: 150,

            color: "#00bfff",

            opacity: 0.25,

            width: 1

        },

        move: {

            enable: true,

            speed: 1,

            direction: "none",

            random: false,

            straight: false,

            outModes: {
                default: "bounce"
            }

        }

    },

    interactivity: {

        events: {

            onHover: {

                enable: true,

                mode: "grab"

            },

            onClick: {

                enable: true,

                mode: "push"

            },

            resize: true

        },

        modes: {

            grab: {

                distance: 180,

                links: {

                    opacity: 0.7

                }

            },

            push: {

                quantity: 4

            }

        }

    },

    detectRetina: true

});
// ==========================
// TYPING EFFECT
// ==========================

const typingText = document.getElementById("typing");

const texts = [
    "Web Developer",
    "FiveM Roleplay Player",
    "Roblox Gamer",
    "Future Programmer"
];

let textIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentText = texts[textIndex];

    if (!deleting) {

        typingText.textContent =
            currentText.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentText.length) {

            deleting = true;

            setTimeout(typeEffect, 1500);

            return;

        }

    } else {

        typingText.textContent =
            currentText.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {

            deleting = false;

            textIndex++;

            if (textIndex === texts.length) {

                textIndex = 0;

            }

        }

    }

    setTimeout(
        typeEffect,
        deleting ? 50 : 100
    );

}

typeEffect();
// ==========================
// SCROLL ANIMATIONS
// ==========================

const sections = document.querySelectorAll(
    "#about, #skills, #projects, #achievements, #contact"
);
const observer = new IntersectionObserver(

    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    },

    {
        threshold: 0.15
    }

);

sections.forEach(section => {

    observer.observe(section);

});
const themeBtn = document.getElementById("themeToggle");

// Cargar tema guardado
if(localStorage.getItem("theme") === "light"){
    document.body.classList.add("light-mode");
    themeBtn.textContent = "☀️";
}

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    if(document.body.classList.contains("light-mode")){
        localStorage.setItem("theme","light");
        themeBtn.textContent = "☀️";
    }else{
        localStorage.setItem("theme","dark");
        themeBtn.textContent = "🌙";
    }

});

/* ==========================
   MUSIC PLAYER
========================== */

const music = document.getElementById("music");
const playBtn = document.getElementById("playMusic");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const currentTime = document.getElementById("currentTime");
const duration = document.getElementById("duration");
const cover = document.querySelector(".cover");

// Volumen inicial
music.volume = 0.35;

// Al cargar la canción
music.addEventListener("loadedmetadata", () => {

    progress.max = Math.floor(music.duration);

    duration.textContent = formatTime(music.duration);

});

// Botón Play / Pause
playBtn.addEventListener("click", () => {

    if (music.paused) {

        music.play();

        playBtn.innerHTML = "⏸";

        cover.style.animationPlayState = "running";

    } else {

        music.pause();

        playBtn.innerHTML = "▶";

        cover.style.animationPlayState = "paused";

    }

});

// Actualizar barra y tiempo
music.addEventListener("timeupdate", () => {

    progress.value = Math.floor(music.currentTime);

    currentTime.textContent = formatTime(music.currentTime);

});

// Mover la barra
progress.addEventListener("input", () => {

    music.currentTime = progress.value;

});

// Control de volumen
volume.addEventListener("input", () => {

    music.volume = volume.value / 100;

});

// Formato del tiempo
function formatTime(seconds){

    let min = Math.floor(seconds / 60);

    let sec = Math.floor(seconds % 60);

    if(sec < 10){

        sec = "0" + sec;

    }

    return `${min}:${sec}`;

}

// La portada inicia detenida
cover.style.animationPlayState = "paused";
/* ==========================
   CROSSHAIR CURSOR
========================== */

const crosshair = document.querySelector(".crosshair");

document.addEventListener("mousemove",(e)=>{

    crosshair.style.left = e.clientX + "px";
    crosshair.style.top = e.clientY + "px";

});

document.querySelectorAll("a,button").forEach(item=>{

    item.addEventListener("mouseenter",()=>{

        crosshair.classList.add("active");

    });

    item.addEventListener("mouseleave",()=>{

        crosshair.classList.remove("active");

    });

});
/* ==========================
   LOADING SCREEN
========================== */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.classList.add("hide");

        setTimeout(() => {

            loader.remove();

        }, 800);

    }, 3000);

});