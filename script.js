
// ========================================
// EMILY RYAN — CREATIVE WORLD
// Interactive Immersive Portfolio
// ========================================


// ========================================
// 1. CANVAS SETUP
// ========================================

const canvas = document.getElementById("dreamCanvas");
const ctx = canvas.getContext("2d");

let width;
let height;

function resizeCanvas() {

    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width;
    canvas.height = height;
}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);


// ========================================
// 2. MOUSE INTERACTION
// ========================================

const mouse = {
    x: -1000,
    y: -1000
};

window.addEventListener("pointermove", (event) => {

    mouse.x = event.clientX;
    mouse.y = event.clientY;
});

document.addEventListener("mouseleave", () => {

    mouse.x = -1000;
    mouse.y = -1000;
});

window.addEventListener("blur", () => {

    mouse.x = -1000;
    mouse.y = -1000;
});


// ========================================
// 3. FLOATING FLOWER PETALS
// ========================================

const petalColors = [
    "#e89abc",
    "#f5b8d5",
    "#ffd6e8",
    "#c3a4e8",
    "#ffffff",
    "#d5c5f2"
];

class Petal {

    constructor() {

        this.reset(true);
    }

    reset(initial = false) {

        this.x = Math.random() * width;

        this.y = initial
            ? Math.random() * height
            : -30;

        this.size = Math.random() * 9 + 5;
        this.speed = Math.random() * 0.8 + 0.3;

        this.rotation =
            Math.random() * Math.PI * 2;

        this.rotationSpeed =
            Math.random() * 0.02 - 0.01;

        this.sway = Math.random() * 2;

        this.opacity =
            Math.random() * 0.3 + 0.65;

        this.color = petalColors[
            Math.floor(
                Math.random() * petalColors.length
            )
        ];
    }

    update() {

        this.y += this.speed;

        this.x += Math.sin(
            this.y * 0.015 + this.sway
        ) * 0.6;

        this.rotation += this.rotationSpeed;

        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;

        const distance = Math.hypot(dx, dy);

        const interactionRadius = 250;
        const repulsionStrength = 12;

        if (
            distance < interactionRadius &&
            distance > 0
        ) {

            const force =
                (interactionRadius - distance) /
                interactionRadius;

            this.x +=
                (dx / distance) *
                force *
                repulsionStrength;

            this.y +=
                (dy / distance) *
                force *
                repulsionStrength;
        }

        if (
            this.y > height + 30 ||
            this.y < -60 ||
            this.x < -50 ||
            this.x > width + 50
        ) {

            this.reset();
        }
    }

    draw() {

        ctx.save();

        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);

        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = this.color;

        ctx.shadowBlur = 5;

        ctx.shadowColor =
            "rgba(139, 108, 168, 0.25)";

        ctx.beginPath();

        ctx.ellipse(
            0,
            0,
            this.size,
            this.size * 0.55,
            0,
            0,
            Math.PI * 2
        );

        ctx.fill();

        ctx.restore();
    }
}

const petals = [];

for (let i = 0; i < 65; i++) {

    petals.push(new Petal());
}


// ========================================
// 4. GLOWING FIREFLIES
// ========================================

class Firefly {

    constructor() {

        this.x = Math.random() * width;
        this.y = Math.random() * height;

        this.size =
            Math.random() * 2.5 + 1.5;

        this.speedX =
            Math.random() * 0.6 - 0.3;

        this.speedY =
            Math.random() * 0.6 - 0.3;

        this.phase =
            Math.random() * Math.PI * 2;
    }

    update() {

        this.x += this.speedX;
        this.y += this.speedY;

        this.phase += 0.025;

        if (this.x > width) this.x = 0;
        if (this.x < 0) this.x = width;

        if (this.y > height) this.y = 0;
        if (this.y < 0) this.y = height;
    }

