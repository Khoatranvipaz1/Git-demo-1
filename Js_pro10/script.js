let progress = document.getElementById("progress")
let song = document.getElementById("song")
let ctrlIcon = document.getElementById("ctrlIcon")

song.onloadedmetadata = function () {
    progress.max = song.duration;
    progress.value = song.currentTime;

}

function playPause() {
    if (ctrlIcon.classList.contains("fa-pause")) {
        song.pause();
        ctrlIcon.classList.remove("fa-pause");
        ctrlIcon.classList.add("fa-play");
    }
    else {
        song.play();
        ctrlIcon.classList.remove("fa-play");
        ctrlIcon.classList.add("fa-pause");
    }
}

// Cập nhật thanh progress theo thời gian thực
setInterval(() => {
    progress.value = song.currentTime;
}, 500);

// Khi người dùng tua
progress.oninput = function () {
    song.currentTime = progress.value;
}

function rewind() {
    song.currentTime = Math.max(0, song.currentTime - 5);
}

function forward() {
    song.currentTime = Math.min(song.duration, song.currentTime + 5);
}
