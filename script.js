document.addEventListener('DOMContentLoaded', () => {
    // --- VARIABLES PRINCIPALES ---
    const enterScreen = document.getElementById('enter-screen');
    const mainContent = document.getElementById('main-content');
    const typingText = document.getElementById('typing-text');
    
    // --- LÓGICA DE MÚSICA (PLAYLIST) ---
    const audio = document.getElementById('audio');
    const songTitle = document.getElementById('song-title');
    const songArtist = document.getElementById('song-artist');
    const vinyl = document.getElementById('vinyl');
    const playIcon = document.getElementById('play-icon');

    // Lista de canciones
    const playlist = [
        {
            title: "Midnight City (Slowed)",
            artist: "M83",
            src: "https://cdn.pixabay.com/download/audio/2022/10/25/audio_5147313364.mp3"
        },
        {
            title: "Night Drive Phonk",
            artist: "Unknown",
            src: "https://cdn.pixabay.com/download/audio/2023/02/10/audio_5542b65675.mp3"
        },
        {
            title: "Cyberpunk Vibe",
            artist: "System",
            src: "https://cdn.pixabay.com/download/audio/2022/03/10/audio_c8c8a73467.mp3"
        }
    ];

    let currentSongIndex = 0;
    let isPlaying = false;

    // Función para cargar canción sin reproducir automáticamente (inicial)
    function loadSong(index) {
        const song = playlist[index];
        audio.src = song.src;
        songTitle.innerText = song.title;
        songArtist.innerText = song.artist;
    }

    // Funciones globales para botones
    window.playSong = () => {
        audio.play();
        isPlaying = true;
        vinyl.classList.add('vinyl-spin');
        playIcon.classList.remove('fa-play');
        playIcon.classList.add('fa-pause');
    };

    window.pauseSong = () => {
        audio.pause();
        isPlaying = false;
        vinyl.classList.remove('vinyl-spin');
        playIcon.classList.remove('fa-pause');
        playIcon.classList.add('fa-play');
    };

    window.togglePlay = () => {
        if (isPlaying) { pauseSong(); } else { playSong(); }
    };

    window.nextSong = () => {
        currentSongIndex++;
        if (currentSongIndex > playlist.length - 1) currentSongIndex = 0;
        loadSong(currentSongIndex);
        playSong();
    };

    window.prevSong = () => {
        currentSongIndex--;
        if (currentSongIndex < 0) currentSongIndex = playlist.length - 1;
        loadSong(currentSongIndex);
        playSong();
    };

    // Cargar la primera canción al inicio
    loadSong(currentSongIndex);

    // --- ENTRADA AL SITIO ---
    enterScreen.addEventListener('click', () => {
        enterScreen.style.opacity = '0';
        
        // Iniciar música
        audio.volume = 0.4;
        playSong();

        setTimeout(() => {
            enterScreen.style.display = 'none';
            mainContent.classList.remove('hidden');
            
            // EFECTO DE GLITCH EN NOMBRE Y UID AL ENTRAR
            const nameEl = document.getElementById('main-name');
            const uidEl = document.getElementById('main-uid');
            
            // Añadir clases de animación
            nameEl.classList.add('start-glitch');
            uidEl.classList.add('start-decode');

            // Quitar clases después de 1 segundo para que pare
            setTimeout(() => {
                nameEl.classList.remove('start-glitch');
                uidEl.classList.remove('start-decode');
            }, 1000);

            typeWriter();
        }, 800);
    });

    // Efecto Typewriter Bio
    const textToType = "coding the darkness...";
    let i = 0;
    function typeWriter() {
        if (i < textToType.length) {
            typingText.innerHTML += textToType.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    }

    // --- EFECTO SPARKLES (Mouse) ---
    document.addEventListener('mousemove', function(e) {
        let body = document.querySelector('body');
        let sparkle = document.createElement('span');
        sparkle.style.left = e.offsetX + 'px';
        sparkle.style.top = e.offsetY + 'px';
        sparkle.style.position = 'absolute';
        sparkle.style.width = '2px';
        sparkle.style.height = '2px';
        sparkle.style.background = '#fff';
        sparkle.style.pointerEvents = 'none';
        body.appendChild(sparkle);
        setTimeout(() => { sparkle.remove(); }, 800);
    });
});

// --- LÓGICA DE MODALES (VENTANAS) ---
window.openModal = function(modalId) {
    // Cerrar otros
    const modals = document.querySelectorAll('.modal');
    modals.forEach(m => {
        m.classList.add('hidden-modal');
        // Resetear la animación del contenido
        const content = m.querySelector('.modal-content');
        if(content) content.classList.remove('modal-active-anim');
    });
    
    // Abrir seleccionado
    const modal = document.getElementById(modalId);
    modal.classList.remove('hidden-modal');

    // Trigger de animación (pequeño timeout para que el navegador procese el display:block primero)
    setTimeout(() => {
        modal.querySelector('.modal-content').classList.add('modal-active-anim');
    }, 10);
    
    document.getElementById('profile-card').style.filter = "blur(5px)";
}

window.closeModal = function(modalId) {
    const modal = document.getElementById(modalId);
    const content = modal.querySelector('.modal-content');
    
    // Quitar clase de animación primero
    content.classList.remove('modal-active-anim');
    
    // Esperar a que termine la transición CSS (0.3s) para ocultar
    setTimeout(() => {
        modal.classList.add('hidden-modal');
        document.getElementById('profile-card').style.filter = "none";
    }, 300);
}

// --- LÓGICA DEL CARROUSEL ---
let slideIndex = 0;
const slides = document.getElementsByClassName("slide");

window.changeSlide = function(n) {
    slideIndex += n;
    if (slideIndex >= slides.length) { slideIndex = 0; }
    if (slideIndex < 0) { slideIndex = slides.length - 1; }
    
    for (let i = 0; i < slides.length; i++) {
        slides[i].classList.remove("active");
    }
    slides[slideIndex].classList.add("active");
}

window.btnEffect = function(element) {
    element.classList.add('btn-click-anim');
    setTimeout(() => {
        element.classList.remove('btn-click-anim');
    }, 300);
}