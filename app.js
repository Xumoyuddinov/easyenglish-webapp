
const startButton = document.getElementById("start-button");
const lessonButton = document.querySelector(".lesson-button");

startButton.addEventListener("click", () => {
    alert("Welcome to your first English lesson!");
});

lessonButton.addEventListener("click", () => {
    alert("Lesson 1: First words is ready!");
});

document.querySelectorAll(".nav-item").forEach(button => {
    button.addEventListener("click", () => {

        document.querySelectorAll(".nav-item").forEach(item => {
            item.classList.remove("selected");
        });

        button.classList.add("selected");

        const page = button.dataset.page;

        if (page !== "home") {
            alert(page.charAt(0).toUpperCase() + page.slice(1) + " page is coming soon!");
        }
    });
});
