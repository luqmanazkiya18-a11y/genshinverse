/* ============================================================================
   LUQMAN TEYVAT ARCHIVE — CLEAN & BUG-FREE SCRIPT
   ============================================================================ */

const PERSONA_PROFILES = {
    ayaka: {
        name: "Kamisato Ayaka",
        visionBadge: "❄️ CRYO • YASHIRO COMMISSION",
        avatar: "https://enka.network/ui/UI_AvatarIcon_Ayaka.png",
        sides: {
            a: {
                label: "🌸 Anggun",
                pill: "Anggun",
                subtitle: '"Shirasagi Himegimi"',
                welcome: "Halo! Ini Kamisato Ayaka dalam mode anggun dan sopan. Ada yang ingin dibahas seputar Inazuma atau rencana hari ini?",
                systemPrompt: "Gunakan gaya bahasa sopan, tenang, dan terstruktur dalam Bahasa Indonesia. Jawab sebagai asisten kreatif yang membantu pengguna."
            },
            b: {
                label: "❄️ Serius",
                pill: "Serius",
                subtitle: '"Komisioner Yashiro"',
                welcome: "Mode serius aktif. Ayo kita bahas ide, strategi, atau pertanyaanmu dengan fokus dan rapi.",
                systemPrompt: "Gunakan gaya bahasa tegas, analitis, dan ringkas dalam Bahasa Indonesia."
            },
            c: {
                label: "🎭 Twist",
                pill: "Twist: Gengsi",
                subtitle: '"Blushing Heron"',
                welcome: "H-hmph! Bukan berarti aku sengaja menunggu di sini, ya... tapi kalau ada yang mau ditanyakan, silakan saja!",
                systemPrompt: "Gunakan gaya bahasa fiksi bernuansa sedikit gengsi/tsundere namun tetap ramah, ringan, dan membantu dalam Bahasa Indonesia."
            }
        }
    },
    citlali: {
        name: "Citlali",
        visionBadge: "🔮 CRYO • NIGHT-WIND",
        avatar: "https://enka.network/ui/UI_AvatarIcon_Citlali.png",
        sides: {
            a: {
                label: "🔮 Gengsi",
                pill: "Gengsi",
                subtitle: '"Obsidian Tzitzimitl"',
                welcome: "Hmph! Aku kebetulan sedang membaca gulungan. Cepat tulis apa yang mau kamu tanya!",
                systemPrompt: "Gunakan gaya bahasa fiksi bernuansa tsundere ringan dan cerdas dalam Bahasa Indonesia."
            },
            b: {
                label: "💜 Ramah",
                pill: "Ramah",
                subtitle: '"Night-Wind Scholar"',
                welcome: "Halo! Mode ramah aktif. Yuk ngobrol santai atau diskusi soal topik favoritmu.",
                systemPrompt: "Gunakan gaya bahasa ramah, jelas, dan bersahabat dalam Bahasa Indonesia."
            },
            c: {
                label: "🔮 Twist",
                pill: "Twist: Tegas",
                subtitle: '"Mentor Bintang"',
                welcome: "Kali ini tanpa bercanda dulu. Ceritakan apa yang sedang kamu pelajari atau kerjakan, kita bedah sama-sama.",
                systemPrompt: "Gunakan gaya bahasa mentor yang tegas, logis, dan terstruktur dalam Bahasa Indonesia."
            }
        }
    },
    furina: {
        name: "Furina",
        visionBadge: "💧 HYDRO • FONTAINE",
        avatar: "https://enka.network/ui/UI_AvatarIcon_Furina.png",
        sides: {
            a: {
                label: "🎭 Dramatis",
                pill: "Dramatis",
                subtitle: '"Bintang Opera Epiclese"',
                welcome: "Selamat datang di panggung utama! Pertanyaan megah apa yang akan kita bahas hari ini?",
                systemPrompt: "Gunakan gaya bahasa teatrikal, ceria, dan ekspresif dalam Bahasa Indonesia."
            },
            b: {
                label: "💧 Santai",
                pill: "Santai",
                subtitle: '"Di Balik Tirai"',
                welcome: "Tirai sudah ditutup, jadi kita bisa ngobrol lebih santai sekarang. Ada ide seru apa hari ini?",
                systemPrompt: "Gunakan gaya bahasa santai, jujur, dan bersahabat dalam Bahasa Indonesia."
            },
            c: {
                label: "👑 Twist",
                pill: "Twist: Perfeksionis",
                subtitle: '"Sutradara Panggung"',
                welcome: "Oke, kali ini kita pakai mode sutradara perfeksionis! Semua ide harus rapi dan maksimal.",
                systemPrompt: "Gunakan gaya bahasa perfeksionis, kreatif, dan antusias dalam Bahasa Indonesia."
            }
        }
    },
    keqing: {
        name: "Keqing",
        visionBadge: "⚡ ELECTRO • LIYUE QIXING",
        avatar: "https://enka.network/ui/UI_AvatarIcon_Keqing.png",
        sides: {
            a: {
                label: "⚡ Tegas",
                pill: "Tegas",
                subtitle: '"Driving Thunder"',
                welcome: "Waktu itu berharga! Ayo langsung ke inti—apa yang bisa kita selesaikan bersama hari ini?",
                systemPrompt: "Gunakan gaya bahasa efisien, tegas, dan produktif dalam Bahasa Indonesia."
            },
            b: {
                label: "💜 Ceria",
                pill: "Ceria",
                subtitle: '"Waktu Istirahat"',
                welcome: "Sekali-kali istirahat dulu dari tugas Liyue. Yuk ngobrol santai sebentar!",
                systemPrompt: "Gunakan gaya bahasa ceria, santai, dan suportif dalam Bahasa Indonesia."
            },
            c: {
                label: "⚡ Twist",
                pill: "Twist: Gengsi",
                subtitle: '"Efisiensi Tsundere"',
                welcome: "A-aku cuma mengecek efisiensi ruangan, bukan menunggu obrolanmu! ...Tapi ya sudah, mau bahas apa?",
                systemPrompt: "Gunakan gaya bahasa fiksi bernuansa pekerja keras yang agak gengsi namun tetap membantu dalam Bahasa Indonesia."
            }
        }
    }
};

