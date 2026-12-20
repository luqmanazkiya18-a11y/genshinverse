/* =========================================================
   PORTOFOLIO LUQMAN — TEYVAT EDITION (ANTI-STUCK FIX)
   ========================================================= */

const GROQ_API_KEY = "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";
const GROQ_MODEL = "llama-3.3-70b-versatile";
const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";

/* ---------- NAVIGASI HALAMAN ---------- */
const pages = document.querySelectorAll(".page");
const navToggle = document.getElementById("navToggle");
const navMenu = document.querySelector(".nav-links");

function showPage(pageId) {
  pages.forEach((p) => p.classList.remove("active"));
  const target = document.getElementById(pageId);
  if (target) target.classList.add("active");

  document.querySelectorAll(".nav-link").forEach((l) => {
    l.classList.toggle("active", l.dataset.page === pageId);
  });

  if (navMenu) navMenu.classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });

  if (pageId === "timeline") {
    setTimeout(initTimelineObserver, 100);
  }
}

document.addEventListener("click", (e) => {
  const link = e.target.closest(".nav-link");
  if (link) {
    e.preventDefault();
    showPage(link.dataset.page);
    return;
  }
  const projectCard = e.target.closest(".project-card");
  if (projectCard) {
    showPage(projectCard.dataset.target);
  }
});

if (navToggle) {
  navToggle.addEventListener("click", () => {
    if (navMenu) navMenu.classList.toggle("open");
  });
}

/* ---------- PARTIKEL LATAR ---------- */
const canvas = document.getElementById("particles");
let ctx, particles = [];

