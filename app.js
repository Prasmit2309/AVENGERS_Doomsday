
const filterButtons = document.querySelectorAll(".filters button");
const films = document.querySelectorAll(".film");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        const filter = button.dataset.filter;

        filterButtons.forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        films.forEach(film => {
            if (filter === "all" || film.dataset.saga === filter) {
                film.style.display = "";
            } else {
                film.style.display = "none";
            }
        });
    });
});

const revealButton = document.getElementById("reveal-button");
const fanMessage = document.getElementById("fan-message");

if (revealButton && fanMessage) {
    revealButton.addEventListener("click", () => {
        const isVisible = fanMessage.style.display === "block";

        fanMessage.style.display = isVisible ? "none" : "block";
        revealButton.textContent = isVisible ? "Open message" : "Close message";
    });
}



const music = document.getElementById("background-music");
const musicButton = document.getElementById("music-toggle");

music.volume = 0.25;

musicButton.addEventListener("click", async () => {
    if (music.paused) {
        try {
            await music.play();
            musicButton.textContent = "❚❚ Pause music";
        } catch (error) {
            musicButton.textContent = "Unable to play music";
        }
    } else {
        music.pause();
        musicButton.textContent = "▶ Play music";
    }
});