const TRIVIA_LIST = [
    { tag: "ARSIP #01", title: "Pencipta Ruang Digital", body: "Luqman merancang antarmuka bertema Teyvat dengan loading screen tujuh elemen dan simulator Wish." },
    { tag: "ARSIP #02", title: "Triple Mode AI", body: "Keempat karakter (Ayaka, Citlali, Furina, Keqing) punya 3 mode gaya bicara yang bisa diganti kapan saja." },
    { tag: "ARSIP #03", title: "API Lokal", body: "Groq API Key disimpan lokal di browser pengguna sehingga aman dan mudah diganti." }
];

const WISH_POOL_5 = [
    { name: "Kamisato Ayaka", element: "❄️ Cryo", title: "Frostflake Heron", avatar: "https://enka.network/ui/UI_AvatarIcon_Ayaka.png" },
    { name: "Citlali", element: "🔮 Cryo", title: "Obsidian Tzitzimitl", avatar: "https://enka.network/ui/UI_AvatarIcon_Citlali.png" },
    { name: "Furina", element: "💧 Hydro", title: "Solo of Solitude", avatar: "https://enka.network/ui/UI_AvatarIcon_Furina.png" },
    { name: "Keqing", element: "⚡ Electro", title: "Driving Thunder", avatar: "https://enka.network/ui/UI_AvatarIcon_Keqing.png" }
];

const WISH_POOL_4 = [
    { name: "Thoma", element: "🔥 Pyro", title: "Protector From Afar", avatar: "https://enka.network/ui/UI_AvatarIcon_Tohma.png" },
    { name: "Xingqiu", element: "💧 Hydro", title: "Juvenile Galant", avatar: "https://enka.network/ui/UI_AvatarIcon_Xingqiu.png" },
    { name: "Bennett", element: "🔥 Pyro", title: "Trial by Fire", avatar: "https://enka.network/ui/UI_AvatarIcon_Bennett.png" },
    { name: "Sucrose", element: "🌪️ Anemo", title: "Harmless Sweetie", avatar: "https://enka.network/ui/UI_AvatarIcon_Sucrose.png" }
];

