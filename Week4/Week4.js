const splash = document.getElementById("splash");

window.addEventListener("load", () => {
    setTimeout(() => {
        if (splash) {
            splash.classList.add("hidden");
        }
    }, 2000);
});

document.querySelectorAll("[data-open-screen]").forEach((button) => {
    button.addEventListener("click", () => {
        const targetId = button.dataset.openScreen;
        const targetScreen = document.getElementById(targetId);

        document.querySelectorAll(".auth-screen").forEach((screen) => {
            screen.classList.remove("active");
            screen.setAttribute("aria-hidden", "true");
        });

        if (targetScreen) {
            targetScreen.classList.add("active");
            targetScreen.setAttribute("aria-hidden", "false");
        }
    });
});

document.querySelectorAll("[data-close-screen]").forEach((button) => {
    button.addEventListener("click", () => {
        const screen = button.closest(".auth-screen");
        if (screen) {
            screen.classList.remove("active");
            screen.setAttribute("aria-hidden", "true");
        }
    });
});

const themeToggle = document.querySelector(".theme-toggle");

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        const isDarkMode = document.body.classList.toggle("dark-mode");
        themeToggle.setAttribute("aria-pressed", String(isDarkMode));
        themeToggle.textContent = isDarkMode ? "Light mode" : "Dark mode";
    });
}