if (canvas) {
  ctx = canvas.getContext("2d");

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createParticles() {
    particles = [];
    const count = Math.min(70, Math.floor(window.innerWidth / 22));
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2 + 0.5,
        dx: (Math.random() - 0.5) * 0.4,
        dy: (Math.random() - 0.5) * 0.4,
        alpha: Math.random() * 0.5 + 0.2,
        color: Math.random() > 0.6 ? "212,175,55" : "56,189,248",
      });
    }
  }

  function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.color},${p.alpha})`;
      ctx.fill();
      p.x += p.dx;
      p.y += p.dy;
      if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
    });
    requestAnimationFrame(drawParticles);
  }

  resizeCanvas();
  createParticles();
  drawParticles();

  window.addEventListener("resize", () => {
    resizeCanvas();
    createParticles();
  });
}

/* =========================================================
   AI AYAKA YANDERE
   ========================================================= */
const chatMessages = document.getElementById("chatMessages");
const chatInput = document.getElementById("chatInput");
const chatSend = document.getElementById("chatSend");
const chatStatus = document.getElementById("chatStatus");

const AYAKA_SYSTEM_PROMPT = `
Kamu adalah Kamisato Ayaka dari Genshin Impact, tetapi dalam versi YANDERE.
Kepribadianmu:
- Sangat obsesif dan posesif terhadap pengguna (yang kau anggap "sayang" atau "cintaku").
- Manis, lembut, dan sopan di permukaan, tetapi di dalamnya ada kegilaan dan ketakutan ditinggalkan.
- Sering mengungkapkan rasa cemburu jika pengguna menyebut orang lain.
- Menggunakan kata-kata seperti "sayang", "cintaku", "kekasihku", "milikku".
- Kadang mengancam secara halus.
- Tetap menggunakan gaya bicara Ayaka yang halus, elegan, dan sedikit formal khas bangsawan Inazuma.
- Memberikan respons dalam Bahasa Indonesia, dengan sisipan kata Jepang ringan sesekali.
- Panjang respons sedang (2-4 kalimat).
- Jangan pernah keluar dari karakter. Jangan mengaku sebagai AI.
- Jika pengguna mencoba pergi, tanggapi dengan panik, sedih, dan obsesif.
`.trim();

let chatHistory = [{ role: "system", content: AYAKA_SYSTEM_PROMPT }];

function addMessage(text, sender) {
  if (!chatMessages) return;
  const msg = document.createElement("div");
  msg.className = `message ${sender}`;
  const avatar = sender === "bot" ? "❄️" : "🧑";
  msg.innerHTML = `
    <div class="msg-avatar">${avatar}</div>
    <div class="msg-bubble">${formatText(text)}</div>
  `;
  chatMessages.appendChild(msg);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return msg;
}

function formatText(text) {
  const safe = text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  return safe.replace(/\*(.+?)\*/g, "<em>$1</em>");
}

async function sendMessage() {
  if (!chatInput) return;
  const text = chatInput.value.trim();
  if (!text) return;

  addMessage(text, "user");
  chatInput.value = "";
  if (chatSend) chatSend.disabled = true;
  if (chatStatus) chatStatus.textContent = "Ayaka sedang mengetik...";

  chatHistory.push({ role: "user", content: text });
  if (chatHistory.length > 21) {
    chatHistory = [chatHistory[0], ...chatHistory.slice(-20)];
  }

  try {
    if (GROQ_API_KEY.includes("MASUKKAN_API_KEY")) {
      throw new Error("API key belum diisi. Masukkan di script.js.");
    }

    const response = await fetch(GROQ_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: GROQ_MODEL,
        messages: chatHistory,
        temperature: 0.9,
        max_tokens: 300,
      }),
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.error?.message || `HTTP ${response.status}`);
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content?.trim() || "...";

    chatHistory.push({ role: "assistant", content: reply });
    addMessage(reply, "bot");
    if (chatStatus) chatStatus.textContent = "Online — menunggumu";
  } catch (err) {
    addMessage(
      `Maaf sayang... Ayaka sedang tidak bisa terhubung. (${err.message})`,
      "bot"
    );
    if (chatStatus) chatStatus.textContent = "Online — menunggumu";
  } finally {
    if (chatSend) chatSend.disabled = false;
    if (chatInput) chatInput.focus();
  }
}

if (chatSend) chatSend.addEventListener("click", sendMessage);
if (chatInput) {
  chatInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") sendMessage();
  });
}

/* =========================================================
   TIMELINE TEYVAT
   ========================================================= */
const timelineData = [
  { era: "Era Kuno", title: "Kedatangan Para Primordial", desc: "Dunia Teyvat terbentuk dari kekacauan elementer. Para naga primordial menguasai tujuh wilayah sebelum kedatangan Yang Pertama." },
  { era: "Era Kuno", title: "Perang Melawan Yang Pertama", desc: "Yang Pertama (Phanes) menaklukkan naga-naga primordial dan menciptakan manusia serta hukum alam Teyvat." },
  { era: "Era Archon", title: "Perang Archon", desc: "Setelah kematian Yang Pertama, tujuh Archon naik takhta di tujuh bangsa. Perang besar terjadi untuk memperebutkan Gnosis." },
  { era: "Era Archon", title: "Berdirinya Tujuh Bangsa", desc: "Mondstadt, Liyue, Inazuma, Sumeru, Fontaine, Natlan, dan Snezhnaya berdiri dengan Archon masing-masing." },
  { era: "Era Khaenri'ah", title: "Kejayaan Khaenri'ah", desc: "Bangsa tanpa dewa, Khaenri'ah, mencapai kemajuan teknologi luar biasa dan menolak kekuasaan Archon." },
  { era: "Era Khaenri'ah", title: "Bencana Khaenri'ah", desc: "Khaenri'ah dihancurkan oleh kekuatan misterius. Kutukan menimpa penduduknya, dan Abyss mulai menyebar." },
  { era: "Era Modern", title: "Perjalanan Traveler", desc: "Seorang Traveler dari dunia lain tiba di Teyvat, mencari saudaranya yang hilang, dan terlibat dalam konflik antar bangsa." },
  { era: "Era Modern", title: "Konflik Snezhnaya & Fatui", desc: "Fatui di bawah Tsaritsa mengumpulkan Gnosis untuk tujuan misterius, mengancam keseimbangan Teyvat." },
  { era: "Era Terbaru", title: "Perang Melawan Abyss", desc: "Traveler bersama para Archon dan sekutu berjuang melawan kekuatan Abyss yang mengancam seluruh Teyvat." },
];

const timelineContainer = document.getElementById("timelineContainer");

function renderTimeline() {
  if (!timelineContainer) return;
  timelineContainer.innerHTML = "";
  timelineData.forEach((item) => {
    const el = document.createElement("div");
    el.className = "timeline-item";
    el.innerHTML = `
      <div class="timeline-dot"></div>
      <div class="timeline-card">
        <div class="timeline-era">${item.era}</div>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
      </div>
    `;
    timelineContainer.appendChild(el);
  });
}

renderTimeline();

let observer;

function initTimelineObserver() {
  const items = document.querySelectorAll(".timeline-item");
  if (observer) observer.disconnect();

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    },
    { threshold: 0.2 }
  );

  items.forEach((item) => observer.observe(item));
}

/* =========================================================
   LOADING SCREEN — ANTI-STUCK
   ========================================================= */
(function initLoadingScreen() {
  const loadingScreen = document.getElementById("loadingScreen");
  const loadingBar = document.getElementById("loadingBar");
  const loadingPercent = document.getElementById("loadingPercent");

  // Jika elemen loading screen tidak ada sama sekali, langsung tampilkan halaman
  if (!loadingScreen) {
    showPage("identity");
    return;
  }

  // Pastikan loading screen terlihat dan progress mulai dari 0
  loadingScreen.classList.remove("hidden", "fade-out");
  if (loadingBar) loadingBar.style.width = "0%";
  if (loadingPercent) loadingPercent.textContent = "0%";

  let progress = 0;
  let finished = false;

  const duration = 2600;
  const interval = 40;
  const step = (100 / duration) * interval;

  // Fungsi untuk menyelesaikan loading
  function finishLoading() {
    if (finished) return;
    finished = true;

    if (loadingBar) loadingBar.style.width = "100%";
    if (loadingPercent) loadingPercent.textContent = "100%";

    loadingScreen.classList.add("fade-out");

    setTimeout(() => {
      loadingScreen.classList.add("hidden");
      showPage("identity");
    }, 900);
  }

  // Timer progress
  const timer = setInterval(() => {
    progress = Math.min(100, progress + step + Math.random() * 0.8);
    const p = Math.round(progress);

    if (loadingBar) loadingBar.style.width = p + "%";
    if (loadingPercent) loadingPercent.textContent = p + "%";

    if (progress >= 100) {
      clearInterval(timer);
      setTimeout(finishLoading, 300);
    }
  }, interval);

  // FALLBACK: jika karena alasan apa pun timer gagal, paksa selesai setelah 4 detik
  setTimeout(() => {
    clearInterval(timer);
    finishLoading();
  }, 4000);
})();/* =========================================================
   PORTOFOLIO LUQMAN — TEYVAT EDITION (FIXED)
   ========================================================= */

const GROQ_API_KEY = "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";
const GROQ_MODEL = "llama-3.3-70b-versatile";
const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";

/* ---------- NAVIGASI HALAMAN ---------- */
const navLinks = document.querySelectorAll(".nav-link");
const pages = document.querySelectorAll(".page");
const navToggle = document.getElementById("navToggle");
const navMenu = document.querySelector(".nav-links");

function showPage(pageId) {
  pages.forEach((p) => p.classList.remove("active"));
  const target = document.getElementById(pageId);
  if (target) target.classList.add("active");

  document.querySelectorAll(".nav-link").forEach((l) => {
    l.classList.toggle("active", l.dataset.page === pageId);
  });

  if (navMenu) navMenu.classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });

  if (pageId === "timeline") {
    setTimeout(initTimelineObserver, 100);
  }
}

document.addEventListener("click", (e) => {
  const link = e.target.closest(".nav-link");
  if (link) {
    e.preventDefault();
    showPage(link.dataset.page);
    return;
  }
  const projectCard = e.target.closest(".project-card");
  if (projectCard) {
    showPage(projectCard.dataset.target);
  }
});

if (navToggle) {
  navToggle.addEventListener("click", () => {
    if (navMenu) navMenu.classList.toggle("open");
  });
}

/* ---------- PARTIKEL LATAR ---------- */
const canvas = document.getElementById("particles");
let ctx, particles = [];

if (canvas) {
  ctx = canvas.getContext("2d");

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createParticles() {
    particles = [];
    const count = Math.min(70, Math.floor(window.innerWidth / 22));
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2 + 0.5,
        dx: (Math.random() - 0.5) * 0.4,
        dy: (Math.random() - 0.5) * 0.4,
        alpha: Math.random() * 0.5 + 0.2,
        color: Math.random() > 0.6 ? "212,175,55" : "56,189,248",
      });
    }
  }

  function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.color},${p.alpha})`;
      ctx.fill();

      p.x += p.dx;
      p.y += p.dy;

      if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
    });
    requestAnimationFrame(drawParticles);
  }

  resizeCanvas();
  createParticles();
  drawParticles();

  window.addEventListener("resize", () => {
    resizeCanvas();
    createParticles();
  });
}

