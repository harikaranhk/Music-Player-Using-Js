// Select elements
let now_playing = document.querySelector(".now-playing");
let track_art = document.querySelector(".track-art");
let track_name = document.querySelector(".track-name");
let track_artist = document.querySelector(".track-artist");

let playpause_btn = document.querySelector(".playpause-track");
let seek_slider = document.querySelector(".seek_slider");
let curr_time = document.querySelector(".current-time");
let total_duration = document.querySelector(".total-duration");

let musicList = document.getElementById("music-list");

// Player variables
let track_index = 0;
let isPlaying = false;
let updateTimer;
let curr_track = document.createElement("audio");

// Song list
let track_list = [
  {
    name: "Aaromaley - Eppadi Vandhaayo Song",
    artist: "Chinmayi",
    image: "e.jpg",
    path: "Aaromaley - Eppadi Vandhaayo Song.mp3"
  },
  {
    name: "Dude-oorum Blood",
    artist: "Sai Abhyankkar",
    image: "map.jpg",
    path: "Dude Song.mp3"
  },
  {
    name: "Minnalala Song",
    artist: "Sid Sriram",
    image: "min.jpg",
    path: "Minnal Wala Ringtone.mp3"
  },
  {
    name: "Idly Kadai-Kodi Velaka Song",
    artist: "G.V. Prakash Kumar",
    image: "dhanush.jpg",
    path: "Kodi Velaka.mp3"
  },
  {
    name: "Vizhi Veekura Song",
    artist: "Sai Abhyankkar",
    image: "sai.jpg",
    path: "Vizhi Veekura Ringtone.mp3"
  },
  {
    name: "Sirai Movie - Neelothi Song",
    artist: "Vikram Prabu",
    image: "n.jpg",
    path: "Sirai Movie - Neelothi Song.mp3"
  }
];


// =========================
// 🎹 Keyboard Controls
// =========================
document.addEventListener("keydown", function (event) {
  if (event.target.tagName === "INPUT") return;

  // Space → Play/Pause
  if (event.code === "Space" && !event.repeat) {
    event.preventDefault();
    playpauseTrack();
  }

  // Arrow controls
  switch (event.code) {
    case "ArrowRight":
      nextTrack();
      break;

    case "ArrowLeft":
      prevTrack();
      break;

    case "ArrowUp":
      curr_track.volume = Math.min(curr_track.volume + 0.1, 1);
      break;

    case "ArrowDown":
      curr_track.volume = Math.max(curr_track.volume - 0.1, 0);
      break;
  }
});


// =========================
// 🎵 Load Playlist
// =========================
function loadLibrary() {
  musicList.innerHTML = "";

  track_list.forEach((track, index) => {
    let li = document.createElement("li");
    li.textContent = track.name + " - " + track.artist;

    li.addEventListener("click", () => {
      document.querySelectorAll("#music-list li")
        .forEach(el => el.classList.remove("active"));

      li.classList.add("active");

      track_index = index;
      loadTrack(track_index);
      playTrack();
    });

    musicList.appendChild(li);
  });
}


// =========================
// 🎧 Load Track
// =========================
function loadTrack(index) {
  clearInterval(updateTimer);
  resetValues();

  curr_track.src = track_list[index].path;
  curr_track.load();

  track_art.style.backgroundImage =
    "url(" + track_list[index].image + ")";

  track_name.textContent = track_list[index].name;
  track_artist.textContent = track_list[index].artist;

  now_playing.textContent =
    "Playing " + (index + 1) + " of " + track_list.length;

  updateTimer = setInterval(seekUpdate, 1000);

  // Fix duplicate event bug
  curr_track.removeEventListener("ended", nextTrack);
  curr_track.addEventListener("ended", nextTrack);
}


// =========================
// ⏯ Play / Pause
// =========================
function playpauseTrack() {
  isPlaying ? pauseTrack() : playTrack();
}

function playTrack() {
  curr_track.play();
  isPlaying = true;
  playpause_btn.innerHTML = '<i class="fa fa-pause"></i>';
}

function pauseTrack() {
  curr_track.pause();
  isPlaying = false;
  playpause_btn.innerHTML = '<i class="fa fa-play"></i>';
}


// =========================
// ⏭ Next / Prev
// =========================
function nextTrack() {
  track_index = (track_index + 1) % track_list.length;
  loadTrack(track_index);
  playTrack();
}

function prevTrack() {
  track_index =
    (track_index - 1 + track_list.length) % track_list.length;
  loadTrack(track_index);
  playTrack();
}


// =========================
// ⏱ Seek
// =========================
function seekTo() {
  let seekto = curr_track.duration * (seek_slider.value / 100);
  curr_track.currentTime = seekto;
}

function seekUpdate() {
  if (!isNaN(curr_track.duration)) {
    let seekPosition =
      (curr_track.currentTime / curr_track.duration) * 100;

    seek_slider.value = seekPosition;

    let currentMinutes = Math.floor(curr_track.currentTime / 60);
    let currentSeconds = Math.floor(curr_track.currentTime % 60);
    let durationMinutes = Math.floor(curr_track.duration / 60);
    let durationSeconds = Math.floor(curr_track.duration % 60);

    if (currentSeconds < 10) currentSeconds = "0" + currentSeconds;
    if (durationSeconds < 10) durationSeconds = "0" + durationSeconds;

    curr_time.textContent = currentMinutes + ":" + currentSeconds;
    total_duration.textContent = durationMinutes + ":" + durationSeconds;
  }
}


// =========================
// 🔄 Reset
// =========================
function resetValues() {
  curr_time.textContent = "00:00";
  total_duration.textContent = "00:00";
  seek_slider.value = 0;
}


// =========================
// 🚀 Initialize
// =========================
loadLibrary();
loadTrack(track_index);