    draw() {

        const glow =
            0.55 + Math.sin(this.phase) * 0.4;

        ctx.save();

        ctx.globalAlpha = glow;

        ctx.shadowBlur = 22;
        ctx.shadowColor = "#fff5c2";

        ctx.fillStyle = "#fff9d9";

        ctx.beginPath();

        ctx.arc(
            this.x,
            this.y,
            this.size,
            0,
            Math.PI * 2
        );

        ctx.fill();

        ctx.restore();
    }
}

const fireflies = [];

for (let i = 0; i < 40; i++) {

    fireflies.push(new Firefly());
}



// ========================================
// 5. ENCHANTED BUTTERFLIES
// ========================================

const butterflyColors = [

    ["#ffd6e8", "#e89abc", "#b86d9e"],

    ["#eee0ff", "#bba2e8", "#8b6ca8"],

    ["#d9f5ff", "#a5cce8", "#779ecb"],

    ["#fff1d6", "#efc3a4", "#d49b91"]
];

class Butterfly {

    constructor() {

        this.x = Math.random() * width;
        this.y = Math.random() * height;

        this.size = Math.random() * 7 + 11;

        this.speed = Math.random() * 0.6 + 0.5;

        this.phase = Math.random() * Math.PI * 2;

        this.angle = Math.random() * Math.PI * 2;

        this.turnSpeed =
            Math.random() * 0.015 + 0.005;

        this.colors = butterflyColors[
            Math.floor(
                Math.random() * butterflyColors.length
            )
        ];
    }

    update() {

        // Natural fluttering movement

        this.phase += 0.13;

        this.angle +=
            Math.sin(this.phase * 0.08) *
            this.turnSpeed;

        this.x +=
            Math.cos(this.angle) * this.speed;

        this.y +=
            Math.sin(this.angle) * this.speed;

        this.y += Math.sin(this.phase) * 0.35;


        // Fly away from the mouse

        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;

        const distance = Math.hypot(dx, dy);

        const interactionRadius = 150;

        if (
            distance < interactionRadius &&
            distance > 0
        ) {

            const force =
                (interactionRadius - distance) /
                interactionRadius;

            this.x +=
                (dx / distance) * force * 3;

            this.y +=
                (dy / distance) * force * 3;

            const targetAngle = Math.atan2(dy, dx);

            const difference = Math.atan2(
                Math.sin(targetAngle - this.angle),
                Math.cos(targetAngle - this.angle)
            );

            this.angle += difference * 0.08;
        }


        // Return butterflies to the screen

        if (this.x > width + 50) this.x = -50;

        if (this.x < -50) this.x = width + 50;

        if (this.y > height + 50) this.y = -50;

        if (this.y < -50) this.y = height + 50;
    }