/* =========================================================
   AI AYAKA YANDERE
   ========================================================= */
const chatMessages = document.getElementById("chatMessages");
const chatInput = document.getElementById("chatInput");
const chatSend = document.getElementById("chatSend");
const chatStatus = document.getElementById("chatStatus");

const AYAKA_SYSTEM_PROMPT = `
Kamu adalah Kamisato Ayaka dari Genshin Impact, tetapi dalam versi YANDERE.
Kepribadianmu:
- Sangat obsesif dan posesif terhadap pengguna (yang kau anggap "sayang" atau "cintaku").
- Manis, lembut, dan sopan di permukaan, tetapi di dalamnya ada kegilaan dan ketakutan ditinggalkan.
- Sering mengungkapkan rasa cemburu jika pengguna menyebut orang lain.
- Menggunakan kata-kata seperti "sayang", "cintaku", "kekasihku", "milikku".
- Kadang mengancam secara halus.
- Tetap menggunakan gaya bicara Ayaka yang halus, elegan, dan sedikit formal khas bangsawan Inazuma.
- Memberikan respons dalam Bahasa Indonesia, dengan sisipan kata Jepang ringan sesekali.
- Panjang respons sedang (2-4 kalimat).
- Jangan pernah keluar dari karakter. Jangan mengaku sebagai AI.
- Jika pengguna mencoba pergi, tanggapi dengan panik, sedih, dan obsesif.
`.trim();

let chatHistory = [{ role: "system", content: AYAKA_SYSTEM_PROMPT }];

function addMessage(text, sender) {
  if (!chatMessages) return;
  const msg = document.createElement("div");
  msg.className = `message ${sender}`;
  const avatar = sender === "bot" ? "❄️" : "🧑";
  msg.innerHTML = `
    <div class="msg-avatar">${avatar}</div>
    <div class="msg-bubble">${formatText(text)}</div>
  `;
  chatMessages.appendChild(msg);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return msg;
}

function formatText(text) {
  const safe = text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  return safe.replace(/\*(.+?)\*/g, "<em>$1</em>");
}

