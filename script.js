
function startHorror() {

    const button = document.getElementById("startBtn");
    const gallery = document.getElementById("gallery");
    const ending = document.getElementById("ending");
    const message = document.getElementById("message");
    const overlay = document.getElementById("overlay");
    const main = document.getElementById("main");

    button.style.display = "none";

    message.textContent = "أنت لست وحدك هنا...";

    overlay.classList.add("flash");
    main.classList.add("shake");

    setTimeout(() => {
        gallery.classList.remove("hidden");
    }, 500);

    setTimeout(() => {
        ending.classList.remove("hidden");
    }, 4000);
}