    drawWing(side, flutter) {

        const s = this.size;

        ctx.save();

        ctx.scale(side * flutter, 1);


        // Soft wing color gradient

        const gradient = ctx.createLinearGradient(
            0, 0, s * 2, -s
        );

        gradient.addColorStop(0, this.colors[0]);
        gradient.addColorStop(0.55, this.colors[1]);
        gradient.addColorStop(1, this.colors[2]);

        ctx.fillStyle = gradient;

        ctx.strokeStyle = this.colors[2];

        ctx.lineWidth = 0.7;


        // Upper butterfly wing

        ctx.beginPath();

        ctx.moveTo(0, 0);

        ctx.bezierCurveTo(
            s * 0.4, -s * 1.5,
            s * 2.2, -s * 1.8,
            s * 1.9, -s * 0.7
        );

        ctx.bezierCurveTo(
            s * 1.8, 0,
            s * 0.8, s * 0.3,
            0, 0
        );

        ctx.closePath();

        ctx.fill();
        ctx.stroke();


        // Lower butterfly wing

        ctx.beginPath();

        ctx.moveTo(0, 0);

        ctx.bezierCurveTo(
            s * 1.5, -s * 0.1,
            s * 1.8, s * 0.9,
            s * 0.9, s * 1.1
        );

        ctx.bezierCurveTo(
            s * 0.3, s * 1.3,
            s * 0.1, s * 0.5,
            0, 0
        );

        ctx.closePath();

        ctx.fill();
        ctx.stroke();


        // Delicate wing veins

        ctx.strokeStyle =
            "rgba(255, 255, 255, 0.65)";

        ctx.lineWidth = 0.65;

        ctx.beginPath();

        ctx.moveTo(0, 0);

        ctx.quadraticCurveTo(
            s * 0.7, -s * 0.8,
            s * 1.65, -s * 1.1
        );

        ctx.moveTo(0, 0);

        ctx.quadraticCurveTo(
            s * 0.9, -s * 0.3,
            s * 1.65, -s * 0.5
        );

        ctx.moveTo(0, 0);

        ctx.quadraticCurveTo(
            s * 0.8, s * 0.4,
            s * 0.9, s * 0.9
        );

        ctx.stroke();


        // Decorative white wing spots

        ctx.fillStyle =
            "rgba(255, 255, 255, 0.85)";

        const spots = [

            [1.55, -1.05, 0.10],

            [1.7, -0.75, 0.07],

            [1.4, -0.45, 0.08],

            [0.95, 0.75, 0.09],

            [0.65, 0.95, 0.06]
        ];

        spots.forEach(([x, y, radius]) => {

            ctx.beginPath();

            ctx.arc(
                x * s,
                y * s,
                radius * s,
                0,
                Math.PI * 2
            );

            ctx.fill();
        });

        ctx.restore();
    }


    draw() {

        const flutter =
            0.15 +
            Math.abs(Math.sin(this.phase)) * 0.85;

        const s = this.size;

        ctx.save();

        ctx.translate(this.x, this.y);

        ctx.rotate(this.angle + Math.PI / 2);

        ctx.globalAlpha = 0.9;

        ctx.shadowBlur = 5;

        ctx.shadowColor =
            "rgba(213, 197, 242, 0.5)";


        // Draw both sides of the butterfly

        this.drawWing(-1, flutter);

        this.drawWing(1, flutter);


        // Butterfly body

        ctx.fillStyle = "#755782";

        ctx.beginPath();

        ctx.ellipse(
            0,
            0,
            s * 0.09,
            s * 0.65,
            0,
            0,
            Math.PI * 2
        );

        ctx.fill();


        // Butterfly head

        ctx.beginPath();

        ctx.arc(
            0,
            -s * 0.65,
            s * 0.13,
            0,
            Math.PI * 2
        );

        ctx.fill();


        // Delicate antennae

        ctx.strokeStyle = "#755782";

        ctx.lineWidth = 0.8;

        ctx.beginPath();

        ctx.moveTo(0, -s * 0.65);

        ctx.quadraticCurveTo(
            -s * 0.15, -s,
            -s * 0.4, -s * 1.15
        );

        ctx.moveTo(0, -s * 0.65);

        ctx.quadraticCurveTo(
            s * 0.15, -s,
            s * 0.4, -s * 1.15
        );

        ctx.stroke();

        ctx.restore();
    }
}


// Create enchanted butterflies

const butterflies = [];

for (let i = 0; i < 8; i++) {

    butterflies.push(new Butterfly());
}



// ========================================
// 5B. INTERACTIVE WATER RIPPLES
// ========================================

const ripples = [];

class WaterRipple {

    constructor(x, y) {

        this.x = x;
        this.y = y;

        this.radius = 5;
        this.opacity = 0.9;

        this.speed = 1.8;
    }

    update() {

        this.radius += this.speed;

        this.opacity -= 0.009;
    }