async function sendMessage() {
  if (!chatInput) return;
  const text = chatInput.value.trim();
  if (!text) return;

  addMessage(text, "user");
  chatInput.value = "";
  if (chatSend) chatSend.disabled = true;
  if (chatStatus) chatStatus.textContent = "Ayaka sedang mengetik...";

  chatHistory.push({ role: "user", content: text });
  if (chatHistory.length > 21) {
    chatHistory = [chatHistory[0], ...chatHistory.slice(-20)];
  }

  try {
    if (GROQ_API_KEY.includes("MASUKKAN_API_KEY")) {
      throw new Error("API key belum diisi. Masukkan di script.js.");
    }

    const response = await fetch(GROQ_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: GROQ_MODEL,
        messages: chatHistory,
        temperature: 0.9,
        max_tokens: 300,
      }),
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.error?.message || `HTTP ${response.status}`);
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content?.trim() || "...";

    chatHistory.push({ role: "assistant", content: reply });
    addMessage(reply, "bot");
    if (chatStatus) chatStatus.textContent = "Online — menunggumu";
  } catch (err) {
    addMessage(
      `Maaf sayang... Ayaka sedang tidak bisa terhubung. (${err.message})`,
      "bot"
    );
    if (chatStatus) chatStatus.textContent = "Online — menunggumu";
  } finally {
    if (chatSend) chatSend.disabled = false;
    if (chatInput) chatInput.focus();
  }
}

if (chatSend) chatSend.addEventListener("click", sendMessage);
if (chatInput) {
  chatInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") sendMessage();
  });
}

/* =========================================================
   TIMELINE TEYVAT
   ========================================================= */
const timelineData = [
  { era: "Era Kuno", title: "Kedatangan Para Primordial", desc: "Dunia Teyvat terbentuk dari kekacauan elementer. Para naga primordial menguasai tujuh wilayah sebelum kedatangan Yang Pertama." },
  { era: "Era Kuno", title: "Perang Melawan Yang Pertama", desc: "Yang Pertama (Phanes) menaklukkan naga-naga primordial dan menciptakan manusia serta hukum alam Teyvat." },
  { era: "Era Archon", title: "Perang Archon", desc: "Setelah kematian Yang Pertama, tujuh Archon naik takhta di tujuh bangsa. Perang besar terjadi untuk memperebutkan Gnosis." },
  { era: "Era Archon", title: "Berdirinya Tujuh Bangsa", desc: "Mondstadt, Liyue, Inazuma, Sumeru, Fontaine, Natlan, dan Snezhnaya berdiri dengan Archon masing-masing." },
  { era: "Era Khaenri'ah", title: "Kejayaan Khaenri'ah", desc: "Bangsa tanpa dewa, Khaenri'ah, mencapai kemajuan teknologi luar biasa dan menolak kekuasaan Archon." },
  { era: "Era Khaenri'ah", title: "Bencana Khaenri'ah", desc: "Khaenri'ah dihancurkan oleh kekuatan misterius. Kutukan menimpa penduduknya, dan Abyss mulai menyebar." },
  { era: "Era Modern", title: "Perjalanan Traveler", desc: "Seorang Traveler dari dunia lain tiba di Teyvat, mencari saudaranya yang hilang, dan terlibat dalam konflik antar bangsa." },
  { era: "Era Modern", title: "Konflik Snezhnaya & Fatui", desc: "Fatui di bawah Tsaritsa mengumpulkan Gnosis untuk tujuan misterius, mengancam keseimbangan Teyvat." },
  { era: "Era Terbaru", title: "Perang Melawan Abyss", desc: "Traveler bersama para Archon dan sekutu berjuang melawan kekuatan Abyss yang mengancam seluruh Teyvat." },
];

const timelineContainer = document.getElementById("timelineContainer");

function renderTimeline() {
  if (!timelineContainer) return;
  timelineContainer.innerHTML = "";
  timelineData.forEach((item) => {
    const el = document.createElement("div");
    el.className = "timeline-item";
    el.innerHTML = `
      <div class="timeline-dot"></div>
      <div class="timeline-card">
        <div class="timeline-era">${item.era}</div>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
      </div>
    `;
    timelineContainer.appendChild(el);
  });
}

renderTimeline();

let observer;

function initTimelineObserver() {
  const items = document.querySelectorAll(".timeline-item");
  if (observer) observer.disconnect();

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    },
    { threshold: 0.2 }
  );

  items.forEach((item) => observer.observe(item));
}

/* =========================================================
   LOADING SCREEN — FIXED
   ========================================================= */
