// ===== MUSIC PLAYER FUNCTIONALITY =====
let audio = new Audio();
let isPlaying = false;
let currentSongIndex = 0;

const songs = [
    {
        title: "Adore You",
        artist: "Miley Cyrus",
        url: "music/Miley Cyrus - Adore You.mp3",
        duration: "4:38"
    },
    {
        title: "Every Minute",
        artist: "Justin Bieber",
        url: "music/Justin Bieber   Every Minute.mp3",
        duration: "4:23"
    },
    {
        title: "Love Me Harder",
        artist: "Ariana Grande and The Weeknd",
        url: "music/Ariana Grande, The Weeknd - Love Me Harder.mp3",
        duration: "3:30"
    }
];

// Load playlist
function loadPlaylist() {
    const playlistDiv = document.getElementById('playlistSongs');
    if (!playlistDiv) return;
    
    playlistDiv.innerHTML = '';
    
    songs.forEach((song, index) => {
        const playlistItem = document.createElement('div');
        playlistItem.className = `playlist-item ${index === 0 ? 'active' : ''}`;
        playlistItem.onclick = () => playSong(index);
        
        playlistItem.innerHTML = `
            <span class="song-number">${String(index + 1).padStart(2, '0')}</span>
            <div class="playlist-song-info">
                <span class="playlist-song-title">${song.title}</span>
                <span class="playlist-song-artist">${song.artist}</span>
            </div>
            <span class="playlist-duration">${song.duration}</span>
        `;
        
        playlistDiv.appendChild(playlistItem);
    });
}

// Load song
function loadSong(index) {
    const song = songs[index];
    audio.src = song.url;
    
    const titleEl = document.getElementById('currentSongTitle');
    const artistEl = document.getElementById('currentSongArtist');
    const durationEl = document.getElementById('duration');
    
    if (titleEl) titleEl.textContent = song.title;
    if (artistEl) artistEl.textContent = song.artist;
    if (durationEl) durationEl.textContent = song.duration;
    
    // Update active playlist
    document.querySelectorAll('.playlist-item').forEach((item, i) => {
        if (i === index) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

// Toggle play/pause
function togglePlay() {
    const playBtn = document.getElementById('playPauseBtn');
    const vinylRecord = document.getElementById('vinylRecord');
    
    if (isPlaying) {
        audio.pause();
        if (playBtn) playBtn.textContent = '▶️';
        if (vinylRecord) vinylRecord.classList.remove('playing');
    } else {
        audio.play();
        if (playBtn) playBtn.textContent = '⏸️';
        if (vinylRecord) vinylRecord.classList.add('playing');
    }
    isPlaying = !isPlaying;
}

// Play specific song
function playSong(index) {
    if (currentSongIndex !== index) {
        currentSongIndex = index;
        loadSong(index);
        if (isPlaying) {
            audio.play();
        } else {
            togglePlay();
        }
    } else {
        togglePlay();
    }
}

// Next song
function nextSong() {
    currentSongIndex = (currentSongIndex + 1) % songs.length;
    loadSong(currentSongIndex);
    if (isPlaying) {
        audio.play();
    }
}

// Previous song
function previousSong() {
    currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
    loadSong(currentSongIndex);
    if (isPlaying) {
        audio.play();
    }
}

// ===== AUDIO EVENT LISTENERS =====
audio.addEventListener('timeupdate', () => {
    if (audio.duration) {
        const progress = (audio.currentTime / audio.duration) * 100;
        const progressFill = document.getElementById('progressFill');
        const currentTimeEl = document.getElementById('currentTime');
        
        if (progressFill) {
            progressFill.style.width = progress + '%';
        }
        
        if (currentTimeEl) {
            const minutes = Math.floor(audio.currentTime / 60);
            const seconds = Math.floor(audio.currentTime % 60);
            currentTimeEl.textContent = minutes + ':' + (seconds < 10 ? '0' + seconds : seconds);
        }
    }
});

// Progress bar click
const progressBar = document.getElementById('progressBar');
if (progressBar) {
    progressBar.addEventListener('click', (e) => {
        const width = e.target.clientWidth;
        const clickX = e.offsetX;
        const duration = audio.duration;
        audio.currentTime = (clickX / width) * duration;
    });
}

// Volume control
const volumeSlider = document.getElementById('volumeSlider');
if (volumeSlider) {
    volumeSlider.addEventListener('input', (e) => {
        audio.volume = e.target.value;
    });
}

// Auto next song
audio.addEventListener('ended', () => {
    nextSong();
});

// ===== ENVELOPE FUNCTIONS =====
function openEnvelope() {
    const envelopePage = document.getElementById('envelopePage');
    const dashboard = document.getElementById('dashboard');
    
    if (envelopePage) {
        envelopePage.classList.add('opened');
    }
    
    setTimeout(() => {
        if (dashboard) {
            dashboard.classList.add('visible');
        }
        createHearts(15);
    }, 1000);
    
    setTimeout(() => {
        if (envelopePage) {
            envelopePage.style.display = 'none';
        }
    }, 2000);
}

// ===== SECTION NAVIGATION =====
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show selected section
    const selectedSection = document.getElementById(sectionId);
    if (selectedSection) {
        selectedSection.classList.add('active');
    }
    
    // Update navigation
    document.querySelectorAll('.nav-menu li').forEach((item, index) => {
        item.classList.remove('active');
        if ((sectionId === 'letter' && index === 0) ||
            (sectionId === 'song' && index === 1) ||
            (sectionId === 'gallery' && index === 2)) {
            item.classList.add('active');
        }
    });
    
    createHearts(8);
}

// ===== FLOATING HEARTS =====
function createHearts(count) {
    for (let i = 0; i < count; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.innerHTML = ['❤️', '💖', '💝', '💕', '💗'][Math.floor(Math.random() * 5)];
            heart.style.position = 'fixed';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.bottom = '0';
            heart.style.fontSize = (Math.random() * 30 + 15) + 'px';
            heart.style.color = '#ff4d6d';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '9999';
            heart.style.animation = `floatUp ${Math.random() * 3 + 2}s ease-out forwards`;
            document.body.appendChild(heart);
            
            setTimeout(() => heart.remove(), 4000);
        }, i * 100);
    }
}

// ===== INITIALIZATION =====
window.addEventListener('load', () => {
    loadPlaylist();
    loadSong(0);
});