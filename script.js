// --- FUNGSI TOGGLE MENU ---
function toggleMenu() {
  const sidebar = document.getElementById("sidebar");
  sidebar.style.width = sidebar.style.width === "250px" ? "0" : "250px";
}

// --- FUNGSI KIRIM WA ---
function sendToWA() {
  const msg = document.getElementById("replyMsg").value;
  const phone = "6281316686643";
  if (msg.trim() === "") {
    alert("Kasih aku sweet2 juga dong hehe...");
  } else {
    window.open(
      `https://wa.me/${phone}?text=Balasan Valentine: ${encodeURIComponent(msg)}`,
    );
  }
}

// --- FUNGSI HUJAN HATI ---
function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart-drop");
  const hearts = ["❤️", "💖", "💕", "💗", "🌸"];
  heart.innerText = hearts[Math.floor(Math.random() * hearts.length)];
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 20 + 10 + "px";
  heart.style.animationDuration = Math.random() * 3 + 2 + "s";
  heart.style.opacity = Math.random() * 0.5 + 0.5;
  document.body.appendChild(heart);
  setTimeout(() => {
    heart.remove();
  }, 5000);
}
setInterval(createHeart, 300);

// --- FUNGSI TYPING EFFECT ---
// Gunakan tanda backtick (tombol di bawah Esc) agar bisa baris baru
const isiPesan =
  "Happy Valentine’s Day, Cantik. \n\nSitting here today, I can’t help but look back to the day we first met and how far we’ve come since May 31st. Looking at you still feels like the best thing that ever happened to me, and I cherish every little habit we share, especially those nights when you won't go to sleep unless I tell you a story haha. \n\nI miss being there for you every second we’re apart, and I’m sorry if I sometimes get too clingy or ask for too much of your time, it’s just because you’re my safe place when the world feels heavy. \n\nI’m working so hard for my future, but my heart always stays with you. and I promise to keep trying my best to love you better. Thank you for being my sanctuary. I love you so much, now and always. ❤️";

let index = 0;
let hasStarted = false;

function typeEffect() {
  const target = document.getElementById("typewriter");
  if (target && index < isiPesan.length) {
    const char = isiPesan.charAt(index);
    target.innerHTML += char === "\n" ? "<br>" : char;
    index++;
    setTimeout(typeEffect, 50);
  }
}

// Jalankan mengetik saat section message terlihat
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !hasStarted) {
        hasStarted = true;
        typeEffect();
      }
    });
  },
  { threshold: 0.2 },
);

// Pastikan id ini ada di HTML kamu
if (document.querySelector(".message-section")) {
  observer.observe(document.querySelector(".message-section"));
}

// 3. EFEK CAHAYA MENGIKUTI JARI/MOUSE
const glow = document.querySelector(".cursor-glow");
if (glow) {
  document.addEventListener("mousemove", (e) => {
    glow.style.opacity = "1";
    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";
  });

  document.addEventListener("touchmove", (e) => {
    glow.style.opacity = "1";
    glow.style.left = e.touches[0].clientX + "px";
    glow.style.top = e.touches[0].clientY + "px";
  });
}
//Foto Muncul//
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("appear");
      }
    });
  },
  { threshold: 0.1 },
);

document.querySelectorAll(".photo-item, .section-title").forEach((el) => {
  revealObserver.observe(el);
});

//lagu//
function startValentine() {
  // ... kode musik dan overlay yang tadi ...
  const song = document.getElementById("mySong");
  song.play();

  // Hitung Hari Jadian (Akurat dari 31 Mei 2025)
  const startDate = new Date("2025-05-31");
  const today = new Date();

  // Menghitung selisih milidetik lalu diubah ke hari
  const diffTime = Math.abs(today - startDate);
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  // Animasi angka berjalan (Lambat & Syahdu)
  let count = 0;
  const targetDays = diffDays;

  // Kecepatan: 30ms per angka (cocok untuk angka sekitar 250-an)
  let counter = setInterval(() => {
    count += 1;

    if (count >= targetDays) {
      count = targetDays;
      clearInterval(counter);
    }
    document.getElementById("day-number").innerText = count;
  }, 30);

  // Hilangkan overlay
  document.getElementById("overlay").style.opacity = "0";
  setTimeout(() => {
    document.getElementById("overlay").style.display = "none";
  }, 1000);
}