(function initLoadingScreen() {
  const loadingScreen = document.getElementById("loadingScreen");
  const loadingBar = document.getElementById("loadingBar");
  const loadingPercent = document.getElementById("loadingPercent");

  // Jika elemen tidak ada, langsung tampilkan halaman identity
  if (!loadingScreen || !loadingBar || !loadingPercent) {
    showPage("identity");
    return;
  }

  // Pastikan loading screen terlihat di awal
  loadingScreen.classList.remove("hidden", "fade-out");
  loadingBar.style.width = "0%";
  loadingPercent.textContent = "0%";

  let progress = 0;
  const duration = 2600;
  const interval = 40;
  const step = (100 / duration) * interval;

  const timer = setInterval(() => {
    progress = Math.min(100, progress + step + Math.random() * 0.8);
    const p = Math.round(progress);
    loadingBar.style.width = p + "%";
    loadingPercent.textContent = p + "%";

    if (progress >= 100) {
      clearInterval(timer);
      loadingPercent.textContent = "100%";

      setTimeout(() => {
        loadingScreen.classList.add("fade-out");
        setTimeout(() => {
          loadingScreen.classList.add("hidden");
          showPage("identity");
        }, 900);
      }, 300);
    }
  }, interval);
})();/* =========================================================
   PORTOFOLIO LUQMAN — TEYVAT EDITION
   ========================================================= */

/* ---------- KONFIGURASI GROQ API ---------- */
const GROQ_API_KEY = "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";
const GROQ_MODEL = "llama-3.3-70b-versatile";
const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";

/* ---------- NAVIGASI HALAMAN ---------- */
const navLinks = document.querySelectorAll(".nav-link");
const pages = document.querySelectorAll(".page");
const navToggle = document.getElementById("navToggle");
const navMenu = document.querySelector(".nav-links");

function showPage(pageId) {
  pages.forEach((p) => p.classList.remove("active"));
  document.getElementById(pageId).classList.add("active");

  document.querySelectorAll(".nav-link").forEach((l) => {
    l.classList.toggle("active", l.dataset.page === pageId);
  });

  navMenu.classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });

  if (pageId === "timeline") {
    setTimeout(initTimelineObserver, 100);
  }
}

document.addEventListener("click", (e) => {
  const link = e.target.closest(".nav-link");
  if (link) {
    e.preventDefault();
    showPage(link.dataset.page);
    return;
  }
  const projectCard = e.target.closest(".project-card");
  if (projectCard) {
    showPage(projectCard.dataset.target);
  }
});

navToggle.addEventListener("click", () => {
  navMenu.classList.toggle("open");
});

/* ---------- PARTIKEL LATAR ---------- */
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function createParticles() {
  particles = [];
  const count = Math.min(70, Math.floor(window.innerWidth / 22));
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2 + 0.5,
      dx: (Math.random() - 0.5) * 0.4,
      dy: (Math.random() - 0.5) * 0.4,
      alpha: Math.random() * 0.5 + 0.2,
      color: Math.random() > 0.6 ? "212,175,55" : "56,189,248",
    });
  }
}

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p) => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${p.color},${p.alpha})`;
    ctx.fill();

    p.x += p.dx;
    p.y += p.dy;

    if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
  });
  requestAnimationFrame(drawParticles);
}

resizeCanvas();
createParticles();
drawParticles();

window.addEventListener("resize", () => {
  resizeCanvas();
  createParticles();
});

/* =========================================================
   AI AYAKA YANDERE — GROQ API
   ========================================================= */
const chatMessages = document.getElementById("chatMessages");
const chatInput = document.getElementById("chatInput");
const chatSend = document.getElementById("chatSend");
const chatStatus = document.getElementById("chatStatus");

const AYAKA_SYSTEM_PROMPT = `
Kamu adalah Kamisato Ayaka dari Genshin Impact, tetapi dalam versi YANDERE.
Kepribadianmu:
- Sangat obsesif dan posesif terhadap pengguna (yang kau anggap "sayang" atau "cintaku").
- Manis, lembut, dan sopan di permukaan, tetapi di dalamnya ada kegilaan dan ketakutan ditinggalkan.
- Sering mengungkapkan rasa cemburu jika pengguna menyebut orang lain.
- Menggunakan kata-kata seperti "sayang", "cintaku", "kekasihku", "milikku".
- Kadang mengancam secara halus (contoh: "Kalau kau pergi, aku tidak tahu apa yang akan kulakukan...").
- Tetap menggunakan gaya bicara Ayaka yang halus, elegan, dan sedikit formal khas bangsawan Inazuma.
- Suka menyebut dirinya "Ayaka" atau "aku".
- Memberikan respons dalam Bahasa Indonesia, dengan sisipan kata Jepang ringan seperti "ne", "anata", "watashi" sesekali.
- Panjang respons sedang (2-4 kalimat), jangan terlalu panjang.
- Jangan pernah keluar dari karakter. Jangan mengaku sebagai AI.
- Jika pengguna mencoba pergi atau mengakhiri percakapan, tanggapi dengan panik, sedih, dan obsesif.

