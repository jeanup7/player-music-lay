const audio = document.getElementById('player-audio');
const playPauseBtn = document.querySelector('.play-pause-btn');
const playPauseIcon = playPauseBtn.querySelector('i');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
const progressBar = document.querySelector('.progress-bar');
const currentTimeSpan = document.querySelector('.current-time');
const totalTimeSpan = document.querySelector('.total-time');
const lyricsList = document.getElementById('lyrics-list');
const volumeBtn = document.querySelector('.volume-btn');
const volumeIcon = volumeBtn.querySelector('i');

const lyricsData = [
  { time: 13,  text: "Eu encontrei-a quando não quis" }, 
  { time: 19,  text: "Mais procurar o meu amor" },
  { time: 24,  text: "E quanto levou foi pra eu merecer" },
  { time: 30,  text: "Antes um mês, e eu já não sei" },
  { time: 35,  text: "E até quem me vê" },
  { time: 38,  text: "Lendo o jornal na fila do pão" },
  { time: 43,  text: "Sabe que eu te encontrei" },
  // Refrão
  { time: 49,  text: "Ninguém dirá que é tarde demais" },
  { time: 57,  text: "Que é tão diferente assim" },
  { time: 61,  text: "Do nosso amor" },
  { time: 64,  text: "A gente é que sabe, pequena" },

  // Verso 2
  { time: 69,  text: "Ah, vai, me diz o que é o sufoco" },
  { time: 76,  text: "Que eu te mostro alguém a fim de te acompanhar" },
  { time: 84,  text: "E se o caso for de ir à praia" },
  { time: 90,  text: "Eu levo essa casa numa sacola" },
  { time: 108,  text: "Eu encontrei-a e quis duvidar" },
  { time: 114, text: "Tanto clichê, deve não ser" },
  { time: 119, text: "Você me falou pra eu não me preocupar" },
  { time: 126, text: "Ter fé e ver coragem no amor" },
  { time: 130, text: "E só de te ver, eu penso em trocar" },
  { time: 137, text: "A minha TV, num jeito de te levar" },
  { time: 144, text: "A qualquer lugar que você queira" },
  { time: 151, text: "E ir onde o vento for" },
  { time: 157, text: "Que pra nós dois sair de casa já é" },
  { time: 166, text: "Se aventurar" },

  { time: 176.3,  text: "Ah vai" },
  { time: 179,  text: "Me diz o que é o sossego" },
  { time: 184,  text: "Que eu te mostro alguém" },
  { time: 188,  text: "A fim de te acompanhar" },
  { time: 191,  text: "E se o tempo for te levar" },
  { time: 197,  text: "Eu sigo essa hora e pego carona" },
  { time: 207, text: "Pra te acompanhar" },
  { time: 210.3, text: "🎵 (Solo Instrumental) 🎵" }
];

let isPlaying = false;
let currentLyricIndex = -1;

function togglePlay() {
  if (isPlaying) {
    audio.pause();
    playPauseIcon.classList.remove('fa-pause');
    playPauseIcon.classList.add('fa-play');
  } else {
    audio.play();
    playPauseIcon.classList.remove('fa-play');
    playPauseIcon.classList.add('fa-pause');
  }
  isPlaying = !isPlaying;
}

function updateProgress(e) {
  const { duration, currentTime } = e.srcElement;
  if (!duration) return; 
  progressBar.value = currentTime;
  progressBar.max = duration;
  currentTimeSpan.innerText = formatTime(currentTime);
  totalTimeSpan.innerText = formatTime(duration);
  syncLyrics(currentTime);
}

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
}

function setProgress(e) {
  const duration = audio.duration;
  if (!duration) return;
  audio.currentTime = e.target.value;
}

function nextTrack() { audio.currentTime += 10; }
function prevTrack() { audio.currentTime -= 10; }

let isMuted = false;
function toggleVolume() {
  if (isMuted) {
    audio.volume = 1;
    volumeIcon.classList.remove('fa-volume-mute');
    volumeIcon.classList.add('fa-volume-up');
  } else {
    audio.volume = 0;
    volumeIcon.classList.remove('fa-volume-up');
    volumeIcon.classList.add('fa-volume-mute');
  }
  isMuted = !isMuted;
}

function loadLyrics() {
  lyricsList.innerHTML = '';
  lyricsData.forEach((lyric, index) => {
    const p = document.createElement('p');
    p.innerText = lyric.text;
    p.id = `lyric-${index}`; 
    p.addEventListener('click', () => {
      audio.currentTime = lyric.time; 
      audio.play();
      if (!isPlaying) togglePlay();
    });
    lyricsList.appendChild(p);
  });
}

function syncLyrics(currentTime) {
  const index = lyricsData.findIndex((lyric, i) => {
    return currentTime >= lyric.time && (i === lyricsData.length - 1 || currentTime < lyricsData[i + 1].time);
  });

  if (index !== currentLyricIndex && index !== -1) {
    const prevActive = document.querySelector('.lyrics-list p.active');
    if (prevActive) prevActive.classList.remove('active');
    const currentActive = document.getElementById(`lyric-${index}`);
    if (currentActive) {
      currentActive.classList.add('active');
      scrollLyricsToActive(currentActive);
    }
    currentLyricIndex = index;
  }
}

function scrollLyricsToActive(activeElement) {
  activeElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

loadLyrics();

playPauseBtn.addEventListener('click', togglePlay);
prevBtn.addEventListener('click', prevTrack);
nextBtn.addEventListener('click', nextTrack);
volumeBtn.addEventListener('click', toggleVolume);
audio.addEventListener('timeupdate', updateProgress);
audio.addEventListener('loadedmetadata', updateProgress); 
progressBar.addEventListener('input', setProgress);