    draw() {

        ctx.save();

        // Create three expanding water rings

        for (let i = 0; i < 3; i++) {

            const radius = this.radius - i * 15;

            if (radius <= 0) continue;

            ctx.beginPath();

            ctx.ellipse(
                this.x,
                this.y,
                radius,
                radius * 0.55,
                0,
                0,
                Math.PI * 2
            );

            ctx.strokeStyle =
                `rgba(255, 255, 255, ${Math.max(0, this.opacity)})`;

            ctx.lineWidth = 1.8;

            ctx.shadowBlur = 10;

            ctx.shadowColor = "#d5c5f2";

            ctx.stroke();


            // Lavender reflection

            ctx.beginPath();

            ctx.ellipse(
                this.x,
                this.y + 2,
                radius,
                radius * 0.55,
                0,
                0,
                Math.PI * 2
            );

            ctx.strokeStyle =
                `rgba(195, 164, 232, ${Math.max(0, this.opacity * 0.5)})`;

            ctx.lineWidth = 1;

            ctx.stroke();
        }

        ctx.restore();
    }
}


// Create ripples when clicking the background

window.addEventListener("pointerdown", (event) => {

    if (reducedMotion.matches) return;

    // Ignore buttons, links, and interactive content

    if (event.target.closest(
        "button, a, input, textarea, select, dialog, .project-card, .glass-panel, .navbar"
    )) {
        return;
    }

    ripples.push(
        new WaterRipple(
            event.clientX,
            event.clientY
        )
    );

    // Prevent too many simultaneous ripples

    if (ripples.length > 25) {

        ripples.shift();
    }
});


// Animate and remove faded ripples

function animateRipples() {

    for (let i = ripples.length - 1; i >= 0; i--) {

        ripples[i].update();

        ripples[i].draw();

        if (ripples[i].opacity <= 0) {

            ripples.splice(i, 1);
        }
    }
}


// ========================================
// 6. CANVAS ANIMATION LOOP
// ========================================

function animate() {

    ctx.clearRect(0, 0, width, height);


    // Interactive water ripples

    if (!reducedMotion.matches) {

        animateRipples();

    } else {

        ripples.length = 0;
    }


    // Falling flower petals

    petals.forEach(petal => {

        if (!reducedMotion.matches) {

            petal.update();
        }

        petal.draw();
    });


    // Glowing fireflies

    fireflies.forEach(firefly => {

        if (!reducedMotion.matches) {

            firefly.update();
        }

        firefly.draw();
    });


    // Enchanted butterflies

    butterflies.forEach(butterfly => {

        if (!reducedMotion.matches) {

            butterfly.update();
        }

        butterfly.draw();
    });


    requestAnimationFrame(animate);
}

animate();



// ========================================
// 7. INTERACTIVE PROJECT FILTERS
// ========================================

const filterButtons = document.querySelectorAll(
    ".filter-btn"
);

const projectCards = document.querySelectorAll(
    ".project-card"
);

filterButtons.forEach((button) => {

    button.setAttribute(
        "aria-pressed",
        button.classList.contains("active")
    );

    button.addEventListener("click", () => {

        filterButtons.forEach((btn) => {

            btn.classList.remove("active");

            btn.setAttribute(
                "aria-pressed",
                "false"
            );
        });

        button.classList.add("active");

        button.setAttribute(
            "aria-pressed",
            "true"
        );

        const filter = button.dataset.filter;

        projectCards.forEach((card) => {

            const category = card.dataset.category;

            if (
                filter === "all" ||
                category === filter
            ) {

                card.classList.remove("hidden");

            } else {

                card.classList.add("hidden");
            }
        });
    });
});


// ========================================
// 8. ALL TEN PROJECTS
// ========================================