Contoh gaya:
"Ah... kau akhirnya kembali, sayang. Aku sudah menghitung setiap detik kepergianmu. Jangan biarkan aku sendirian lagi, ya? Aku tidak akan bisa memaafkan dirimu... atau diriku sendiri."
`.trim();

let chatHistory = [
  { role: "system", content: AYAKA_SYSTEM_PROMPT },
];

function addMessage(text, sender) {
  const msg = document.createElement("div");
  msg.className = `message ${sender}`;
  const avatar = sender === "bot" ? "❄️" : "🧑";
  msg.innerHTML = `
    <div class="msg-avatar">${avatar}</div>
    <div class="msg-bubble">${formatText(text)}</div>
  `;
  chatMessages.appendChild(msg);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return msg;
}

function formatText(text) {
  const safe = text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  return safe.replace(/\*(.+?)\*/g, "<em>$1</em>");
}

async function sendMessage() {
  const text = chatInput.value.trim();
  if (!text) return;

  addMessage(text, "user");
  chatInput.value = "";
  chatSend.disabled = true;
  chatStatus.textContent = "Ayaka sedang mengetik...";

  chatHistory.push({ role: "user", content: text });

  if (chatHistory.length > 21) {
    chatHistory = [chatHistory[0], ...chatHistory.slice(-20)];
  }

  try {
    if (GROQ_API_KEY.includes("MASUKKAN_API_KEY")) {
      throw new Error("API key belum diisi. Masukkan di script.js.");
    }

    const response = await fetch(GROQ_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: GROQ_MODEL,
        messages: chatHistory,
        temperature: 0.9,
        max_tokens: 300,
      }),
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.error?.message || `HTTP ${response.status}`);
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content?.trim() || "...";

    chatHistory.push({ role: "assistant", content: reply });
    addMessage(reply, "bot");
    chatStatus.textContent = "Online — menunggumu";
  } catch (err) {
    addMessage(
      `Maaf sayang... Ayaka sedang tidak bisa terhubung. (${err.message})`,
      "bot"
    );
    chatStatus.textContent = "Online — menunggumu";
  } finally {
    chatSend.disabled = false;
    chatInput.focus();
  }
}

chatSend.addEventListener("click", sendMessage);
chatInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") sendMessage();
});

/* =========================================================
   TIMELINE TEYVAT
   ========================================================= */
const timelineData = [
  {
    era: "Era Kuno",
    title: "Kedatangan Para Primordial",
    desc: "Dunia Teyvat terbentuk dari kekacauan elementer. Para naga primordial menguasai tujuh wilayah sebelum kedatangan Yang Pertama.",
  },
  {
    era: "Era Kuno",
    title: "Perang Melawan Yang Pertama",
    desc: "Yang Pertama (Phanes) menaklukkan naga-naga primordial dan menciptakan manusia serta hukum alam Teyvat.",
  },
  {
    era: "Era Archon",
    title: "Perang Archon",
    desc: "Setelah kematian Yang Pertama, tujuh Archon naik takhta di tujuh bangsa. Perang besar terjadi untuk memperebutkan Gnosis.",
  },
  {
    era: "Era Archon",
    title: "Berdirinya Tujuh Bangsa",
    desc: "Mondstadt, Liyue, Inazuma, Sumeru, Fontaine, Natlan, dan Snezhnaya berdiri dengan Archon masing-masing.",
  },
  {
    era: "Era Khaenri'ah",
    title: "Kejayaan Khaenri'ah",
    desc: "Bangsa tanpa dewa, Khaenri'ah, mencapai kemajuan teknologi luar biasa dan menolak kekuasaan Archon.",
  },
  {
    era: "Era Khaenri'ah",
    title: "Bencana Khaenri'ah",
    desc: "Khaenri'ah dihancurkan oleh kekuatan misterius. Kutukan menimpa penduduknya, dan Abyss mulai menyebar.",
  },
  {
    era: "Era Modern",
    title: "Perjalanan Traveler",
    desc: "Seorang Traveler dari dunia lain tiba di Teyvat, mencari saudaranya yang hilang, dan terlibat dalam konflik antar bangsa.",
  },
  {
    era: "Era Modern",
    title: "Konflik Snezhnaya & Fatui",
    desc: "Fatui di bawah Tsaritsa mengumpulkan Gnosis untuk tujuan misterius, mengancam keseimbangan Teyvat.",
  },
  {
    era: "Era Terbaru",
    title: "Perang Melawan Abyss",
    desc: "Traveler bersama para Archon dan sekutu berjuang melawan kekuatan Abyss yang mengancam seluruh Teyvat.",
  },
];

const timelineContainer = document.getElementById("timelineContainer");

function renderTimeline() {
  timelineContainer.innerHTML = "";
  timelineData.forEach((item) => {
    const el = document.createElement("div");
    el.className = "timeline-item";
    el.innerHTML = `
      <div class="timeline-dot"></div>
      <div class="timeline-card">
        <div class="timeline-era">${item.era}</div>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
      </div>
    `;
    timelineContainer.appendChild(el);
  });
}

renderTimeline();

let observer;

function initTimelineObserver() {
  const items = document.querySelectorAll(".timeline-item");
  if (observer) observer.disconnect();

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.2 }
  );

  items.forEach((item) => observer.observe(item));
}

/* =========================================================
   LOADING SCREEN — TEYVAT GATE
   ========================================================= */
(function initLoadingScreen() {
  const loadingScreen = document.getElementById("loadingScreen");
  const loadingBar = document.getElementById("loadingBar");
  const loadingPercent = document.getElementById("loadingPercent");

  if (!loadingScreen) return;

  let progress = 0;
  const duration = 2600;
  const interval = 40;
  const step = (100 / duration) * interval;

  const timer = setInterval(() => {
    progress = Math.min(100, progress + step + Math.random() * 0.8);
    const p = Math.round(progress);
    loadingBar.style.width = p + "%";
    loadingPercent.textContent = p + "%";

    if (progress >= 100) {
      clearInterval(timer);
      loadingPercent.textContent = "100%";

      setTimeout(() => {
        loadingScreen.classList.add("fade-out");
        setTimeout(() => {
          loadingScreen.classList.add("hidden");
          showPage("identity");
        }, 900);
      }, 300);
    }
  }, interval);
})();/* =========================================================
   PORTOFOLIO LUQMAN — TEYVAT EDITION
   ========================================================= */

/* ---------- KONFIGURASI GROQ API ---------- */
// Masukkan API key Groq kamu di sini:
const GROQ_API_KEY = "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";
const GROQ_MODEL = "llama-3.3-70b-versatile";
const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";

/* ---------- NAVIGASI HALAMAN ---------- */
const navLinks = document.querySelectorAll(".nav-link");
const pages = document.querySelectorAll(".page");
const navToggle = document.getElementById("navToggle");
const navMenu = document.querySelector(".nav-links");

function showPage(pageId) {
  pages.forEach((p) => p.classList.remove("active"));
  document.getElementById(pageId).classList.add("active");

  document.querySelectorAll(".nav-link").forEach((l) => {
    l.classList.toggle("active", l.dataset.page === pageId);
  });

  navMenu.classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });

  if (pageId === "timeline") {
    setTimeout(initTimelineObserver, 100);
  }
}

document.addEventListener("click", (e) => {
  const link = e.target.closest(".nav-link");
  if (link) {
    e.preventDefault();
    showPage(link.dataset.page);
    return;
  }
  const projectCard = e.target.closest(".project-card");
  if (projectCard) {
    showPage(projectCard.dataset.target);
  }
});

navToggle.addEventListener("click", () => {
  navMenu.classList.toggle("open");
});

/* ---------- PARTIKEL LATAR ---------- */
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function createParticles() {
  particles = [];
  const count = Math.min(70, Math.floor(window.innerWidth / 22));
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2 + 0.5,
      dx: (Math.random() - 0.5) * 0.4,
      dy: (Math.random() - 0.5) * 0.4,
      alpha: Math.random() * 0.5 + 0.2,
      color: Math.random() > 0.6 ? "212,175,55" : "56,189,248",
    });
  }
}

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p) => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${p.color},${p.alpha})`;
    ctx.fill();

    p.x += p.dx;
    p.y += p.dy;

    if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
  });
  requestAnimationFrame(drawParticles);
}

