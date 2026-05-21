const audio = document.getElementById("audioPlayer");
const playPauseBtn = document.getElementById("playPauseBtn");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
const shuffleBtn = document.getElementById("shuffleBtn");
const repeatBtn = document.getElementById("repeatBtn");
const likeBtn = document.getElementById("likeBtn");

const searchInput = document.getElementById("searchInput");
const progressBar = document.getElementById("progressBar");
const volumeSlider = document.getElementById("volumeSlider");
const songTitle = document.getElementById("songTitle");

const allSongsBtn = document.getElementById("allSongsBtn");
const likedSongsBtn = document.getElementById("likedSongsBtn");

const searchResultsBox = document.getElementById("searchResults");

/* 🎵 MASTER LIST */
const songs = [
  { title: "Song 1", src: "song.mp3.mp3" },
  { title: "Song 2", src: "song1.mp3.mp3" },
  { title: "Song 3", src: "song2.mp3.mp3" }
];

/* ❤️ LIKES */
let likedSongs = JSON.parse(localStorage.getItem("likedSongs")) || [];

/* 🎧 STATE */
let currentIndex = 0;
let isShuffle = false;
let isRepeat = false;

/* 📥 LOAD SONG */
function loadSong(i) {
  audio.src = songs[i].src;
  songTitle.textContent = songs[i].title;

  likeBtn.textContent = likedSongs.includes(i) ? "❤️" : "🤍";
}

/* ▶ PLAY / PAUSE */
playPauseBtn.onclick = () => {
  audio.paused ? audio.play() : audio.pause();
};

/* ⏭ NEXT (FIXED SHUFFLE PROPERLY) */
function nextSong() {

  if (isShuffle) {
    let newIndex;

    do {
      newIndex = Math.floor(Math.random() * songs.length);
    } while (newIndex === currentIndex && songs.length > 1);

    currentIndex = newIndex;
  } else {
    currentIndex = (currentIndex + 1) % songs.length;
  }

  loadSong(currentIndex);
  audio.play();
  playPauseBtn.textContent = "⏸️";
}

nextBtn.onclick = nextSong;

/* ⏮ PREV */
prevBtn.onclick = () => {
  currentIndex = (currentIndex - 1 + songs.length) % songs.length;
  loadSong(currentIndex);
  audio.play();
};

/* 🔀 SHUFFLE (🔥 FIXED IMMEDIATE BEHAVIOR) */
shuffleBtn.onclick = () => {

  isShuffle = !isShuffle;
  shuffleBtn.style.color = isShuffle ? "#1db954" : "white";

  // 🚀 IMPORTANT: when enabled → immediately change song
  if (isShuffle) {

    let newIndex;

    do {
      newIndex = Math.floor(Math.random() * songs.length);
    } while (newIndex === currentIndex && songs.length > 1);

    currentIndex = newIndex;

    loadSong(currentIndex);
    audio.play();
    playPauseBtn.textContent = "⏸️";
  }
};

/* 🔁 REPEAT */
repeatBtn.onclick = () => {
  isRepeat = !isRepeat;
  repeatBtn.style.color = isRepeat ? "#1db954" : "white";
};

/* ❤️ LIKE */
likeBtn.onclick = () => {

  if (likedSongs.includes(currentIndex)) {
    likedSongs = likedSongs.filter(i => i !== currentIndex);
  } else {
    likedSongs.push(currentIndex);
  }

  localStorage.setItem("likedSongs", JSON.stringify(likedSongs));
  loadSong(currentIndex);
};

/* 🎵 ALL SONGS BUTTON */
allSongsBtn.onclick = () => {
  currentIndex = 0;
  loadSong(currentIndex);
  audio.play();
};

/* ❤️ LIKED SONGS BUTTON */
likedSongsBtn.onclick = () => {

  if (likedSongs.length === 0) {
    alert("No liked songs ❤️");
    return;
  }

  currentIndex = likedSongs[0];
  loadSong(currentIndex);
  audio.play();
};

/* 🔍 SEARCH */
searchInput.oninput = () => {

  let q = searchInput.value.toLowerCase();
  searchResultsBox.innerHTML = "";

  songs.forEach((song, index) => {

    if (song.title.toLowerCase().includes(q)) {

      let div = document.createElement("div");
      div.innerText = song.title;

      div.onclick = () => {
        currentIndex = index;
        loadSong(currentIndex);
        audio.play();
        searchResultsBox.innerHTML = "";
        searchInput.value = "";
      };

      searchResultsBox.appendChild(div);
    }
  });
};

/* 📊 PROGRESS */
audio.ontimeupdate = () => {
  progressBar.value = (audio.currentTime / audio.duration) * 100;
};

/* 🔊 VOLUME */
volumeSlider.oninput = () => {
  audio.volume = volumeSlider.value / 100;
};

/* 🔁 AUTO NEXT */
audio.onended = () => {
  if (isRepeat) {
    audio.play();
  } else {
    nextSong();
  }
};

/* 🚀 INIT */
loadSong(currentIndex);