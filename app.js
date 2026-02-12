const masterbackward = document.querySelector('.master-backward');
const masterplay = document.querySelector('.master-play');
const masterforward = document.querySelector('.master-forward');
const time = document.querySelector('#time');
const musicCard = document.querySelectorAll('.music');
const overlay = document.querySelector('#overlay');
const playerModal = document.querySelector('#playerModal');
const playerTitle = document.querySelector('#playerTitle');
const caption = document.querySelector('#caption');
const titleimg = document.querySelector('#titleimg');
const progressBar = document.querySelector('#progressBar');
const volume = document.querySelector('#volume');
const volumeBtn = document.querySelector('#volumeBtn');
const gif = document.querySelector('.gif');
const close = document.querySelector('.close');

let audio = new Audio();

// =================== Music Controller ================
// fontawesome icons controls
masterplay.addEventListener('click', () => {
    if (audio.paused) {
        audio.play();
        masterplay.classList.replace('fa-play', 'fa-pause');
        gif.classList.add('gif-visible');
    } else {
        audio.pause();
        masterplay.classList.replace('fa-pause', 'fa-play');
        gif.classList.remove('gif-visible');
    }
});
masterforward.addEventListener('click', () => {
    audio.currentTime = Math.min(
        audio.currentTime + 5,
        audio.duration || audio.currentTime
    );
});
masterbackward.addEventListener('click', () => {
    audio.currentTime = Math.max(audio.currentTime - 5, 0);
});

// progress Bar controls
audio.addEventListener('loadedmetadata', () => {
    progressBar.max = audio.duration;
});

audio.addEventListener('timeupdate', () => {
    progressBar.value = audio.currentTime;
});

progressBar.addEventListener('input', () => {
    audio.currentTime = progressBar.value;
});

audio.addEventListener('ended', () => {
    gif.classList.remove('gif-visible');
    masterplay.classList.replace('fa-pause', 'fa-play');
    progressBar.value = 0;
});

// ======================== Volume =======================
audio.volume = 1; // 100%
volume.addEventListener('input', () => {
    audio.muted = false;
    audio.volume = volume.value;

    if (Number(volume.value) === 0) {
        volumeBtn.classList.remove('fa-volume-up');
        volumeBtn.classList.add('fa-volume-xmark');
    } else {
        volumeBtn.classList.remove('fa-volume-xmark');
        volumeBtn.classList.add('fa-volume-up');
    }
});
volumeBtn.addEventListener('click', () => {
    if (volumeBtn.classList.contains('fa-volume-up')) {
        volumeBtn.classList.remove('fa-volume-up');
        volumeBtn.classList.add('fa-volume-xmark');
        audio.muted = true;
    } else {
        volumeBtn.classList.remove('fa-volume-xmark');
        volumeBtn.classList.add('fa-volume-up');
        audio.muted = false;
    }
});

// ======================== Time ==========================
setInterval(() => {
    const seconds = Math.floor(audio.currentTime);
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    time.innerHTML = `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}, 500);

// ======================= Music Card ========================
musicCard.forEach((c) => {
    c.addEventListener('click', () => {
        playerTitle.innerHTML = c.querySelector('h5').innerText;
        caption.innerHTML = c.querySelector('p').innerText;
        titleimg.src = c.querySelector('img').src;
        audio.pause();
        audio.currentTime = 0;
        audio.src = `songs/${playerTitle.innerHTML}.mp3`;
        overlay.style.visibility = "visible";
        playerModal.style.margin = "0";
    });
});
close.addEventListener('click', ()=>{
    audio.pause();
    masterplay.classList.replace('fa-pause', 'fa-play');
    gif.classList.remove('gif-visible');
    progressBar.value = 0;
    overlay.style.visibility = "hidden";
    playerModal.style.margin = "-10000px"; 
})
overlay.addEventListener('click', () => {
    audio.pause();
    masterplay.classList.replace('fa-pause', 'fa-play');
    gif.classList.remove('gif-visible');
    progressBar.value = 0;
    overlay.style.visibility = "hidden";
    playerModal.style.margin = "-10000px"; 
});