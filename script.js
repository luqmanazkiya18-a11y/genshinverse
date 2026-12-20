<!DOCTYPE html>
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