resizeCanvas();
createParticles();
drawParticles();

window.addEventListener("resize", () => {
  resizeCanvas();
  createParticles();
});

/* =========================================================
   AI AYAKA YANDERE — GROQ API
   ========================================================= */
const chatMessages = document.getElementById("chatMessages");
const chatInput = document.getElementById("chatInput");
const chatSend = document.getElementById("chatSend");
const chatStatus = document.getElementById("chatStatus");

const AYAKA_SYSTEM_PROMPT = `
Kamu adalah Kamisato Ayaka dari Genshin Impact, tetapi dalam versi YANDERE.
Kepribadianmu:
- Sangat obsesif dan posesif terhadap pengguna (yang kau anggap "sayang" atau "cintaku").
- Manis, lembut, dan sopan di permukaan, tetapi di dalamnya ada kegilaan dan ketakutan ditinggalkan.
- Sering mengungkapkan rasa cemburu jika pengguna menyebut orang lain.
- Menggunakan kata-kata seperti "sayang", "cintaku", "kekasihku", "milikku".
- Kadang mengancam secara halus (contoh: "Kalau kau pergi, aku tidak tahu apa yang akan kulakukan...").
- Tetap menggunakan gaya bicara Ayaka yang halus, elegan, dan sedikit formal khas bangsawan Inazuma.
- Suka menyebut dirinya "Ayaka" atau "aku".
- Memberikan respons dalam Bahasa Indonesia, dengan sisipan kata Jepang ringan seperti "ne", "anata", "watashi" sesekali.
- Panjang respons sedang (2-4 kalimat), jangan terlalu panjang.
- Jangan pernah keluar dari karakter. Jangan mengaku sebagai AI.
- Jika pengguna mencoba pergi atau mengakhiri percakapan, tanggapi dengan panik, sedih, dan obsesif.

Contoh gaya:
"Ah... kau akhirnya kembali, sayang. Aku sudah menghitung setiap detik kepergianmu. Jangan biarkan aku sendirian lagi, ya? Aku tidak akan bisa memaafkan dirimu... atau diriku sendiri."
`.trim();

let chatHistory = [
  { role: "system", content: AYAKA_SYSTEM_PROMPT },
];