const projects = {

    // PROJECT 1

    piano: {

        title: "Pastel Piano",

        image: "images/piano.png",

        description:
            "An interactive digital piano that allows users to play musical notes using their computer keyboard or mouse. This project demonstrates JavaScript event listeners, keyboard interaction, audio synthesis, and interface design.",

        link:
            "https://ryanem3.github.io/piano/"
    },


    // PROJECT 2

    lyrics: {

        title: "Pink Lyric Studio",

        image: "images/lyrics.png",

        description:
            "A music-inspired search application that retrieves song lyrics using an external API. This project demonstrates asynchronous JavaScript, Fetch API, error handling, and DOM manipulation.",

        link:
            "https://ryanem3.github.io/Lyrics-App/"
    },


    // PROJECT 3

    insects: {

        title: "Nature Explorer",

        image: "images/insects.png",

        description:
            "An interactive insect-catching adventure featuring butterflies, bees, cicadas, moths, and beetles. Players collect insects while tracking their score and progress toward a victory screen.",

        link:
            "https://ryanem3.github.io/Insect-catch/"
    },


    // PROJECT 4

    tunnel: {

        title: "Neon Infinity Tunnel",

        image: "images/tunnel.png",

        description:
            "An experimental generative artwork created with the Canvas API. It explores geometric patterns, animated particles, glowing colors, and interactive mouse movement.",

        link:
            "https://ryanem3.github.io/Canvas-api-/"
    },


    // PROJECT 5

    video: {

        title: "Custom Video Player",

        image: "images/video.png",

        description:
            "A personalized multimedia player featuring custom playback controls, progress tracking, and interactive video functionality.",

        link:
            "https://ryanem3.github.io/Video-player/"
    },


    // PROJECT 6

    space: {

        title: "Space Game",

        image: "images/space.png",

        description:
            "A JavaScript space adventure demonstrating game loops, collision detection, keyboard controls, scoring systems, and Canvas rendering.",

        link:
            "https://ryanem3.github.io/Space-game/"
    },


    // PROJECT 7 — NEW

    music: {

        title: "Music Player",

        image: "images/music.png",

        description:
            "A custom digital music player exploring the relationship between audio and interactive interface design. This project demonstrates multimedia playback, JavaScript event listeners, and interactive audio controls.",

        link:
            "https://ryanem3.github.io/Music-Project2/"
    },


    // PROJECT 8 — NEW

    soundboard: {

        title: "Sound Board",

        image: "images/soundboard.png",

        description:
            "An interactive soundboard that allows users to trigger different audio effects through clickable buttons. This project explores audio integration, JavaScript event handling, and responsive user interaction.",

        link:
            "https://ryanem3.github.io/Sound-Board/"
    },


    // PROJECT 9 — NEW

    terrarium: {

        title: "Virtual Terrarium",

        image: "images/terrarium.png",

        description:
            "An interactive digital terrarium that allows users to arrange plants and create their own miniature environment. This project demonstrates DOM manipulation, pointer events, and drag-and-drop functionality.",

        link:
            "https://ryanem3.github.io/Terrarium/"
    },


    // PROJECT 10 — NEW

    jokes: {

        title: "Jokes & Guessing Game",

        image: "images/jokes.png",

        description:
            "A playful web application combining randomly generated jokes with an interactive number guessing challenge. This project explores API integration, JavaScript logic, user input, and interactive feedback.",

        link:
            "https://ryanem3.github.io/Guessing-Game-/"
    }

};


// ========================================
// 9. INTERACTIVE PROJECT POPUPS
// ========================================

const modal = document.getElementById(
    "projectModal"
);

const modalTitle = document.getElementById(
    "modalTitle"
);

const modalImage = document.getElementById(
    "modalImage"
);

const modalDescription = document.getElementById(
    "modalDescription"
);

const modalLink = document.getElementById(
    "modalLink"
);

const closeModal = document.getElementById(
    "closeModal"
);

const projectButtons = document.querySelectorAll(
    ".project-button"
);

projectButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const projectName = button.dataset.project;

        const project = projects[projectName];

        if (!project) return;

        modalTitle.textContent = project.title;

        modalImage.src = project.image;

        modalImage.alt = project.title;

        modalDescription.textContent =
            project.description;

        if (project.link) {

            modalLink.href = project.link;

            modalLink.style.display =
                "inline-block";

        } else {

            modalLink.removeAttribute("href");

            modalLink.style.display = "none";
        }

        modal.showModal();
    });
});


// Close popup with X button

closeModal.addEventListener("click", () => {

    modal.close();
});


// Close popup by clicking outside

modal.addEventListener("click", (event) => {

    if (event.target === modal) {

        const rect = modal.getBoundingClientRect();

        if (
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom
        ) {

            modal.close();
        }
    }
});


// ========================================
// 10. SCROLL REVEAL ANIMATIONS
// ========================================

const revealElements = document.querySelectorAll(
    ".about-container, " +
    ".section-heading, " +
    ".project-card, " +
    ".skills-grid, " +
    ".contact-panel"
);

if (
    "IntersectionObserver" in window &&
    !reducedMotion.matches
) {

    const observer = new IntersectionObserver(

        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "visible"
                    );

                } else {

                    entry.target.classList.remove(
                        "visible"
                    );
                }
            });
        },

        {
            threshold: 0.05
        }
    );

    revealElements.forEach((element) => {

        element.classList.add("reveal");

        observer.observe(element);
    });
}


// ========================================
// 11. BACK TO TOP BUTTON
// ========================================

const backToTop = document.getElementById(
    "backToTop"
);

function updateBackToTop() {

    backToTop.hidden = window.scrollY <= 500;
}

window.addEventListener(
    "scroll",
    updateBackToTop
);

updateBackToTop();

backToTop.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: reducedMotion.matches
            ? "auto"
            : "smooth"
    });
});


// ========================================
// 12. CONSOLE MESSAGE
// ========================================

console.log(
    "Welcome to Emily Ryan's Creative World! 🌸"
);

// ========================================
// 13. AMBIENT BACKGROUND MUSIC
// ========================================

const ambientMusic = document.getElementById(
    "ambientMusic"
);

const musicToggle = document.getElementById(
    "musicToggle"
);

const musicIcon = document.getElementById(
    "musicIcon"
);

const musicStatus = document.getElementById(
    "musicStatus"
);


// Set gentle background volume

ambientMusic.volume = 0.25;


// Update the music button

function updateMusicButton() {

    const isPlaying = !ambientMusic.paused;

    musicToggle.classList.toggle(
        "playing",
        isPlaying
    );

    musicIcon.textContent = isPlaying
        ? "❚❚"
        : "♫";

    musicStatus.textContent = isPlaying
        ? "Music On"
        : "Music Off";

    musicToggle.setAttribute(
        "aria-pressed",
        String(isPlaying)
    );

    musicToggle.setAttribute(
        "aria-label",
        isPlaying
            ? "Pause background music"
            : "Play background music"
    );
}


// Play and pause music

musicToggle.addEventListener("click", async () => {

    if (ambientMusic.paused) {

        try {

            await ambientMusic.play();

        } catch (error) {

            console.error(
                "Unable to play music:",
                error
            );

            musicStatus.textContent =
                "Audio unavailable";
        }

    } else {

        ambientMusic.pause();
    }
});


// Keep button synchronized with audio

ambientMusic.addEventListener(
    "play",
    updateMusicButton
);

ambientMusic.addEventListener(
    "pause",
    updateMusicButton
);

updateMusicButton();
// ========================================
// COPY EMAIL ADDRESS
// ========================================

const copyEmail = document.getElementById("copyEmail");
const emailStatus = document.getElementById("emailStatus");

copyEmail.addEventListener("click", async () => {

    try {

        await navigator.clipboard.writeText(
            "yi.jincui5151@gmail.com"
        );

        emailStatus.textContent = "Email copied successfully! ♡";

    } catch (error) {

        emailStatus.textContent = "Email: yi.jincui5151@gmail.com";
    }
});