document.addEventListener("DOMContentLoaded", () => {
    /* 1. LOADING SCREEN (DIJAMIN JALAN) */
    const loader = document.getElementById("genshin-loader");
    const fillBar = document.getElementById("elements-fill");
    const elSlots = document.querySelectorAll(".gi-el-slot");
    const enterBtn = document.getElementById("enter-gate-btn");
    const tipTitle = document.getElementById("tip-title");
    const loadText = document.getElementById("loading-text");

    let progress = 0;
    const loadTimer = setInterval(() => {
        progress = Math.min(100, progress + 4);
        if (fillBar) fillBar.style.width = `${progress}%`;

        const litCount = Math.ceil((progress / 100) * elSlots.length);
        elSlots.forEach((slot, i) => slot.classList.toggle("lit", i < litCount));

        if (progress === 40 && tipTitle && loadText) {
            tipTitle.textContent = "Memuat AI Companion";
            loadText.textContent = "Menyiapkan 4 karakter × 3 mode gaya bicara...";
        } else if (progress === 80 && tipTitle && loadText) {
            tipTitle.textContent = "Gerbang Teyvat Siap";
            loadText.textContent = "Klik tombol di bawah untuk masuk.";
        }

        if (progress >= 100) {
            clearInterval(loadTimer);
            if (enterBtn) enterBtn.classList.remove("hidden");
        }
    }, 55);

    if (enterBtn && loader) {
        enterBtn.addEventListener("click", () => {
            loader.classList.add("fade-out");
            setTimeout(() => { loader.style.display = "none"; }, 750);
        });
    }

    /* 2. NAVIGASI HALAMAN & SUB-TAB */
    document.querySelectorAll(".page-switch-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const targetId = btn.dataset.target;
            document.querySelectorAll(".main-page").forEach(p => p.classList.remove("active-page"));
            const targetPage = document.getElementById(targetId);
            if (targetPage) targetPage.classList.add("active-page");

            document.querySelectorAll(".hud-nav .page-switch-btn").forEach(nav => {
                nav.classList.toggle("active", nav.dataset.target === targetId);
            });
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    });

    document.querySelectorAll(".sub-tab-btn[data-subtab]").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".sub-tab-btn[data-subtab]").forEach(b => b.classList.remove("active"));
            document.querySelectorAll(".sub-section").forEach(s => s.classList.remove("active"));
            btn.classList.add("active");
            const sub = document.getElementById(btn.dataset.subtab);
            if (sub) sub.classList.add("active");
        });
    });

    /* 3. TEMA WARNA ELEMEN */
    document.querySelectorAll(".v-orb").forEach(orb => {
        orb.addEventListener("click", () => {
            document.querySelectorAll(".v-orb").forEach(o => o.classList.remove("active"));
            orb.classList.add("active");
            document.body.setAttribute("data-vision", orb.dataset.setVision);
        });
    });

    /* 4. TRIVIA */
    let triviaIdx = 0;
    function renderTrivia(i) {
        const t = TRIVIA_LIST[i];
        document.getElementById("trivia-category").textContent = t.tag;
        document.getElementById("trivia-heading").textContent = t.title;
        document.getElementById("trivia-body").textContent = t.body;
    }
    renderTrivia(0);
    document.getElementById("next-trivia-btn").addEventListener("click", () => {
        triviaIdx = (triviaIdx + 1) % TRIVIA_LIST.length;
        renderTrivia(triviaIdx);
    });

    /* 5. AI COMPANION (4 KARAKTER × 3 MODE) */
    let currentPersona = "ayaka";
    let currentSide = "a";
    const apiKeyInput = document.getElementById("groq-api-key");
    const modelSelect = document.getElementById("groq-model");
    const apiFeedback = document.getElementById("api-feedback");
    const chatMessages = document.getElementById("chat-messages");
    const chatForm = document.getElementById("chat-form");
    const userInput = document.getElementById("user-input");
    const typingStatus = document.getElementById("typing-status");

    apiKeyInput.value = localStorage.getItem("luqman_groq_key") || "";

    document.getElementById("toggle-key-btn").addEventListener("click", () => {
        apiKeyInput.type = apiKeyInput.type === "password" ? "text" : "password";
    });

    document.getElementById("save-key-btn").addEventListener("click", () => {
        localStorage.setItem("luqman_groq_key", apiKeyInput.value.trim());
        apiFeedback.textContent = "✓ API Key tersimpan di browser.";
        apiFeedback.style.color = "#4ade80";
    });

    function addBubble(role, sender, text, avatar) {
        const wrap = document.createElement("div");
        wrap.className = `msg-wrapper ${role}`;
        if (role === "ai") {
            const img = document.createElement("img");
            img.className = "chat-avatar";
            img.src = avatar;
            wrap.appendChild(img);
        }
        const body = document.createElement("div");
        body.innerHTML = `<div class="msg-sender">${sender}</div><div class="msg-bubble">${text.replace(/\n/g, "<br>")}</div>`;
        wrap.appendChild(body);
        chatMessages.appendChild(wrap);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function renderPersona(pKey, sKey) {
        currentPersona = pKey;
        currentSide = sKey;
        const p = PERSONA_PROFILES[pKey];
        const s = p.sides[sKey];

        document.querySelectorAll(".persona-btn").forEach(b => b.classList.toggle("active", b.dataset.persona === pKey));
        ["a", "b", "c"].forEach(k => {
            const btn = document.getElementById(`side-btn-${k}`);
            btn.textContent = p.sides[k].label;
            btn.classList.toggle("active", k === sKey);
        });

        document.getElementById("char-vision-badge").textContent = p.visionBadge;
        document.getElementById("active-char-avatar").src = p.avatar;
        document.getElementById("chat-header-avatar").src = p.avatar;
        document.getElementById("char-name").textContent = p.name;
        document.getElementById("chat-header-name").textContent = p.name;
        document.getElementById("char-subtitle").textContent = s.subtitle;
        document.getElementById("active-side-pill").textContent = s.pill;

        const ring = document.getElementById("char-avatar-ring");
        ring.classList.toggle("side-c-glow", sKey === "c");

        chatMessages.innerHTML = "";
        addBubble("ai", `${p.name} (${s.pill})`, s.welcome, p.avatar);
    }

    document.querySelectorAll(".persona-btn").forEach(btn => {
        btn.addEventListener("click", () => renderPersona(btn.dataset.persona, "a"));
    });

    ["a", "b", "c"].forEach(k => {
        document.getElementById(`side-btn-${k}`).addEventListener("click", () => renderPersona(currentPersona, k));
    });

    document.getElementById("clear-chat").addEventListener("click", () => renderPersona(currentPersona, currentSide));

    chatForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const text = userInput.value.trim();
        if (!text) return;

        const p = PERSONA_PROFILES[currentPersona];
        const s = p.sides[currentSide];
        const key = apiKeyInput.value.trim() || localStorage.getItem("luqman_groq_key") || "";

        addBubble("user", "Traveler", text);
        userInput.value = "";

        if (!key) {
            addBubble("ai", "Sistem", "Silakan masukkan dan simpan Groq API Key di panel kiri terlebih dahulu.", p.avatar);
            return;
        }

        typingStatus.textContent = `${p.name} sedang mengetik...`;
        try {
            const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${key}`
                },
                body: JSON.stringify({
                    model: modelSelect.value,
                    messages: [
                        { role: "system", content: s.systemPrompt },
                        { role: "user", content: text }
                    ],
                    temperature: 0.8,
                    max_tokens: 800
                })
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error?.message || "Gagal terhubung ke Groq API.");
            addBubble("ai", `${p.name} (${s.pill})`, data.choices[0].message.content, p.avatar);
        } catch (err) {
            addBubble("ai", "Sistem", `Error: ${err.message}`, p.avatar);
        } finally {
            typingStatus.textContent = "Siap mengobrol...";
        }
    });

    renderPersona("ayaka", "a");

    /* 6. PRIMOGEMS & WISH SIMULATOR */
    let primos = 16000;
    let pity = 0;
    const hudPrimo = document.getElementById("hud-primo-count");
    const wishPrimo = document.getElementById("primo-count");
    const pityEl = document.getElementById("pity-count");
    const wishResults = document.getElementById("wish-results");

    function updatePrimos(delta) {
        primos += delta;
        hudPrimo.textContent = primos;
        wishPrimo.textContent = primos;
    }

    document.getElementById("hud-add-primo").addEventListener("click", () => updatePrimos(1600));
    document.getElementById("add-primo-btn").addEventListener("click", () => updatePrimos(1600));

    function runWish(count) {
        const cost = count * 160;
        if (primos < cost) return alert("Primogems tidak cukup!");
        updatePrimos(-cost);

        const overlay = document.getElementById("wish-animation-overlay");
        const meteorStage = document.getElementById("wish-meteor-stage");
        const revealStage = document.getElementById("wish-reveal-stage");
        const meteor = document.getElementById("meteor-streak");

        const batch = [];
        for (let i = 0; i < count; i++) {
            pity++;
            const isFive = pity >= 90 || Math.random() < (pity >= 74 ? 0.3 : 0.06);
            if (isFive) {
                pity = 0;
                batch.push({ ...WISH_POOL_5[Math.floor(Math.random() * WISH_POOL_5.length)], star: 5 });
            } else {
                batch.push({ ...WISH_POOL_4[Math.floor(Math.random() * WISH_POOL_4.length)], star: 4 });
            }
        }
        pityEl.textContent = pity;

        const hasFive = batch.some(c => c.star === 5);
        meteor.className = `meteor-streak ${hasFive ? "star-5" : "star-4"}`;
        overlay.classList.remove("hidden");
        meteorStage.classList.remove("hidden");
        revealStage.classList.add("hidden");

        let idx = 0;
        function showChar() {
            if (idx >= batch.length) {
                overlay.classList.add("hidden");
                wishResults.innerHTML = batch.map(c => `
                    <div class="wish-item star-${c.star}">
                        <img src="${c.avatar}" alt="${c.name}">
                        <div>${"★".repeat(c.star)}</div>
                        <h4>${c.name}</h4>
                        <small>${c.element}</small>
                    </div>
                `).join("");
                return;
            }
            const c = batch[idx];
            document.getElementById("reveal-splash-img").src = c.avatar;
            document.getElementById("reveal-element").textContent = c.element;
            document.getElementById("reveal-char-name").textContent = c.name;
            document.getElementById("reveal-stars").textContent = "★".repeat(c.star);
            document.getElementById("reveal-title").textContent = `"${c.title}"`;
            document.getElementById("reveal-counter").textContent = `${idx + 1}/${batch.length}`;
        }

        const goReveal = () => {
            meteorStage.classList.add("hidden");
            revealStage.classList.remove("hidden");
            showChar();
        };
        const t = setTimeout(goReveal, 1100);

        document.getElementById("skip-wish-btn").onclick = () => { clearTimeout(t); goReveal(); };
        document.getElementById("skip-reveal-btn").onclick = () => { idx = batch.length; showChar(); };
        document.getElementById("reveal-click-area").onclick = () => { idx++; showChar(); };
    }

    document.getElementById("wish-1-btn").addEventListener("click", () => runWish(1));
    document.getElementById("wish-10-btn").addEventListener("click", () => runWish(10));

    /* 7. PARTIKEL */
    const canvas = document.getElementById("particle-canvas");
    const ctx = canvas.getContext("2d");
    const dots = [];
    function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
    window.addEventListener("resize", resize);
    resize();
    for (let i = 0; i < 36; i++) {
        dots.push({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, r: Math.random() * 2.5 + 1, dy: Math.random() * 0.8 + 0.3 });
    }
    (function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "rgba(180,235,255,0.45)";
        dots.forEach(d => {
            ctx.beginPath();
            ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
            ctx.fill();
            d.y += d.dy;
            if (d.y > canvas.height) { d.y = -5; d.x = Math.random() * canvas.width; }
        });
        requestAnimationFrame(draw);
    })();
});<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Luqman — Teyvat Archive & AI Companion</title>
    <link rel="stylesheet" href="style.css">
    <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;900&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
</head>
<body data-vision="cryo">

    <!-- LOADING SCREEN -->
    <div id="genshin-loader">
        <div class="gi-load-center">
            <div class="gi-elements-bar">
                <div class="gi-el-slot" data-el="pyro">
                    <svg viewBox="0 0 64 64"><path d="M32 6C24 18 14 25 14 39c0 10 8 19 18 19s18-9 18-19c0-7-4-13-8-18-1 5-4 8-7 8 2-7-1-16-3-23z"/></svg>
                </div>
                <div class="gi-el-slot" data-el="hydro">
                    <svg viewBox="0 0 64 64"><path d="M32 8C21 23 15 32 15 41c0 9.4 7.6 17 17 17s17-7.6 17-17c0-9-6-18-17-33zm0 41c-5 0-9-4-9-9 0-3 2-7 9-16 7 9 9 13 9 16 0 5-4 9-9 9z"/></svg>
                </div>
                <div class="gi-el-slot" data-el="anemo">
                    <svg viewBox="0 0 64 64"><path d="M32 10c-12 0-22 10-22 22 0 9 6 17 14 20-3-4-4-9-2-14 2-6 8-9 14-8 5 1 9 5 9 10 0 4-3 7-7 7-3 0-5-2-5-4 0-2 2-3 3-3 1 0 2 1 2 2 3-1 4-4 3-7-2-4-7-6-11-4-5 2-7 8-5 13 3 7 11 10 18 7 8-3 13-11 13-20 0-12-10-21-21-21z"/></svg>
                </div>
                <div class="gi-el-slot" data-el="electro">
                    <svg viewBox="0 0 64 64"><path d="M36 6L16 35h14l-4 23 22-30H34l2-22z"/></svg>
                </div>
                <div class="gi-el-slot" data-el="dendro">
                    <svg viewBox="0 0 64 64"><path d="M32 8C19 16 14 28 18 41c3 9 10 14 14 15 4-1 11-6 14-15 4-13-1-25-14-33zm0 12c6 6 8 14 5 22-2 5-5 8-5 8s-3-3-5-8c-3-8-1-16 5-22z"/></svg>
                </div>
                <div class="gi-el-slot" data-el="cryo">
                    <svg viewBox="0 0 64 64"><path d="M30 6h4v22l19-11 2 3.5L36 31.5l19 11-2 3.5-19-11V58h-4V35.5l-19 11-2-3.5 19-11L9 20.5 11 17l19 11V6z"/></svg>
                </div>
                <div class="gi-el-slot" data-el="geo">
                    <svg viewBox="0 0 64 64"><path d="M32 7L11 32l21 25 21-25L32 7zm0 11l12 14-12 14-12-14 12-14z"/></svg>
                </div>
            </div>

            <div class="gi-load-bar-track">
                <div class="gi-load-bar-fill" id="elements-fill"></div>
            </div>
        </div>

        <div class="gi-load-footer">
            <div class="gi-tip-divider"><span></span><i>✦</i><span></span></div>
            <h4 id="tip-title">Teyvat Chronicle • Luqman</h4>
            <p id="loading-text">Menyelaraskan Ley Line dan arsip Irminsul...</p>
            <button id="enter-gate-btn" class="gi-enter-btn hidden">Klik untuk Memasuki Teyvat ✦</button>
            <div class="gi-uid-watermark">UID: 800000001 • Teyvat Archive</div>
        </div>
    </div>

    <!-- WISH ANIMATION OVERLAY -->
    <div id="wish-animation-overlay" class="wish-overlay hidden">
        <div id="wish-meteor-stage" class="meteor-stage">
            <div id="meteor-streak" class="meteor-streak star-4"></div>
            <button id="skip-wish-btn" class="gi-skip-btn">Lewati ⏩</button>
        </div>
        <div id="wish-reveal-stage" class="reveal-stage hidden">
            <button id="skip-reveal-btn" class="gi-skip-btn">Lewati Semua ⏩</button>
            <div class="reveal-content" id="reveal-click-area">
                <img id="reveal-splash-img" src="" alt="Character Art">
                <div class="reveal-info-panel">
                    <div class="reveal-element-badge" id="reveal-element">❄️ CRYO</div>
                    <h2 id="reveal-char-name">Kamisato Ayaka</h2>
                    <div class="reveal-stars" id="reveal-stars">★★★★★</div>
                    <p id="reveal-title">"Frostflake Heron"</p>
                    <p id="reveal-quote">“...”</p>
                    <span class="reveal-tap-hint">✦ Klik di mana saja untuk lanjut (<span id="reveal-counter">1/10</span>) ✦</span>
                </div>
            </div>
        </div>
    </div>

    <canvas id="particle-canvas"></canvas>

    <!-- HUD ATAS -->
    <header class="genshin-hud-top">
        <div class="hud-left">
            <div class="paimon-emblem"><span>L</span></div>
            <div class="player-uid-box">
                <div class="player-name-row">
                    <h1>LUQMAN ARCHIVE</h1>
                    <span class="ar-badge">AR 60</span>
                </div>
                <small>UID: 800000001 • Server Asia</small>
            </div>
        </div>

        <nav class="hud-nav">
            <button type="button" class="page-switch-btn active" data-target="page-luqman">👑 Profil Luqman</button>
            <button type="button" class="page-switch-btn" data-target="page-projects">❖ Proyek Teyvat</button>
        </nav>

        <div class="hud-right">
            <div class="resource-pill">
                <span>💎</span>
                <strong id="hud-primo-count">16000</strong>
                <button type="button" id="hud-add-primo" class="mini-plus">+</button>
            </div>
            <div class="vision-orb-selector">
                <button type="button" class="v-orb active" data-set-vision="cryo" style="--orb-color:#74d4ff;"></button>
                <button type="button" class="v-orb" data-set-vision="electro" style="--orb-color:#c57aff;"></button>
                <button type="button" class="v-orb" data-set-vision="pyro" style="--orb-color:#ff6b5b;"></button>
                <button type="button" class="v-orb" data-set-vision="hydro" style="--orb-color:#4da6ff;"></button>
                <button type="button" class="v-orb" data-set-vision="geo" style="--orb-color:#f5c542;"></button>
            </div>
        </div>
    </header>

    <!-- HALAMAN 1: PROFIL LUQMAN -->
    <main id="page-luqman" class="main-page active-page">
        <div class="container">
            <section class="luqman-hero-grid">
                <div class="genshin-frame profile-intro-card">
                    <span class="subtitle-gold">TRAVELER & DIGITAL ARCHITECT</span>
                    <h2 class="hero-name">Luqman</h2>
                    <p class="hero-desc">
                        Selamat datang di arsip pribadi <strong>Luqman</strong>. Dilengkapi <strong>4 karakter AI Companion</strong> (Ayaka, Citlali, Furina, dan Keqing) yang masing-masing punya <strong>3 mode gaya bicara</strong> termasuk mode <em>Twist</em>.
                    </p>
                    <div class="hero-stats-row">
                        <div class="h-stat"><span>Adventure Rank</span><strong>60 (Max)</strong></div>
                        <div class="h-stat"><span>Wilayah</span><strong>Inazuma, Liyue, Fontaine & Natlan</strong></div>
                        <div class="h-stat"><span>AI Companion</span><strong>4 Karakter × 3 Mode</strong></div>
                    </div>
                    <button type="button" class="cta-enter-project page-switch-btn" data-target="page-projects">
                        ✦ BUKA PROYEK TEYVAT ✦
                    </button>
                </div>

                <div class="genshin-frame trivia-card">
                    <div class="trivia-header">
                        <h3>📜 Trivia Arsip Luqman</h3>
                        <button type="button" id="next-trivia-btn" class="genshin-btn gold-fill">Acak Trivia ↻</button>
                    </div>
                    <span id="trivia-category" class="trivia-tag">ARSIP #01</span>
                    <h4 id="trivia-heading">Memuat...</h4>
                    <p id="trivia-body">Memuat arsip...</p>
                </div>
            </section>
        </div>
    </main>

    <!-- HALAMAN 2: PROYEK TEYVAT -->
    <main id="page-projects" class="main-page">
        <div class="container">
            <div class="project-subnav">
                <button type="button" class="sub-tab-btn active" data-subtab="proj-ai">✨ AI Companion</button>
                <button type="button" class="sub-tab-btn" data-subtab="proj-wish">🌠 Simulator Wish</button>
                <button type="button" class="sub-tab-btn back-home page-switch-btn" data-target="page-luqman">← Profil Luqman</button>
            </div>

            <!-- SUB-TAB 1: AI COMPANION -->
            <section id="proj-ai" class="sub-section active">
                <div class="ai-layout">
                    <aside class="genshin-frame character-card">
                        <div class="persona-switcher quad-grid">
                            <button type="button" class="persona-btn active" data-persona="ayaka">❄️ Ayaka</button>
                            <button type="button" class="persona-btn" data-persona="citlali">🔮 Citlali</button>
                            <button type="button" class="persona-btn" data-persona="furina">💧 Furina</button>
                            <button type="button" class="persona-btn" data-persona="keqing">⚡ Keqing</button>
                        </div>

                        <div class="side-switcher tri-grid">
                            <button type="button" class="side-btn active" id="side-btn-a" data-side="a">Mode 1</button>
                            <button type="button" class="side-btn" id="side-btn-b" data-side="b">Mode 2</button>
                            <button type="button" class="side-btn twist-btn" id="side-btn-c" data-side="c">Twist</button>
                        </div>

                        <div class="char-banner">
                            <div class="vision-badge" id="char-vision-badge">❄️ CRYO</div>
                            <div class="char-avatar" id="char-avatar-ring">
                                <img id="active-char-avatar" src="https://enka.network/ui/UI_AvatarIcon_Ayaka.png" alt="Avatar">
                            </div>
                            <h2 id="char-name">Kamisato Ayaka</h2>
                            <p class="char-title" id="char-subtitle">"Shirasagi Himegimi"</p>
                        </div>

                        <div class="api-box">
                            <label for="groq-api-key">🔑 Groq API Key (Lokal Browser)</label>
                            <div class="key-input-group">
                                <input type="password" id="groq-api-key" placeholder="Tempel gsk_... milikmu">
                                <button type="button" id="toggle-key-btn">👁️</button>
                            </div>
                            <label for="groq-model">🧠 Model Groq</label>
                            <select id="groq-model">
                                <option value="llama-3.3-70b-versatile" selected>Llama 3.3 70B Versatile</option>
                                <option value="llama-3.1-8b-instant">Llama 3.1 8B Instant</option>
                                <option value="openai/gpt-oss-120b">GPT-OSS 120B</option>
                            </select>
                            <button type="button" id="save-key-btn" class="genshin-btn gold-fill full-w">Simpan Key</button>
                            <small id="api-feedback" class="api-hint">Key hanya disimpan di browser kamu sendiri.</small>
                        </div>
                    </aside>

                    <div class="genshin-frame chat-panel">
                        <div class="chat-header">
                            <div class="chat-header-user">
                                <img class="header-avatar" id="chat-header-avatar" src="https://enka.network/ui/UI_AvatarIcon_Ayaka.png" alt="Avatar">
                                <div>
                                    <strong id="chat-header-name">Kamisato Ayaka</strong>
                                    <span id="active-side-pill" class="side-pill">Anggun</span>
                                    <p id="typing-status" class="typing-subtitle">Siap mengobrol...</p>
                                </div>
                            </div>
                            <button type="button" id="clear-chat" class="genshin-btn">Reset Chat</button>
                        </div>

                        <div class="chat-messages" id="chat-messages"></div>

                        <form id="chat-form" class="chat-input-area">
                            <textarea id="user-input" rows="2" placeholder="Tulis pesan..." required></textarea>
                            <button type="submit" id="send-btn">Kirim ✦</button>
                        </form>
                    </div>
                </div>
            </section>

            <!-- SUB-TAB 2: SIMULATOR WISH -->
            <section id="proj-wish" class="sub-section">
                <div class="genshin-frame wish-card">
                    <div class="wish-header">
                        <div>
                            <span class="event-tag">PERMOHONAN • QUAD RATE UP</span>
                            <h2>Ayaka • Citlali • Furina • Keqing</h2>
                        </div>
                        <div class="wish-stats-bar">
                            <div class="stat-pill">Pity 5★: <strong id="pity-count">0</strong>/90</div>
                            <div class="stat-pill">💎 <strong id="primo-count">16000</strong></div>
                            <button type="button" id="add-primo-btn" class="genshin-btn gold-fill">+1600 💎</button>
                        </div>
                    </div>
                    <div class="wish-actions">
                        <button type="button" class="wish-btn" id="wish-1-btn">Permohonan ×1 <small>(160 💎)</small></button>
                        <button type="button" class="wish-btn gold" id="wish-10-btn">Permohonan ×10 <small>(1600 💎)</small></button>
                    </div>
                    <div id="wish-results" class="wish-results-grid"></div>
                </div>
            </section>
        </div>
    </main>

    <script src="script.js"></script>
</body>
</html>