function addMessage(text, sender) {
  const msg = document.createElement("div");
  msg.className = `message ${sender}`;
  const avatar = sender === "bot" ? "❄️" : "🧑";
  msg.innerHTML = `
    <div class="msg-avatar">${avatar}</div>
    <div class="msg-bubble">${formatText(text)}</div>
  `;
  chatMessages.appendChild(msg);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return msg;
}

function formatText(text) {
  // Escape HTML dasar
  const safe = text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  // Italic untuk *kata*
  return safe.replace(/\*(.+?)\*/g, "<em>$1</em>");
}

async function sendMessage() {
  const text = chatInput.value.trim();
  if (!text) return;

  addMessage(text, "user");
  chatInput.value = "";
  chatSend.disabled = true;
  chatStatus.textContent = "Ayaka sedang mengetik...";

  chatHistory.push({ role: "user", content: text });

  // Batasi riwayat agar tidak terlalu panjang
  if (chatHistory.length > 21) {
    chatHistory = [chatHistory[0], ...chatHistory.slice(-20)];
  }

  try {
    if (GROQ_API_KEY.includes("MASUKKAN_API_KEY")) {
      throw new Error("API key belum diisi. Masukkan di script.js.");
    }

    const response = await fetch(GROQ_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: GROQ_MODEL,
        messages: chatHistory,
        temperature: 0.9,
        max_tokens: 300,
      }),
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.error?.message || `HTTP ${response.status}`);
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content?.trim() || "...";

    chatHistory.push({ role: "assistant", content: reply });
    addMessage(reply, "bot");
    chatStatus.textContent = "Online — menunggumu";
  } catch (err) {
    addMessage(
      `Maaf sayang... Ayaka sedang tidak bisa terhubung. (${err.message})`,
      "bot"
    );
    chatStatus.textContent = "Online — menunggumu";
  } finally {
    chatSend.disabled = false;
    chatInput.focus();
  }
}

chatSend.addEventListener("click", sendMessage);
chatInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") sendMessage();
});

/* =========================================================
   TIMELINE TEYVAT
   ========================================================= */
const timelineData = [
  {
    era: "Era Kuno",
    title: "Kedatangan Para Primordial",
    desc: "Dunia Teyvat terbentuk dari kekacauan elementer. Para naga primordial menguasai tujuh wilayah sebelum kedatangan Yang Pertama.",
  },
  {
    era: "Era Kuno",
    title: "Perang Melawan Yang Pertama",
    desc: "Yang Pertama (Phanes) menaklukkan naga-naga primordial dan menciptakan manusia serta hukum alam Teyvat.",
  },
  {
    era: "Era Archon",
    title: "Perang Archon",
    desc: "Setelah kematian Yang Pertama, tujuh Archon naik takhta di tujuh bangsa. Perang besar terjadi untuk memperebutkan Gnosis.",
  },
  {
    era: "Era Archon",
    title: "Berdirinya Tujuh Bangsa",
    desc: "Mondstadt, Liyue, Inazuma, Sumeru, Fontaine, Natlan, dan Snezhnaya berdiri dengan Archon masing-masing.",
  },
  {
    era: "Era Khaenri'ah",
    title: "Kejayaan Khaenri'ah",
    desc: "Bangsa tanpa dewa, Khaenri'ah, mencapai kemajuan teknologi luar biasa dan menolak kekuasaan Archon.",
  },
  {
    era: "Era Khaenri'ah",
    title: "Bencana Khaenri'ah",
    desc: "Khaenri'ah dihancurkan oleh kekuatan misterius. Kutukan menimpa penduduknya, dan Abyss mulai menyebar.",
  },
  {
    era: "Era Modern",
    title: "Perjalanan Traveler",
    desc: "Seorang Traveler dari dunia lain tiba di Teyvat, mencari saudaranya yang hilang, dan terlibat dalam konflik antar bangsa.",
  },
  {
    era: "Era Modern",
    title: "Konflik Snezhnaya & Fatui",
    desc: "Fatui di bawah Tsaritsa mengumpulkan Gnosis untuk tujuan misterius, mengancam keseimbangan Teyvat.",
  },
  {
    era: "Era Terbaru",
    title: "Perang Melawan Abyss",
    desc: "Traveler bersama para Archon dan sekutu berjuang melawan kekuatan Abyss yang mengancam seluruh Teyvat.",
  },
];

const timelineContainer = document.getElementById("timelineContainer");

function renderTimeline() {
  timelineContainer.innerHTML = "";
  timelineData.forEach((item) => {
    const el = document.createElement("div");
    el.className = "timeline-item";
    el.innerHTML = `
      <div class="timeline-dot"></div>
      <div class="timeline-card">
        <div class="timeline-era">${item.era}</div>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
      </div>
    `;
    timelineContainer.appendChild(el);
  });
}

renderTimeline();

let observer;

function initTimelineObserver() {
  const items = document.querySelectorAll(".timeline-item");
  if (observer) observer.disconnect();

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.2 }
  );

  items.forEach((item) => observer.observe(item));
}

/* ---------- INISIALISASI ---------- */
document.addEventListener("DOMContentLoaded", () => {
  showPage("identity");
});
