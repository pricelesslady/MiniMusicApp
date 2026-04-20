    const audio = document.getElementById("audio");
    const playBtn = document.querySelector(".play");
    const prevBtn = document.querySelectorAll(".btn")[0];
    const nextBtn = document.querySelectorAll(".btn")[2];
    const progress = document.querySelector(".progress");
    const progressContainer = document.querySelector(".progress-container");
    const title = document.querySelector(".song-info h2");
    const artist = document.querySelector(".song-info p");
    const cover = document.querySelector(".cover img");

    // 🎵 Your songs (CHANGE these paths to your own files)
    const songs = [
    {
    name: "Kadosh",
    title: "Kadosh",
    artist: "Dunsin Oyekan",
    cover: "cover/Dunsin Oyekan.jpeg"
    },
    {
    name: "Broken",
    title: "Broken",
    artist: "Kaestrings",
    cover: "cover/KaeString.jpeg"
    },
    {
    name: "Constant",
    title: "Constant",
    artist: "Maverick_city_Music",
    cover: "cover/Madrick.jpeg"
    },
    {
    name: "Jesus",
    title: "Jesus",
    artist: "Maverick_city_Music",
    cover: "cover/Madrick.jpeg"
    },
    {
    name: "Balogun",
    title: "Baologun",
    artist: "Pelumi Deborah",
    cover: "cover/Pelumi Deborah.jpeg"
    }
    ];

    let songIndex = 0;
    let isPlaying = false;

    // Load song
    function loadSong(song) {
    audio.pause();
    audio.currentTime = 0;

    title.innerText = song.title;
    artist.innerText = song.artist;

    // ✅ use ONLINE TEST AUDIO (reliable)
    audio.src = `music/${song.name}.mp3`;

    cover.src = song.cover;

    // 🔥 force reload
    audio.load();
    }
    // Play song
    function playSong() {
    isPlaying = true;
    playBtn.innerText = "⏸";

    audio.muted = false;

    audio.play()
    .then(() => {
    console.log("Playing...");
    })
    .catch(error => {
    console.error("Playback error:", error);
    });
    }

    // Pause song
    function pauseSong() {
    isPlaying = false;
    playBtn.innerText = "▶";
    audio.pause();
    }

    // Toggle play
    playBtn.addEventListener("click", () => {
    if (isPlaying) {
    pauseSong();
    } else {
    playSong();
    }
    });

    // Next song
    function nextSong() {
    songIndex++;
    if (songIndex > songs.length - 1) {
    songIndex = 0;
    }
    loadSong(songs[songIndex]);
    playSong();
    }

    // Previous song
    function prevSong() {
    songIndex--;
    if (songIndex < 0) {
    songIndex = songs.length - 1;
    }
    loadSong(songs[songIndex]);
    playSong();
    }

    nextBtn.addEventListener("click", nextSong);
    prevBtn.addEventListener("click", prevSong);

    // Update progress bar
    audio.addEventListener("timeupdate", (e) => {
    const { duration, currentTime } = e.srcElement;
    const progressPercent = (currentTime / duration) * 100;
    progress.style.width = `${progressPercent}%`;
    });

    // Click to seek
    progressContainer.addEventListener("click", (e) => {
    const width = progressContainer.clientWidth;
    const clickX = e.offsetX;
    const duration = audio.duration;

    audio.currentTime = (clickX / width) * duration;
    });

    // Auto next when song ends
    audio.addEventListener("ended", nextSong);

    // Load first song
    loadSong(songs[songIndex]);




    const speedButtons = document.querySelectorAll(".speed-btn");

    speedButtons.forEach(btn => {
    btn.addEventListener("click", () => {
    // remove active from all
    speedButtons.forEach(b => b.classList.remove("active"));

    // add active to clicked
    btn.classList.add("active");

    // change speed
    const speed = btn.getAttribute("data-speed");
    audio.playbackRate = speed;
    });
    });