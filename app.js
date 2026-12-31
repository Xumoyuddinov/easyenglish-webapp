
const API_URL = "https://easyenglish-api.onrender.com";

let vocabulary = [];
let currentWord = 0;

const learningPath = document.getElementById("learning-path");
const vocabularyScreen = document.getElementById("vocabulary-screen");

async function updateWordCount() {
    try {
        const response = await fetch(
            `${API_URL}/api/vocabulary?level=A1`
        );

        if (!response.ok) {
            throw new Error("Could not load vocabulary count");
        }

        const words = await response.json();

        document.getElementById("lesson-word-count").textContent =
            `${words.length} words · Beginner`;

    } catch (error) {
        console.error("Word count error:", error);

        document.getElementById("lesson-word-count").textContent =
            "Beginner";
    }
}

async function openVocabulary() {

    try {
        const response = await fetch(
            `${API_URL}/api/vocabulary?level=A1`
        );

        if (!response.ok) {
            throw new Error("Could not load vocabulary");
        }

        vocabulary = await response.json();

        if (vocabulary.length === 0) {
            alert("No vocabulary found.");
            return;
        }

        currentWord = 0;

        learningPath.classList.add("hidden");
        vocabularyScreen.classList.remove("hidden");

        showWord();

    } catch (error) {
        console.error(error);
        alert("Cannot connect to the vocabulary server.");
    }
}

function showWord() {

    const word = vocabulary[currentWord];

    document.getElementById("english-word").textContent = word.word;
    document.getElementById("uzbek-word").textContent = word.translation;
    document.getElementById("example-sentence").textContent = word.example;

    document.getElementById("word-position").textContent =
        `Word ${currentWord + 1} of ${vocabulary.length}`;

    document.getElementById("previous-word").disabled =
        currentWord === 0;

    document.getElementById("next-word").textContent =
        currentWord === vocabulary.length - 1
            ? "Finish ✓"
            : "Next →";
}

document.getElementById("open-lesson").addEventListener(
    "click",
    openVocabulary
);

document.getElementById("next-word").addEventListener("click", () => {

    if (currentWord < vocabulary.length - 1) {
        currentWord++;
        showWord();
    }  else {
    document.querySelector(".vocab-progress").classList.add("hidden");
    document.querySelector(".word-card").classList.add("hidden");
    document.querySelector(".vocab-controls").classList.add("hidden");

    document.getElementById("completion-screen").classList.remove("hidden");
}
});

document.getElementById("previous-word").addEventListener("click", () => {

    if (currentWord > 0) {
        currentWord--;
        showWord();
    }
});

document.getElementById("back-button").addEventListener("click", () => {
    vocabularyScreen.classList.add("hidden");
    learningPath.classList.remove("hidden");
});
document.getElementById("ok-button").addEventListener("click", () => {

    document.getElementById("completion-screen").classList.add("hidden");
    document.getElementById("open-lesson").textContent = "RESTART";
    vocabularyScreen.classList.add("hidden");
    learningPath.classList.remove("hidden");

    // Reset the lesson for the next time
    document.querySelector(".vocab-progress").classList.remove("hidden");
    document.querySelector(".word-card").classList.remove("hidden");
    document.querySelector(".vocab-controls").classList.remove("hidden");

    currentWord = 0;
});

updateWordCount();
