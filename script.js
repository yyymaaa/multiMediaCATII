document.addEventListener("DOMContentLoaded", () => {
    const video = document.getElementById("wildlife-video");
    const button = document.getElementById("video-btn");

    button.addEventListener("click", () => {
        if (video.paused) {
            video.play();
            button.textContent = "Pause Video";
        } else {
            video.pause();
            button.textContent = "Play Video";
        }
    });
});