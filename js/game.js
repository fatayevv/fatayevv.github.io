// Game questions and personal information

const levels = [
    {
        category: "01 / EDUCATION",
        question: "Which university do I currently study at?",
        answers: [
            "Baku State University",
            "ADA University",
            "UNEC",
            "Khazar University"
        ],
        correct: 1,
        hint: "Look at the subtitle on my home page.",
        story: `I graduated from Shamkir KBTL Lyceum.
        After finishing school, I started studying at
        ADA University. Moving from school to university
        was an important change in my life.`
    },

    {
        category: "02 / ACADEMIC JOURNEY",
        question: "Which engineering field am I studying?",
        answers: [
            "Electrical Engineering",
            "Mechanical Engineering",
            "Computer Engineering",
            "Civil Engineering"
        ],
        correct: 2,
        hint: "My field combines computer hardware and software.",
        story: `I study Computer Engineering at ADA University.
        This is my second year at ADA, but my first year
        in my degree program because I spent my first
        year studying in EAPP.`
    },

    {
        category: "03 / PROGRAMMING SKILLS",
        question: "Which two programming languages do I know?",
        answers: [
            "Python and C++",
            "Java and Kotlin",
            "Swift and Ruby",
            "PHP and Java"
        ],
        correct: 0,
        hint: "One of them shares its name with a snake.",
        story: `I know Python and have some basic knowledge
        of C++. I am still at the beginning of my
        programming journey, and I want to improve
        my coding skills through practical projects.`
    },

    {
        category: "04 / BEYOND THE SCREEN",
        question: "What do I enjoy doing in my free time?",
        answers: [
            "Painting and photography",
            "Swimming and cooking",
            "Basketball and dancing",
            "Football and story-driven games"
        ],
        correct: 3,
        hint: "One of these activities involves eleven players per team.",
        story: `I enjoy both playing and watching football.
        When I play video games, I especially like
        story-driven games. These are two of my favorite
        ways to spend my free time.`
    },

    {
        category: "05 / FUTURE MISSION",
        question: "Which field do I want to work in?",
        answers: [
            "Graphic Design",
            "Cybersecurity",
            "Digital Marketing",
            "Game Animation"
        ],
        correct: 1,
        hint: "The design of this game is a clue!",
        story: `My goal is to work in cybersecurity.
        I want to understand how computer systems work
        and learn how to protect them. My studies in
        Computer Engineering are an important step
        toward this goal.`
    }
];

// Game variables

let currentLevel = 0;
let xp = 0;
let answered = false;
let mistakes = 0;

// HTML elements

const question = document.getElementById("question");
const answers = document.getElementById("answers");
const category = document.getElementById("category");

const levelText = document.getElementById("level");
const xpText = document.getElementById("xp");
const progress = document.getElementById("progress");

const feedback = document.getElementById("feedback");
const story = document.getElementById("story");

const unlockedInfo = document.getElementById("unlocked-info");
const nextButton = document.getElementById("next-btn");
const restartButton = document.getElementById("restart-btn");

const finalScreen = document.getElementById("final-screen");
const finalProfile = document.getElementById("final-profile");

const gameCard = document.querySelector(".game-card");
const nodes = document.querySelectorAll(".level-node");

// Display current question

function loadLevel() {

    answered = false;

    const level = levels[currentLevel];

    category.textContent = level.category;
    question.textContent = level.question;

    answers.innerHTML = "";
    feedback.textContent = "";

    unlockedInfo.hidden = true;
    nextButton.hidden = true;

    levelText.textContent =
        `Level ${currentLevel + 1} / ${levels.length}`;

    xpText.textContent = `${xp} XP`;

    updateProgress();

    level.answers.forEach((answer, index) => {

        const button = document.createElement("button");

        const letter = String.fromCharCode(65 + index);

        button.textContent = `${letter}. ${answer}`;

        button.addEventListener("click", () => {
            checkAnswer(index, button);
        });

        answers.appendChild(button);
    });
}

// Check selected answer

function checkAnswer(index, button) {

    if (answered) return;

    const level = levels[currentLevel];

    if (index === level.correct) {

        answered = true;

        button.classList.add("correct");

        xp += 20;

        xpText.textContent = `${xp} XP`;

        feedback.textContent =
            "✓ Correct answer! +20 XP";

        feedback.style.color = "#64ffda";

        story.textContent = level.story;

        unlockedInfo.hidden = false;
        nextButton.hidden = false;

        const allButtons = answers.querySelectorAll("button");

        allButtons.forEach(btn => {
            btn.disabled = true;
        });

        if (currentLevel === levels.length - 1) {
            nextButton.textContent = "Unlock Full Profile →";
        } else {
            nextButton.textContent = "Next Level →";
        }

        updateProgress();

        playSound(700, 0.15);

    } else {

        mistakes++;

        button.classList.add("wrong");
        button.disabled = true;

        feedback.textContent =
            "✗ Access denied! Hint: " + level.hint;

        feedback.style.color = "#fb7185";

        playSound(180, 0.2);
    }
}

// Progress bar and level indicators

function updateProgress() {

    const percentage = (xp / 100) * 100;

    progress.style.width = `${percentage}%`;

    nodes.forEach((node, index) => {

        node.classList.remove("current", "completed");

        if (
            index < currentLevel ||
            (index === currentLevel && answered)
        ) {

            node.classList.add("completed");
            node.textContent = "✓";

        } else if (index === currentLevel) {

            node.classList.add("current");
        }
    });
}

// Next level

nextButton.addEventListener("click", () => {

    if (!answered) return;

    currentLevel++;

    if (currentLevel < levels.length) {
        loadLevel();
    } else {
        finishGame();
    }
});

// Final screen

function finishGame() {

    gameCard.hidden = true;
    finalScreen.hidden = false;

    levelText.textContent = "All Levels Completed";
    xpText.textContent = "100 XP";

    finalProfile.innerHTML = "";

    const result = document.createElement("h3");

    result.textContent =
        `Score: ${xp}/100 XP | Mistakes: ${mistakes}`;

    finalProfile.appendChild(result);

    levels.forEach(level => {

        const title = document.createElement("h3");
        const paragraph = document.createElement("p");

        title.textContent = level.category;
        paragraph.textContent = level.story;

        finalProfile.appendChild(title);
        finalProfile.appendChild(paragraph);
    });

    playSound(900, 0.3);

    finalScreen.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

// Restart game

restartButton.addEventListener("click", () => {

    currentLevel = 0;
    xp = 0;
    mistakes = 0;
    answered = false;

    gameCard.hidden = false;
    finalScreen.hidden = true;

    nodes.forEach((node, index) => {

        node.classList.remove("completed", "current");

        node.textContent =
            String(index + 1).padStart(2, "0");
    });

    loadLevel();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// Sound effects

let audioContext;

function playSound(frequency, duration) {

    try {

        if (!audioContext) {
            audioContext = new AudioContext();
        }

        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();

        oscillator.connect(gain);
        gain.connect(audioContext.destination);

        oscillator.type = "sine";
        oscillator.frequency.value = frequency;

        gain.gain.value = 0.06;

        gain.gain.exponentialRampToValueAtTime(
            0.001,
            audioContext.currentTime + duration
        );

        oscillator.start();

        oscillator.stop(
            audioContext.currentTime + duration
        );

    } catch {
        // Continue the game if audio is unavailable.
    }
}

// Start game

loadLevel();