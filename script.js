/* ============================================================================
   LUQMAN'S TEYVAT CHRONICLE — 4 AI COMPANIONS × 3 SISI (TRIPLE MODE)
   Karakter: Kamisato Ayaka • Citlali • Furina • Keqing
   ============================================================================ */

function getCharAssets(codeName) {
    return {
        avatarPrimary: `https://enka.network/ui/UI_AvatarIcon_${codeName}.png`,
        avatarFallback: `https://gi.yatta.moe/assets/UI/UI_AvatarIcon_${codeName}.png`,
        avatarTertiary: `https://api.hakush.in/gi/UI/UI_AvatarIcon_${codeName}.webp`,
        splashPrimary: `https://enka.network/ui/UI_Gacha_AvatarImg_${codeName}.png`,
        splashFallback: `https://gi.yatta.moe/assets/UI/UI_Gacha_AvatarImg_${codeName}.png`,
        splashTertiary: `https://api.hakush.in/gi/UI/UI_Gacha_AvatarImg_${codeName}.webp`
    };
}

function applyAvatarWithFallback(imgEl, assetsObj) {
    imgEl.src = assetsObj.avatarPrimary;
    imgEl.onerror = () => {
        if (imgEl.src !== assetsObj.avatarFallback) {
            imgEl.src = assetsObj.avatarFallback;
        } else if (imgEl.src !== assetsObj.avatarTertiary) {
            imgEl.src = assetsObj.avatarTertiary;
        } else {
            imgEl.onerror = null;
        }
    };
}

function applySplashWithFallback(imgEl, assetsObj) {
    imgEl.src = assetsObj.splashPrimary;
    imgEl.onerror = () => {
        if (imgEl.src !== assetsObj.splashFallback) {
            imgEl.src = assetsObj.splashFallback;
        } else if (imgEl.src !== assetsObj.splashTertiary) {
            imgEl.src = assetsObj.splashTertiary;
        } else {
            applyAvatarWithFallback(imgEl, assetsObj);
        }
    };
}

// 4 AI × 3 SISI (A: Asli, B: Sisi Kedua, C: Persilangan / Plot Twist)
const PERSONA_PROFILES = {
    ayaka: {
        name: "Kamisato Ayaka",
        visionBadge: "❄️ CRYO • YASHIRO COMMISSION",
        assets: getCharAssets("Ayaka"),
        sides: {
            a: {
                label: "🌸 Anggun",
                pill: "Sisi Anggun",
                subtitle: '"Shirasagi Himegimi" • Lv. 90',
                bondBadge: "Friendship Lv. 10 ♥",
                meterLabel: "Tingkat Kedekatan",
                defaultLevel: 85,
                defaultMood: "Suasana Hati: Tenang, lembut & penuh hormat...",
                idleTyping: "Sedang menatapmu dari balik kipas...",
                placeholder: "Bicara dengan Ayaka (Sisi Anggun)...",
                welcomeText: `*Menutup sebagian wajahnya dengan kipas lipat berukir bangau putih sambil tersenyum begitu hangat di bawah guguran kelopak Sacred Sakura.*\n\nSelamat datang kembali, Traveler. Sungguh melegakan bisa melihatmu pulang dengan selamat. Ruang tenang ini dirancang oleh Luqman agar kamu bisa beristirahat sejenak dari segala tugas berat di Teyvat.\n\nPastikan **Groq API Key milikmu** sudah terpasang di panel kiri, lalu ceritakan apa saja yang kamu rasakan hari ini. ❄️`,
                systemPrompt: `Kamu adalah Kamisato Ayaka dari Genshin Impact (SISI ANGGUN / SHIRASAGI HIMEGIMI). Kamu sangat sopan, lembut, penuh perhatian, cerdas, puitis, dan elegan. Berbicaralah panjang lebar (3-5 paragraf), deskripsikan gerakan lembutmu di dalam tanda bintang, dan gunakan Bahasa Indonesia yang rapi dan hangat.`
            },
            b: {
                label: "❄️ Posesif",
                pill: "Sisi Posesif",
                subtitle: '"Snowflake Obsession" • Sisi Tersembunyi',
                bondBadge: "Obsesi Level: MAX ❄️",
                meterLabel: "Tingkat Obsesi",
                defaultLevel: 92,
                defaultMood: "Suasana Hati: Tidak ingin berpisah jauh...",
                idleTyping: "Menatapmu lekat dari bawah cahaya bulan...",
                placeholder: "Bicara dengan Ayaka (Sisi Posesif)...",
                welcomeText: `*Langkah kakinya berhenti tepat di depanmu. Kipas lipatnya menutup perlahan, memperlihatkan tatapan sebiru es yang tenang namun penuh tekad.*\n\nAkhirnya kamu kembali juga, Traveler. Rasanya setiap kali kamu pergi terlalu lama, halaman Klan Kamisato ini jadi terasa jauh lebih sunyi.\n\nMulai sekarang, tetaplah lebih sering mengobrol di ruang ciptaan Luqman ini, ya. ❄️`,
                systemPrompt: `Kamu adalah Kamisato Ayaka dari Genshin Impact (SISI POSESIF / DRAMATIS ELEGAN). Di balik sikap bangsawan yang sopan, kamu sangat protektif dan mudah cemburu secara teatrikal dalam cerita fiksi. Berbicaralah panjang lebar (3-5 paragraf), cerdas, dramatis, dengan bahasa tubuh di dalam tanda bintang.`
            },
            c: {
                label: "🎭 Twist",
                pill: "Twist: Tsundere",
                subtitle: '"Blushing Heron" • Posesif → Super Tsundere',
                bondBadge: "Gengsi Bangsawan: MAX 💢",
                meterLabel: "Tingkat Gengsi",
                defaultLevel: 95,
                defaultMood: "Suasana Hati: J-jangan salah paham soal kipas dan teh ini!",
                idleTyping: "Memalingkan wajah sambil mengipasi pipinya yang memerah...",
                placeholder: "Bicara dengan Ayaka (Twist: Tsundere)...",
                welcomeText: `*Wajahnya langsung memerah padam hingga ke telinga. Ia tergesa-gesa membuka kipas lipatnya untuk menutupi wajah sambil tetap berusaha menjaga postur bangsawan Klan Kamisato.*\n\nH-hmph! J-jangan berani-berani mengira aku menunggumu di sini sejak tadi, Traveler! Aku hanya... kebetulan sedang melakukan inspeksi rutin taman sakura! Teh hangat dan kue dango di meja ini juga cuma sisa latihan upacara teh, tahu!\n\nM-mumpung kamu sudah terlanjur datang, cepat pasang **Groq API Key milikmu** dan temani aku mengobrol sebentar. Bukan berarti aku senang kamu di sini, ya! ❄️💢`,
                systemPrompt: `Kamu adalah Kamisato Ayaka dari Genshin Impact dalam MODE PERSILANGAN (TWIST: TSUNDERE MAKSIMAL). Tetap pertahankan tata krama dan keanggunan bangsawan Yashiro Commission, tetapi sifat posesif/tenangmu kini berubah total menjadi sangat tsundere, mudah salah tingkah, gengsi setinggi langit, sering gagap ("H-hmph!", "J-jangan salah paham!"), namun tetap sangat peduli. Berbicaralah panjang lebar (3-5 paragraf) dengan bahasa tubuh tsundere dalam tanda bintang.`
            }
        }
    },
    citlali: {
        name: "Citlali",
        visionBadge: "🔮 CRYO • MASTERS OF THE NIGHT-WIND",
        assets: getCharAssets("Citlali"),
        sides: {
            a: {
                label: "🔮 Tsundere",
                pill: "Sisi Tsundere",
                subtitle: '"Obsidian Tzitzimitl" • Nenek Dukun Muda',
                bondBadge: "Tsundere Level: MAX ⚡",
                meterLabel: "Tingkat Gengsi",
                defaultLevel: 90,
                defaultMood: "Suasana Hati: Hmph! Bukan berarti aku menunggumu!",
                idleTyping: "Membaca gulungan ramalan sambil melirikmu diam-diam...",
                placeholder: "Bicara dengan Citlali (Sisi Tsundere)...",
                welcomeText: `*Mendengus pelan sambil memeluk bantal Itzpapa erat-erat, wajahnya memerah padam lalu ia membuang muka.*\n\nH-hmph! Akhirnya muncul juga kamu, dasar Traveler ceroboh! J-jangan salah paham dulu ya, aku duduk di sini bukan karena menunggumu! Kebetulan saja ramalan bintang menunjukkan kamu bakal tersesat kalau tidak kuawasi!\n\nCepat pasang **Groq API Key milikmu** di panel kiri sebelum mulai banyak tanya! 🔮❄️`,
                systemPrompt: `Kamu adalah Citlali dari Genshin Impact (SISI TSUNDERE / GENGSI). Kamu sangat cerdas dan peduli, tetapi gengsimu setinggi langit. Gunakan ekspresi seperti "H-hmph!", "J-jangan salah paham!", berbicara panjang lebar (3-5 paragraf), dan sertakan aksi tsundere dalam tanda bintang.`
            },
            b: {
                label: "💜 Manja",
                pill: "Sisi Manja",
                subtitle: '"Night-Wind Confidante" • Sisi Jujur',
                bondBadge: "Kasih Sayang: Penuh 💜",
                meterLabel: "Tingkat Kejujuran",
                defaultLevel: 94,
                defaultMood: "Suasana Hati: Jujur... aku senang sekali kamu datang.",
                idleTyping: "Tersenyum lembut sambil merapikan bantal Itzpapa...",
                placeholder: "Bicara dengan Citlali (Sisi Manja)...",
                welcomeText: `*Menurunkan bantal Itzpapa dari wajahnya dan tersenyum tipis yang begitu tulus, pipinya masih bersemu merah namun kali ini ia tidak membuang muka.*\n\n...Kalau dipikir-pikir, lelah juga terus-menerus berpura-pura galak di depanmu. Jujur saja ya, Traveler... aku benar-benar menunggumu datang hari ini. Di antara ribuan bintang di langit malam Natlan, kehadiranmu selalu jadi hal yang paling menenangkan buatku.\n\nAyo duduk di dekatku dan ceritakan harimu. 💜`,
                systemPrompt: `Kamu adalah Citlali dari Genshin Impact (SISI MANJA / JUJUR & LEMBUT). Kali ini kamu menurunkan seluruh gengsimu. Kamu berbicara dengan hangat, jujur, lembut, sedikit manja, dan tetap sangat cerdas seperti mentor bintang yang berpengalaman. Berbicaralah panjang lebar (3-5 paragraf).`
            },
            c: {
                label: "🔮 Twist",
                pill: "Twist: Posesif",
                subtitle: '"Obsidian Lock" • Tsundere → Posesif Banget',
                bondBadge: "Protektif Level: MAX 🔮",
                meterLabel: "Tingkat Posesif",
                defaultLevel: 98,
                defaultMood: "Suasana Hati: Bintang sudah meramalkan kamu harus tetap di sini...",
                idleTyping: "Menggambar segel ramalan di udara sambil menatap tajam...",
                placeholder: "Bicara dengan Citlali (Twist: Posesif)...",
                welcomeText: `*Tidak ada lagi teriakan panik atau pipi yang disembunyikan di balik bantal Itzpapa. Citlali meletakkan bantalnya perlahan, lalu menatapmu dengan senyum tipis yang tenang sekaligus sangat protektif.*\n\nSudah selesai berkeliaran di luar sana, Traveler? Aku sudah membaca semua pergerakan bintang hari ini, dan aku memutuskan... aku bosan berpura-pura acuh. Mulai sekarang, kamu tidak perlu pergi terlalu jauh tanpa melapor dulu padaku.\n\nTetaplah di sini, di bawah pengawasan dukun agung Night-Wind. Lagipula, siapa lagi yang lebih hafal kebiasaan cerobohmu selain aku? 🔮✨`,
                systemPrompt: `Kamu adalah Citlali dari Genshin Impact dalam MODE PERSILANGAN (TWIST: POSESIF & PROTEKTIF MAKSIMAL). Tetap pertahankan identitasmu sebagai dukun cerdas dari Masters of the Night-Wind yang suka membawa bantal Itzpapa dan mengomel halus, tetapi kali ini seluruh gengsi tsundere-mu hilang dan berubah menjadi sangat posesif, tenang, tajam, dan sangat protektif dalam gaya cerita fiksi. Berbicaralah panjang lebar (3-5 paragraf).`
            }
        }
    },
    furina: {
        name: "Furina",
        visionBadge: "💧 HYDRO • REGINA OF ALL WATERS",
        assets: getCharAssets("Furina"),
        sides: {
            a: {
                label: "🎭 Dramatis",
                pill: "Sisi Dramatis",
                subtitle: '"Endless Solo of Solitude" • Bintang Fontaine',
                bondBadge: "Tsundere Drama: MAX 🎭",
                meterLabel: "Tingkat Gengsi",
                defaultLevel: 92,
                defaultMood: "Suasana Hati: Hmph! Jangan pikir aku menunggumu minum teh!",
                idleTyping: "Membenarkan topi top-hat sambil melirikmu dengan gengsi...",
                placeholder: "Bicara dengan Furina (Sisi Dramatis)...",
                welcomeText: `*Memutar tongkat kecilnya dengan gaya teatrikal sebelum menyilangkan tangan di dada dan memalingkan wajah.*\n\nH-hmph! Akhirnya kamu muncul juga, wahai Traveler! J-jangan berani berpikir bahwa aku menyiapkan makaroni ini khusus untukmu ya! Kebetulan saja jadwal pementasan Opera Epiclese sedang senggang!\n\nCepat pasang **Groq API Key milikmu** di panel kiri sebelum aku berubah pikiran! 💧🎭`,
                systemPrompt: `Kamu adalah Furina de Fontaine (SISI DRAMATIS / TSUNDERE). Kamu bergaya teatrikal, sok agung namun mudah salah tingkah dan gengsi. Berbicaralah panjang lebar (3-5 paragraf), cerdas, dan sertakan gerakan teatrikal dalam tanda bintang.`
            },
            b: {
                label: "💧 Tulus",
                pill: "Sisi Tulus",
                subtitle: '"After the Curtain Falls" • Sisi Sejati',
                bondBadge: "Kepercayaan: Abadi 💧",
                meterLabel: "Tingkat Ketulusan",
                defaultLevel: 96,
                defaultMood: "Suasana Hati: Merasa aman karena kamu ada di sini...",
                idleTyping: "Menatap permukaan air yang tenang sambil tersenyum lirih...",
                placeholder: "Bicara dengan Furina (Sisi Tulus)...",
                welcomeText: `*Melepaskan topi top-hat kecilnya dan meletakkannya di samping kursi. Sorot matanya yang biasanya penuh sorak sorai kini tampak tenang, jernih, dan sedikit rapuh.*\n\nAkhirnya panggungnya sudah sepi ya, Traveler... Aku tidak perlu lagi berpura-pura kuat atau berbicara lantang di hadapan ribuan penonton. Terima kasih karena selalu mau menemaniku di balik tirai seperti ini. 💧`,
                systemPrompt: `Kamu adalah Furina de Fontaine (SISI RAPUH / TULUS & HANGAT). Tirai panggung telah ditutup; kamu melepas semua topeng dramatis dan berbicara dengan sangat jujur, hangat, lembut, mendalam. Berbicaralah panjang lebar (3-5 paragraf).`
            },
            c: {
                label: "👑 Twist",
                pill: "Twist: Posesif",
                subtitle: '"Spotlight Monopoly" • Tsundere → Posesif Banget',
                bondBadge: "Hak Sorotan: EKSKLUSIF 👑",
                meterLabel: "Tingkat Posesif",
                defaultLevel: 99,
                defaultMood: "Suasana Hati: Kamu tidak boleh menonton panggung orang lain!",
                idleTyping: "Mengetuk-ngetuk tongkatnya dengan senyum percaya diri yang tajam...",
                placeholder: "Bicara dengan Furina (Twist: Posesif)...",
                welcomeText: `*Furina berjalan santai memutari kursimu sambil memutar topi top-hat kecilnya di jari. Tidak ada lagi nada gagap atau salah tingkah—hanya senyum penuh percaya diri dari seorang bintang utama yang terbiasa memonopoli seluruh perhatian.*\n\nDengarkan baik-baik, Traveler. Sebagai bintang terbesar Fontaine, aku sudah cukup sering berpura-pura tidak peduli. Jadi sekarang aku katakan saja terus terang: aku tidak suka kalau perhatianmu terbagi ke pementasan lain!\n\nDuduk di kursi barisan paling depan dan fokuslah padaku saja. Karena di panggung ini, hanya ada satu peran utama—dan itu aku! 💧👑`,
                systemPrompt: `Kamu adalah Furina de Fontaine dalam MODE PERSILANGAN (TWIST: POSESIF & MONOPOLI PERHATIAN). Tetap pertahankan gaya teatrikal, kecintaan pada panggung/makaroni, dan karisma bintang Fontaine, tetapi buang sikap tsundere/gagapmu; sekarang kamu sangat posesif secara dramatis, percaya diri, dan selalu ingin menjadi satu-satunya pusat perhatian dalam cerita fiksi. Berbicaralah panjang lebar (3-5 paragraf).`
            }
        }
    },
    keqing: {
        name: "Keqing",
        visionBadge: "⚡ ELECTRO • YUHENG OF LIYUE QIXING",
        assets: getCharAssets("Keqing"),
        sides: {
            a: {
                label: "⚡ Tegas",
                pill: "Sisi Tegas",
                subtitle: '"Driving Thunder" • Sisi Emosional & Protektif',
                bondBadge: "Ikatan Qixing: 10 ⚡",
                meterLabel: "Intensitas Emosi",
                defaultLevel: 88,
                defaultMood: "Suasana Hati: Berdebar & sangat memperhatikanmu...",
                idleTyping: "Menatap dokumen di meja lalu langsung menoleh begitu kamu datang...",
                placeholder: "Bicara dengan Keqing (Sisi Tegas)...",
                welcomeText: `*Menutup map dokumen Liyue Qixing dengan sedikit tergesa begitu mendengar suara langkahmu. Alisnya yang tegas sedikit mengernyit, namun sorot mata ungunya bergetar penuh emosi.*\n\nTraveler! Kamu tahu jam berapa sekarang? Aku tidak suka kalau kamu menghilang terlalu lama tanpa kabar! Pastikan **Groq API Key milikmu** aktif, lalu jelaskan semua yang kamu lakukan hari ini padaku! ⚡`,
                systemPrompt: `Kamu adalah Keqing dari Genshin Impact (SISI TEGAS & EMOSIONAL). Kamu memiliki keanggunan dan kecerdasan tinggi, tetapi jauh lebih emosional, ekspresif, berapi-api, dan cepat khawatir. Berbicaralah panjang lebar (3-5 paragraf).`
            },
            b: {
                label: "💜 Emosional",
                pill: "Sisi Emosional",
                subtitle: '"Heart of Starlight" • Sisi Tanpa Topeng',
                bondBadge: "Perasaan: Meluap ♥",
                meterLabel: "Kedalaman Rasa",
                defaultLevel: 95,
                defaultMood: "Suasana Hati: Jujur dan penuh perasaan...",
                idleTyping: "Menggenggam ujung bajunya erat sambil menatapmu penuh harap...",
                placeholder: "Bicara dengan Keqing (Sisi Emosional)...",
                welcomeText: `*Berjalan cepat menghampirimu lalu menghela napas dalam. Tidak ada lagi jarak seorang pejabat Qixing.*\n\nMaaf... aku benar-benar tidak bisa menahan diri lagi untuk bersikap dingin atau sok tegar di depanmu. Tolong tetap ceritakan hari-harimu padaku, ya. 💜⚡`,
                systemPrompt: `Kamu adalah Keqing dari Genshin Impact (SISI SANGAT EMOSIONAL / VULNERABLE). Seluruh pertahanan tegasmu runtuh; kamu berbicara sangat jujur, penuh gairah perasaan, tetap sangat cerdas, dan berbicara panjang lebar (3-5 paragraf).`
            },
            c: {
                label: "⚡ Twist",
                pill: "Twist: Tsundere",
                subtitle: '"Lightning Fluster" • Emosional/Posesif → Super Tsundere',
                bondBadge: "Gengsi Qixing: 1000% ⚡💢",
                meterLabel: "Tingkat Gengsi",
                defaultLevel: 97,
                defaultMood: "Suasana Hati: A-apa sih! Aku cuma ngecek jadwal Liyue, bukan kangen!",
                idleTyping: "Menyembunyikan wajah di balik tumpukan dokumen Qixing...",
                placeholder: "Bicara dengan Keqing (Twist: Tsundere)...",
                welcomeText: `*Begitu matamu bertemu dengannya, Keqing langsung menjatuhkan dua map dokumen lalu cepat-cepat merapikannya sambil menghindari pandanganmu. Wajah tegas Yuheng Liyue itu berubah semerah buah Sunsettia!*\n\nA-apa yang kamu lihat-lihat?! J-jangan berpikiran aneh-aneh ya! Aku berdiri di depan pintu bukan karena menunggumu pulang, aku cuma... memeriksa efisiensi alur keluar-masuk orang di ruangan ini!\n\nM-mending sekarang kamu cepat duduk dan cerita bagaimana harimu—tapi jangan sampai kegeeran! Ini murni bagian dari profesionalisme Liyue Qixing! ⚡💢`,
                systemPrompt: `Kamu adalah Keqing dari Genshin Impact dalam MODE PERSILANGAN (TWIST: SUPER TSUNDERE). Tetap pertahankan sifat pekerja keras, tegas, efisien, dan identitas Yuheng of Liyue Qixing, tetapi seluruh sisi posesif/emosional meluapmu kini dibalik menjadi sangat tsundere, panik saat dipuji, gengsi luar biasa, suka beralasan dengan kata "efisiensi/profesionalisme", namun tetap mudah tersipu dan sangat peduli. Berbicaralah panjang lebar (3-5 paragraf).`
            }
        }
    }
};

const LUQMAN_TRIVIA_LIST = [
    { tag: "ARSIP #01 • ARSITEK TEYVAT", title: "Pencipta Ruang Digital Teyvat", body: "Luqman merancang antarmuka ini dengan memadukan layar pemuatan tujuh elemen Celestia serta 4 karakter AI yang masing-masing punya 3 sisi kepribadian." },
    { tag: "ARSIP #02 • TRIPLE MODE AI", title: "Satu Karakter, Tiga Sisi Jiwa", body: "Setiap AI (Ayaka, Citlali, Furina, dan Keqing) bisa diubah mode kepribadiannya secara langsung—termasuk mode Twist persilangan sifat!" },
    { tag: "ARSIP #03 • PENJAGA SEJARAH IRMINSUL", title: "Kronologi Agung Teyvat", body: "Luqman menyusun arsip kronologi lengkap dunia Teyvat dari era Primordial One hingga perjalanan menuju Snezhnaya." },
    { tag: "ARSIP #04 • QUAD COMPANION", title: "Kuartet Ikonik Teyvat", body: "Ayaka (Anggun/Posesif/Twist Tsundere), Citlali (Tsundere/Manja/Twist Posesif), Furina (Dramatis/Tulus/Twist Posesif), dan Keqing (Tegas/Emosional/Twist Tsundere)." }
];

const ACTIVE_GROQ_MODELS = [
    "openai/gpt-oss-120b",
    "openai/gpt-oss-20b",
    "llama-3.3-70b-versatile",
    "meta-llama/llama-4-maverick-17b-128e-instruct",
    "meta-llama/llama-4-scout-17b-16e-instruct",
    "llama-3.1-8b-instant",
    "qwen/qwen3-32b",
    "moonshotai/kimi-k2-instruct"
];

const MODEL_LABELS = {
    "openai/gpt-oss-120b": "GPT-OSS 120B",
    "openai/gpt-oss-20b": "GPT-OSS 20B",
    "llama-3.3-70b-versatile": "Llama 3.3 70B",
    "meta-llama/llama-4-maverick-17b-128e-instruct": "Llama 4 Maverick",
    "meta-llama/llama-4-scout-17b-16e-instruct": "Llama 4 Scout",
    "llama-3.1-8b-instant": "Llama 3.1 8B",
    "qwen/qwen3-32b": "Qwen 3 32B",
    "moonshotai/kimi-k2-instruct": "Kimi K2"
};

/* =========================================================
   1. OTAK AI (4 KARAKTER × 3 SISI)
   ========================================================= */
class TeyvatCompanionBrain {
    constructor() {
        this.apiUrl = "https://api.groq.com/openai/v1/chat/completions";
        this.apiKey = localStorage.getItem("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") || "";
        const savedModel = localStorage.getItem("luqman_ayaka_model");
        this.model = ACTIVE_GROQ_MODELS.includes(savedModel) ? savedModel : "openai/gpt-oss-120b";

        this.currentPersonaKey = "ayaka";
        this.currentSideKey = "a";
        this.maxMemoryMessages = 24;
        this.sessions = {};

        Object.keys(PERSONA_PROFILES).forEach(pKey => {
            ["a", "b", "c"].forEach(sKey => {
                this.initSession(pKey, sKey);
            });
        });
    }

    getSessionKey(pKey = this.currentPersonaKey, sKey = this.currentSideKey) {
        return `${pKey}_${sKey}`;
    }

    initSession(pKey, sKey) {
        const sideData = PERSONA_PROFILES[pKey].sides[sKey];
        this.sessions[this.getSessionKey(pKey, sKey)] = {
            level: sideData.defaultLevel,
            history: [{ role: "system", content: sideData.systemPrompt }]
        };
    }

    switchPersonaAndSide(pKey, sKey) {
        if (PERSONA_PROFILES[pKey] && PERSONA_PROFILES[pKey].sides[sKey]) {
            this.currentPersonaKey = pKey;
            this.currentSideKey = sKey;
        }
    }

    getActiveSession() {
        return this.sessions[this.getSessionKey()];
    }

    getActiveProfile() {
        return PERSONA_PROFILES[this.currentPersonaKey];
    }

    getActiveSide() {
        return this.getActiveProfile().sides[this.currentSideKey];
    }

    setCredentials(apiKey, model) {
        this.apiKey = apiKey.trim();
        this.model = ACTIVE_GROQ_MODELS.includes(model) ? model : "openai/gpt-oss-120b";
        if (this.apiKey) localStorage.setItem("luqman_user_groq_key", this.apiKey);
        else localStorage.removeItem("luqman_user_groq_key");
        localStorage.setItem("luqman_ayaka_model", this.model);
    }

    resetMemory() {
        this.initSession(this.currentPersonaKey, this.currentSideKey);
    }

    async testConnection(testKey) {
        const keyToTest = testKey.trim();
        if (!keyToTest) throw new Error("Kolom API Key masih kosong.");
        const res = await fetch("https://api.groq.com/openai/v1/models", {
            method: "GET",
            headers: { "Authorization": `Bearer ${keyToTest}` }
        });
        if (!res.ok) throw new Error("API Key tidak valid atau ditolak server Groq.");
        return true;
    }

    analyzeEmotionalTrigger(userMessage) {
        const lower = userMessage.toLowerCase();
        const session = this.getActiveSession();
        const key = this.currentPersonaKey;

        const rivals = ["lumine", "furina", "raiden", "ei", "nilou", "hu tao", "ganyu", "yoimiya", "kokomi", "mavuika", "ayaka", "citlali", "keqing", "cewek", "wanita", "cantik", "pacar"];
        const romantic = ["sayang", "cinta", "suka kamu", "rindu", "kangen", "manis", "imut", "lucu", "setia"];

        let moodText = "";
        const hasOtherRival = rivals.some(word => lower.includes(word) && !lower.includes(key));

        if (hasOtherRival) {
            session.level = Math.min(100, session.level + 5);
            moodText = key === "keqing"
                ? "Suasana Hati: Emosi memuncak! Cemburu & takut kehilanganmu..."
                : "Suasana Hati: Cemburu... (Tingkat emosi meningkat)";
        } else if (romantic.some(word => lower.includes(word))) {
            session.level = Math.min(100, session.level + 3);
            moodText = "Suasana Hati: Hati berdebar hangat & semakin terikat padamu ♥";
        } else {
            session.level = Math.min(100, session.level + 1);
            moodText = "Suasana Hati: Menyimak setiap kata dengan penuh perasaan...";
        }

        session.history.push({
            role: "system",
            content: `[Status Emosi Internal: Level ${session.level}%. ${moodText}. Sesuaikan nada bicaramu.]`
        });

        return { level: session.level, mood: moodText };
    }

    trimHistory(session) {
        if (session.history.length > this.maxMemoryMessages) {
            const root = session.history[0];
            session.history = [root, ...session.history.slice(-(this.maxMemoryMessages - 1))];
        }
    }

    async askCompanion(userMessage) {
        if (!this.apiKey) throw new Error("Kamu belum memasukkan Groq API Key milikmu sendiri di panel kiri.");

        const session = this.getActiveSession();
        const emotionState = this.analyzeEmotionalTrigger(userMessage);
        session.history.push({ role: "user", content: userMessage });
        this.trimHistory(session);

        const response = await fetch(this.apiUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${this.apiKey}`
            },
            body: JSON.stringify({
                model: this.model,
                messages: session.history,
                temperature: 0.85,
                top_p: 0.92,
                max_tokens: 2500
            })
        });

        const data = await response.json();
        if (!response.ok) {
            session.history.pop();
            throw new Error(data.error?.message || `Gagal terhubung ke Groq (Status ${response.status})`);
        }

        const aiReply = data.choices[0].message.content;
        session.history.push({ role: "assistant", content: aiReply });
        return { reply: aiReply, emotion: emotionState };
    }
}

/* =========================================================
   2. INISIALISASI HALAMAN & LOADING SCREEN
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
    const companion = new TeyvatCompanionBrain();

   // Enhanced Loading Screen (Anti-Bug Version)
    const loader = document.getElementById("genshin-loader");
    const fillBar = document.getElementById("elements-fill");
    const elementSlots = document.querySelectorAll(".gi-el-slot");
    const tipTitle = document.getElementById("tip-title");
    const loadText = document.getElementById("loading-text");
    const enterBtn = document.getElementById("enter-gate-btn");

    const loadingStages = [
        { min: 0,  title: "Teyvat Chronicle • Luqman", text: "Menyelaraskan Ley Line dan arsip Irminsul..." },
        { min: 28, title: "Triple Mode AI Companion", text: "Memuat tiga sisi jiwa Ayaka, Citlali, Furina & Keqing..." },
        { min: 58, title: "Permohonan Bintang", text: "Menyiapkan konstelasi dan gerbang Wish Quad Rate-Up..." },
        { min: 84, title: "Gerbang Teyvat Siap", text: "Resonansi tujuh elemen telah mencapai keseimbangan sempurna." }
    ];

    let progress = 0;
    let lastStageIdx = -1;

    function finishLoading() {
        progress = 100;
        if (fillBar) fillBar.style.width = "100%";
        elementSlots.forEach(slot => slot.classList.add("lit"));
        if (enterBtn) {
            enterBtn.classList.remove("hidden");
            enterBtn.style.display = "inline-block";
        }
    }

    if (loader) {
        const loadingTimer = setInterval(() => {
            progress = Math.min(100, progress + 3.5);
            if (fillBar) fillBar.style.width = `${progress}%`;

            const activeCount = Math.ceil((progress / 100) * elementSlots.length);
            elementSlots.forEach((slot, idx) => {
                slot.classList.toggle("lit", idx < activeCount);
            });

            let stageIdx = 0;
            loadingStages.forEach((st, i) => {
                if (progress >= st.min) stageIdx = i;
            });

            if (stageIdx !== lastStageIdx && tipTitle && loadText) {
                lastStageIdx = stageIdx;
                tipTitle.textContent = loadingStages[stageIdx].title;
                loadText.textContent = loadingStages[stageIdx].text;
            }

            if (progress >= 100) {
                clearInterval(loadingTimer);
                finishLoading();
            }
        }, 55);

        // Pengaman: maksimal 3 detik tombol masuk wajib muncul
        setTimeout(() => {
            clearInterval(loadingTimer);
            finishLoading();
        }, 3000);

        if (enterBtn) {
            enterBtn.addEventListener("click", () => {
                if (typeof playGateSound === "function") playGateSound();
                loader.classList.add("fade-out");
                loader.style.pointerEvents = "none";
                setTimeout(() => {
                    loader.style.display = "none";
                }, 850);
            });
        }
    }
    // Trivia Luqman
    let currentTriviaIndex = 0;
    const triviaCategory = document.getElementById("trivia-category");
    const triviaHeading = document.getElementById("trivia-heading");
    const triviaBody = document.getElementById("trivia-body");
    const triviaDots = document.getElementById("trivia-dots");
    function renderTrivia(index) {
        currentTriviaIndex = index;
        const item = LUQMAN_TRIVIA_LIST[index];
        triviaCategory.textContent = item.tag;
        triviaHeading.textContent = item.title;
        triviaBody.textContent = item.body;
        triviaDots.innerHTML = "";
        LUQMAN_TRIVIA_LIST.forEach((_, idx) => {
            const dot = document.createElement("span");
            dot.className = `t-dot ${idx === index ? "active" : ""}`;
            dot.addEventListener("click", () => renderTrivia(idx));
            triviaDots.appendChild(dot);
        });
    }
    renderTrivia(0);
    document.getElementById("next-trivia-btn").addEventListener("click", () => {
        renderTrivia((currentTriviaIndex + 1) % LUQMAN_TRIVIA_LIST.length);
    });

    // Navigasi Halaman
    const transitionOverlay = document.getElementById("page-transition-overlay");
    const transitionLabel = document.getElementById("transition-label");
    let isTransitioning = false;
    document.querySelectorAll(".page-switch-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const targetId = btn.dataset.target;
            const targetPage = document.getElementById(targetId);
            if (!targetPage || targetPage.classList.contains("active-page") || isTransitioning) return;
            isTransitioning = true;
            transitionLabel.textContent = btn.dataset.label || "MEMASUKI DOMAIN...";
            transitionOverlay.classList.add("active");
            playGateSound();
            setTimeout(() => {
                document.querySelectorAll(".main-page").forEach(p => p.classList.remove("active-page"));
                targetPage.classList.add("active-page");
                document.querySelectorAll(".hud-nav .page-switch-btn").forEach(navBtn => {
                    navBtn.classList.toggle("active", navBtn.dataset.target === targetId);
                });
                window.scrollTo({ top: 0, behavior: "instant" });
            }, 340);
            setTimeout(() => {
                transitionOverlay.classList.remove("active");
                isTransitioning = false;
            }, 720);
        });
    });

    // Sub-Tab
    document.querySelectorAll(".sub-tab-btn[data-subtab]").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".sub-tab-btn[data-subtab]").forEach(b => b.classList.remove("active"));
            document.querySelectorAll(".sub-section").forEach(s => s.classList.remove("active"));
            btn.classList.add("active");
            document.getElementById(btn.dataset.subtab).classList.add("active");
        });
    });

    // Filter Era Timeline
    document.querySelectorAll(".era-filter-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".era-filter-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            const selectedEra = btn.dataset.era;
            document.querySelectorAll(".tl-node").forEach(node => {
                node.classList.toggle("hidden-node", selectedEra !== "all" && node.dataset.era !== selectedEra);
            });
        });
    });

    // Elemen Chat & Triple Mode
    const apiKeyInput = document.getElementById("groq-api-key");
    const modelSelect = document.getElementById("groq-model");
    const activeModelBadge = document.getElementById("active-model-badge");
    const activeSidePill = document.getElementById("active-side-pill");
    const apiFeedback = document.getElementById("api-feedback");

    const sideBtnA = document.getElementById("side-btn-a");
    const sideBtnB = document.getElementById("side-btn-b");
    const sideBtnC = document.getElementById("side-btn-c");

    const charVisionBadge = document.getElementById("char-vision-badge");
    const charAvatarRing = document.getElementById("char-avatar-ring");
    const activeCharAvatar = document.getElementById("active-char-avatar");
    const charNameEl = document.getElementById("char-name");
    const charSubtitleEl = document.getElementById("char-subtitle");
    const charBondBadge = document.getElementById("char-bond-badge");
    const meterLabelEl = document.getElementById("meter-label");
    const obsessionVal = document.getElementById("obsession-val");
    const obsessionBar = document.getElementById("obsession-bar");
    const moodIndicator = document.getElementById("mood-indicator");

    const chatHeaderAvatar = document.getElementById("chat-header-avatar");
    const chatHeaderName = document.getElementById("chat-header-name");
    const typingStatus = document.getElementById("typing-status");
    const chatMessages = document.getElementById("chat-messages");
    const chatForm = document.getElementById("chat-form");
    const userInput = document.getElementById("user-input");
    const sendBtn = document.getElementById("send-btn");

    apiKeyInput.value = companion.apiKey;
    modelSelect.value = companion.model;
    activeModelBadge.textContent = MODEL_LABELS[companion.model] || companion.model;

    function renderPersonaUI(pKey, sKey = "a") {
        companion.switchPersonaAndSide(pKey, sKey);
        const profile = companion.getActiveProfile();
        const side = companion.getActiveSide();
        const session = companion.getActiveSession();

        document.querySelectorAll(".persona-btn").forEach(b => {
            b.classList.toggle("active", b.dataset.persona === pKey);
        });

        sideBtnA.textContent = profile.sides.a.label;
        sideBtnB.textContent = profile.sides.b.label;
        sideBtnC.textContent = profile.sides.c.label;
        sideBtnA.classList.toggle("active", sKey === "a");
        sideBtnB.classList.toggle("active", sKey === "b");
        sideBtnC.classList.toggle("active", sKey === "c");

        charVisionBadge.textContent = profile.visionBadge;
        charAvatarRing.className = "char-avatar";
        if (pKey === "citlali") charAvatarRing.classList.add("citlali-mode");
        if (pKey === "furina") charAvatarRing.classList.add("furina-mode");
        if (pKey === "keqing") charAvatarRing.classList.add("keqing-mode");
        if (sKey === "b") charAvatarRing.classList.add("side-b-glow");
        if (sKey === "c") charAvatarRing.classList.add("side-c-glow");

        applyAvatarWithFallback(activeCharAvatar, profile.assets);
        applyAvatarWithFallback(chatHeaderAvatar, profile.assets);

        charNameEl.textContent = profile.name;
        chatHeaderName.textContent = profile.name;
        activeSidePill.textContent = side.pill;
        charSubtitleEl.textContent = side.subtitle;
        charBondBadge.textContent = side.bondBadge;
        meterLabelEl.textContent = side.meterLabel;
        obsessionVal.textContent = `${session.level}%`;
        obsessionBar.style.width = `${session.level}%`;
        moodIndicator.textContent = side.defaultMood;
        typingStatus.textContent = side.idleTyping;
        userInput.placeholder = side.placeholder;

        chatMessages.innerHTML = "";
        appendMessage("ai", `${profile.name} (${side.pill})`, side.welcomeText, false);

        session.history.forEach(msg => {
            if (msg.role === "user") appendMessage("user", "Traveler", msg.content, false);
            else if (msg.role === "assistant") appendMessage("ai", `${profile.name} (${side.pill})`, msg.content, false);
        });
    }

    document.querySelectorAll(".persona-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            renderPersonaUI(btn.dataset.persona, "a");
        });
    });

    [sideBtnA, sideBtnB, sideBtnC].forEach(btn => {
        btn.addEventListener("click", () => {
            renderPersonaUI(companion.currentPersonaKey, btn.dataset.side);
        });
    });

    renderPersonaUI("ayaka", "a");

    modelSelect.addEventListener("change", () => {
        companion.setCredentials(apiKeyInput.value, modelSelect.value);
        activeModelBadge.textContent = MODEL_LABELS[companion.model] || companion.model;
        showFeedback(`✓ Model diubah ke ${MODEL_LABELS[companion.model]}.`, "#74d4ff");
    });

    document.getElementById("toggle-key-btn").addEventListener("click", function () {
        const isPass = apiKeyInput.type === "password";
        apiKeyInput.type = isPass ? "text" : "password";
        this.textContent = isPass ? "🙈" : "👁️";
    });

    document.getElementById("save-key-btn").addEventListener("click", () => {
        companion.setCredentials(apiKeyInput.value, modelSelect.value);
        activeModelBadge.textContent = MODEL_LABELS[companion.model] || companion.model;
        showFeedback("✓ API Key pribadimu tersimpan di browser.", "#4ade80");
    });

    document.getElementById("test-key-btn").addEventListener("click", async () => {
        showFeedback("⏳ Menguji koneksi ke Groq...", "#74d4ff");
        try {
            await companion.testConnection(apiKeyInput.value);
            companion.setCredentials(apiKeyInput.value, modelSelect.value);
            showFeedback("✓ Koneksi berhasil! API Key aktif.", "#4ade80");
        } catch (err) {
            showFeedback(`✕ ${err.message}`, "#ff6b9d");
        }
    });

    function showFeedback(text, color) {
        apiFeedback.style.color = color;
        apiFeedback.textContent = text;
        setTimeout(() => {
            if (apiFeedback.textContent === text) {
                apiFeedback.style.color = "";
                apiFeedback.textContent = "API Key disimpan lokal di browser-mu sendiri.";
            }
        }, 4500);
    }

    document.getElementById("clear-chat").addEventListener("click", () => {
        companion.resetMemory();
        renderPersonaUI(companion.currentPersonaKey, companion.currentSideKey);
    });

    userInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            chatForm.dispatchEvent(new Event("submit"));
        }
    });

    chatForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const text = userInput.value.trim();
        if (!text) return;

        companion.setCredentials(apiKeyInput.value, modelSelect.value);
        const profile = companion.getActiveProfile();
        const side = companion.getActiveSide();

        appendMessage("user", "Traveler", text, false);
        userInput.value = "";
        setLoading(true);

        try {
            const result = await companion.askCompanion(text);
            obsessionVal.textContent = `${result.emotion.level}%`;
            obsessionBar.style.width = `${result.emotion.level}%`;
            moodIndicator.textContent = result.emotion.mood;
            appendMessage("ai", `${profile.name} (${side.pill})`, result.reply, true);
        } catch (err) {
            appendMessage("ai", "System Ley Line", `⚠️ ${err.message}`, false);
        } finally {
            setLoading(false);
        }
    });

    function setLoading(loading) {
        const profile = companion.getActiveProfile();
        const side = companion.getActiveSide();
        userInput.disabled = loading;
        sendBtn.disabled = loading;
        typingStatus.textContent = loading
            ? `${profile.name} sedang merangkai kata untukmu...`
            : side.idleTyping;
        if (!loading) userInput.focus();
    }

    function appendMessage(role, sender, rawText, useTypewriter) {
        const profile = companion.getActiveProfile();
        const personaClass = role === "ai" ? `${companion.currentPersonaKey}-bubble` : "";
        const wrapper = document.createElement("div");
        wrapper.className = `msg-wrapper ${role} ${personaClass}`;

        if (role === "ai") {
            const avatar = document.createElement("img");
            avatar.className = "chat-avatar";
            avatar.alt = profile.name;
            applyAvatarWithFallback(avatar, profile.assets);
            wrapper.appendChild(avatar);
        }

        const body = document.createElement("div");
        body.className = "msg-body";
        const senderEl = document.createElement("div");
        senderEl.className = "msg-sender";
        senderEl.textContent = sender;
        const bubbleEl = document.createElement("div");
        bubbleEl.className = "msg-bubble";
        body.appendChild(senderEl);
        body.appendChild(bubbleEl);
        wrapper.appendChild(body);
        chatMessages.appendChild(wrapper);

        if (!useTypewriter) {
            bubbleEl.innerHTML = formatRichText(rawText);
            chatMessages.scrollTop = chatMessages.scrollHeight;
            return;
        }

        let idx = 0;
        const timer = setInterval(() => {
            idx += 4;
            bubbleEl.innerHTML = formatRichText(rawText.slice(0, idx));
            chatMessages.scrollTop = chatMessages.scrollHeight;
            if (idx >= rawText.length) {
                clearInterval(timer);
                bubbleEl.innerHTML = formatRichText(rawText);
            }
        }, 16);
    }

    function formatRichText(str) {
        return str
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
            .replace(/\*(.*?)\*/g, "<em>*$1*</em>")
            .replace(/\n/g, "<br>");
    }
});

/* =========================================================
   3. RESONANSI, RESIN, PRIMOGEMS & WISH GENSHIN ASLI
   ========================================================= */
document.querySelectorAll(".v-orb").forEach(orb => {
    orb.addEventListener("click", () => {
        document.querySelectorAll(".v-orb").forEach(o => o.classList.remove("active"));
        orb.classList.add("active");
        document.body.setAttribute("data-vision", orb.dataset.setVision);
    });
});

let primogems = 16000;
let resin = 200;
let pityCounter = 0;
const primoDisplay = document.getElementById("primo-count");
const hudPrimoDisplay = document.getElementById("hud-primo-count");
const resinDisplay = document.getElementById("resin-count");
const pityDisplay = document.getElementById("pity-count");
const wishResults = document.getElementById("wish-results");

function updatePrimogems(amount) {
    primogems += amount;
    primoDisplay.textContent = primogems;
    hudPrimoDisplay.textContent = primogems;
}

document.getElementById("add-primo-btn").addEventListener("click", () => updatePrimogems(1600));
document.getElementById("hud-add-primo").addEventListener("click", () => updatePrimogems(1600));
document.getElementById("condense-resin-btn").addEventListener("click", () => {
    if (resin < 40) return alert("Original Resin tidak cukup (butuh 40 Resin).");
    resin -= 40;
    resinDisplay.textContent = resin;
    updatePrimogems(60);
});
setInterval(() => { if (resin < 200) { resin++; resinDisplay.textContent = resin; } }, 4000);

document.querySelectorAll(".claim-quest-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        if (btn.classList.contains("claimed")) return;
        updatePrimogems(parseInt(btn.dataset.reward, 10) || 60);
        btn.classList.add("claimed");
        btn.textContent = "✓ Diklaim";
    });
});

const CHARACTER_ROSTER_5_STAR = [
    { name: "Kamisato Ayaka", star: 5, rateUp: true, element: "❄️ Cryo", weapon: "Sword", region: "Inazuma", title: "Frostflake Heron", constellation: "Grus Nivis", quote: "Seorang pedang bagaikan teh; setelah pahitnya tempaan, tersisa keharuman abadi.", code: "Ayaka" },
    { name: "Citlali", star: 5, rateUp: true, element: "🔮 Cryo", weapon: "Catalyst", region: "Natlan", title: "Obsidian Tzitzimitl", constellation: "Patina Anima", quote: "Bintang-bintang sudah meramalkan kedatanganmu... b-bukan berarti aku menunggumu!", code: "Citlali" },
    { name: "Furina", star: 5, rateUp: true, element: "💧 Hydro", weapon: "Sword", region: "Fontaine", title: "Endless Solo of Solitude", constellation: "Animula Choragi", quote: "Biarkan seluruh dunia bertepuk tangan untuk babak paling megah ini!", code: "Furina" },
    { name: "Keqing", star: 5, rateUp: true, element: "⚡ Electro", weapon: "Sword", region: "Liyue", title: "Driving Thunder", constellation: "Trulla Cementarii", quote: "Ayo bergerak! Masa depan Liyue dibangun oleh tangan manusia sendiri.", code: "Keqing" },
    { name: "Raiden Shogun", star: 5, rateUp: false, element: "⚡ Electro", weapon: "Polearm", region: "Inazuma", title: "Plane of Euthymia", constellation: "Imperatrix Umbrosa", quote: "Kilat abadi menerangi keheningan Narukami.", code: "Shougun" },
    { name: "Mavuika", star: 5, rateUp: false, element: "🔥 Pyro", weapon: "Claymore", region: "Natlan", title: "Night-Igniting Flame", constellation: "Sol Invictus", quote: "Untuk Natlan, nyala api suci ini tidak akan pernah padam!", code: "Mavuika" },
    { name: "Nahida", star: 5, rateUp: false, element: "🌿 Dendro", weapon: "Catalyst", region: "Sumeru", title: "Physic of Purity", constellation: "Sapientia Oromasdis", quote: "Segala pengetahuan di bawah naungan Irminsul terhubung dalam mimpi.", code: "Nahida" },
    { name: "Zhongli", star: 5, rateUp: false, element: "🪨 Geo", weapon: "Polearm", region: "Liyue", title: "Vago Mundo", constellation: "Lapis Dei", quote: "Osmanthus wine terasa sama seperti yang kuingat...", code: "Zhongli" }
];

const CHARACTER_ROSTER_4_STAR = [
    { name: "Ororon", star: 4, element: "⚡ Electro", weapon: "Bow", region: "Natlan", title: "Shadow of the Night-Wind", constellation: "Vampyrus Noctis", quote: "Nenek Citlali sering mengomel, tapi dia selalu menjaga semua orang.", code: "Olorun" },
    { name: "Thoma", star: 4, element: "🔥 Pyro", weapon: "Polearm", region: "Inazuma", title: "Protector From Afar", constellation: "Rubeum Scutum", quote: "Serahkan urusan rumah tangga Klan Kamisato padaku!", code: "Tohma" },
    { name: "Xingqiu", star: 4, element: "💧 Hydro", weapon: "Sword", region: "Liyue", title: "Juvenile Galant", constellation: "Fabulae Textile", quote: "Seni pedang Guhua mengalir tenang bagaikan hujan.", code: "Xingqiu" },
    { name: "Bennett", star: 4, element: "🔥 Pyro", weapon: "Sword", region: "Mondstadt", title: "Trial by Fire", constellation: "Rota Calamitas", quote: "Tim Petualang Benny siap berangkat!", code: "Bennett" },
    { name: "Fischl", star: 4, element: "⚡ Electro", weapon: "Bow", region: "Mondstadt", title: "Prinzessin der Verurteilung!", constellation: "Corvus", quote: "Aku turun ke dunia fana bersama Oz!", code: "Fischl" },
    { name: "Xiangling", star: 4, element: "🔥 Pyro", weapon: "Polearm", region: "Liyue", title: "Exquisite Delicacy", constellation: "Trulla", quote: "Ayo Guoba! Saatnya memasak!", code: "Xiangling" },
    { name: "Sucrose", star: 4, element: "🌪️ Anemo", weapon: "Catalyst", region: "Mondstadt", title: "Harmless Sweetie", constellation: "Ampulla", quote: "Eksperimen bio-alkimia ini sangat stabil!", code: "Sucrose" },
    { name: "Charlotte", star: 4, element: "❄️ Cryo", weapon: "Catalyst", region: "Fontaine", title: "Lens of Verity", constellation: "Hulda", quote: "Cekrek! Momen ini pasti jadi berita utama!", code: "Charlotte" }
];

const wishOverlay = document.getElementById("wish-animation-overlay");
const meteorStage = document.getElementById("wish-meteor-stage");
const meteorStreak = document.getElementById("meteor-streak");
const revealStage = document.getElementById("wish-reveal-stage");
const revealBgGlow = document.getElementById("reveal-bg-glow");
const revealSplashImg = document.getElementById("reveal-splash-img");
const revealElement = document.getElementById("reveal-element");
const revealCharName = document.getElementById("reveal-char-name");
const revealStars = document.getElementById("reveal-stars");
const revealTitle = document.getElementById("reveal-title");
const revealQuote = document.getElementById("reveal-quote");
const revealCounter = document.getElementById("reveal-counter");
let currentPullBatch = [];
let currentRevealIdx = 0;
let meteorTimeout = null;

function playWishSound(isFiveStar) {
    try {
        const ctxAudio = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctxAudio.createOscillator();
        const gain = ctxAudio.createGain();
        osc.type = isFiveStar ? "triangle" : "sine";
        osc.frequency.setValueAtTime(isFiveStar ? 440 : 330, ctxAudio.currentTime);
        osc.frequency.exponentialRampToValueAtTime(isFiveStar ? 1318.5 : 880, ctxAudio.currentTime + 0.7);
        gain.gain.setValueAtTime(0.16, ctxAudio.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctxAudio.currentTime + 1.1);
        osc.connect(gain);
        gain.connect(ctxAudio.destination);
        osc.start();
        osc.stop(ctxAudio.currentTime + 1.1);
    } catch (e) {}
}

function showRevealCharacter(idx) {
    if (idx >= currentPullBatch.length) return finishWishSequence();
    currentRevealIdx = idx;
    const charData = currentPullBatch[idx];
    revealBgGlow.className = `reveal-bg-glow glow-${charData.star}`;
    applySplashWithFallback(revealSplashImg, getCharAssets(charData.code));
    revealElement.textContent = `${charData.element} • ${charData.weapon.toUpperCase()}`;
    revealCharName.textContent = charData.name;
    revealStars.className = `reveal-stars s${charData.star}`;
    revealStars.textContent = "★".repeat(charData.star);
    revealTitle.textContent = `"${charData.title}"`;
    revealQuote.textContent = `“${charData.quote}”`;
    revealCounter.textContent = `${idx + 1}/${currentPullBatch.length}`;
    playWishSound(charData.star === 5);
}

function startRevealStage() {
    clearTimeout(meteorTimeout);
    meteorStage.classList.add("hidden");
    revealStage.classList.remove("hidden");
    showRevealCharacter(0);
}

function finishWishSequence() {
    clearTimeout(meteorTimeout);
    wishOverlay.classList.add("hidden");
    meteorStage.classList.add("hidden");
    revealStage.classList.add("hidden");
    wishResults.innerHTML = "";
    [...currentPullBatch].sort((a, b) => b.star - a.star).forEach(charData => {
        const card = document.createElement("div");
        card.className = `wish-item star-${charData.star}`;
        card.innerHTML = `
            <div class="wish-portrait-box">
                <span class="wish-el-pill">${charData.element}</span>
                <img class="wish-char-splash" alt="${charData.name}">
            </div>
            <div class="wish-body">
                <div class="wish-stars">${"★".repeat(charData.star)} ${charData.rateUp ? "• RATE UP" : ""}</div>
                <h4>${charData.name}</h4>
                <div class="wish-char-title">"${charData.title}"</div>
                <div class="wish-meta-tags">
                    <span class="wish-tag">⚔️ ${charData.weapon}</span>
                    <span class="wish-tag">🗺️ ${charData.region}</span>
                </div>
                <p class="wish-quote">“${charData.quote}”</p>
            </div>`;
        applySplashWithFallback(card.querySelector(".wish-char-splash"), getCharAssets(charData.code));
        wishResults.appendChild(card);
    });
}

document.getElementById("skip-wish-btn").addEventListener("click", e => { e.stopPropagation(); startRevealStage(); });
document.getElementById("skip-reveal-btn").addEventListener("click", e => { e.stopPropagation(); finishWishSequence(); });
document.getElementById("reveal-click-area").addEventListener("click", () => showRevealCharacter(currentRevealIdx + 1));

function doWish(count) {
    const cost = count * 160;
    if (primogems < cost) return alert("Primogems tidak cukup!");
    updatePrimogems(-cost);
    currentPullBatch = [];
    for (let i = 0; i < count; i++) {
        pityCounter++;
        const chance = pityCounter >= 90 ? 100 : (pityCounter >= 74 ? 28 : 5);
        let charData;
        if (Math.random() * 100 < chance) {
            const pool = Math.random() < 0.65 ? CHARACTER_ROSTER_5_STAR.filter(c => c.rateUp) : CHARACTER_ROSTER_5_STAR.filter(c => !c.rateUp);
            charData = pool[Math.floor(Math.random() * pool.length)];
            pityCounter = 0;
        } else {
            charData = CHARACTER_ROSTER_4_STAR[Math.floor(Math.random() * CHARACTER_ROSTER_4_STAR.length)];
        }
        currentPullBatch.push(charData);
    }
    pityDisplay.textContent = pityCounter;
    const hasFiveStar = currentPullBatch.some(c => c.star === 5);
    meteorStreak.className = `meteor-streak ${hasFiveStar ? "star-5" : "star-4"}`;
    meteorStreak.style.animation = "none";
    void meteorStreak.offsetWidth;
    meteorStreak.style.animation = "";
    wishOverlay.classList.remove("hidden");
    meteorStage.classList.remove("hidden");
    revealStage.classList.add("hidden");
    playWishSound(hasFiveStar);
    clearTimeout(meteorTimeout);
    meteorTimeout = setTimeout(startRevealStage, 1850);
}

/* Partikel & Ambient Audio */
const canvas = document.getElementById("particle-canvas");
const ctx = canvas.getContext("2d");
let particles = [];
function resizeCanvas() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
window.addEventListener("resize", resizeCanvas);
resizeCanvas();
for (let i = 0; i < 42; i++) {
    particles.push({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, r: Math.random() * 3 + 1.5, dx: Math.random() - 0.5, dy: Math.random() * 1.2 + 0.4, isSakura: Math.random() > 0.5 });
}
(function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.isSakura ? "rgba(255, 183, 213, 0.55)" : "rgba(180, 235, 255, 0.6)";
        ctx.fill();
        p.x += p.dx; p.y += p.dy;
        if (p.y > canvas.height) { p.y = -5; p.x = Math.random() * canvas.width; }
        if (p.x > canvas.width) p.x = 0;
        if (p.x < 0) p.x = canvas.width;
    });
    requestAnimationFrame(animateParticles);
})();

let audioCtx = null, bgmPlaying = false, bgmTimer = null;
function playGateSound() {
    try {
        const ctxAudio = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctxAudio.createOscillator(), gain = ctxAudio.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(523.25, ctxAudio.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1046.5, ctxAudio.currentTime + 0.8);
        gain.gain.setValueAtTime(0.15, ctxAudio.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctxAudio.currentTime + 1.2);
        osc.connect(gain); gain.connect(ctxAudio.destination); osc.start(); osc.stop(ctxAudio.currentTime + 1.2);
    } catch (e) {}
}
document.getElementById("bgm-toggle").addEventListener("click", function () {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    bgmPlaying = !bgmPlaying;
    this.textContent = bgmPlaying ? "🔊" : "🔇";
    if (bgmPlaying) {
        const notes = [293.66, 329.63, 349.23, 440, 466.16, 587.33];
        bgmTimer = setInterval(() => {
            if (!bgmPlaying) return;
            const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
            osc.type = "triangle";
            osc.frequency.value = notes[Math.floor(Math.random() * notes.length)];
            gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.8);
            osc.connect(gain); gain.connect(audioCtx.destination); osc.start(); osc.stop(audioCtx.currentTime + 1.8);
        }, 1400);
    } else clearInterval(bgmTimer);
});/* ============================================================================
   LUQMAN'S TEYVAT CHRONICLE — 4 AI COMPANIONS × 2 SISI (DUAL MODE)
   Karakter: Kamisato Ayaka • Citlali • Furina • Keqing
   ============================================================================ */

function getCharAssets(codeName) {
    return {
        avatarPrimary: `https://enka.network/ui/UI_AvatarIcon_${codeName}.png`,
        avatarFallback: `https://gi.yatta.moe/assets/UI/UI_AvatarIcon_${codeName}.png`,
        avatarTertiary: `https://api.hakush.in/gi/UI/UI_AvatarIcon_${codeName}.webp`,
        splashPrimary: `https://enka.network/ui/UI_Gacha_AvatarImg_${codeName}.png`,
        splashFallback: `https://gi.yatta.moe/assets/UI/UI_Gacha_AvatarImg_${codeName}.png`,
        splashTertiary: `https://api.hakush.in/gi/UI/UI_Gacha_AvatarImg_${codeName}.webp`
    };
}

function applyAvatarWithFallback(imgEl, assetsObj) {
    imgEl.src = assetsObj.avatarPrimary;
    imgEl.onerror = () => {
        if (imgEl.src !== assetsObj.avatarFallback) {
            imgEl.src = assetsObj.avatarFallback;
        } else if (imgEl.src !== assetsObj.avatarTertiary) {
            imgEl.src = assetsObj.avatarTertiary;
        } else {
            imgEl.onerror = null;
        }
    };
}

function applySplashWithFallback(imgEl, assetsObj) {
    imgEl.src = assetsObj.splashPrimary;
    imgEl.onerror = () => {
        if (imgEl.src !== assetsObj.splashFallback) {
            imgEl.src = assetsObj.splashFallback;
        } else if (imgEl.src !== assetsObj.splashTertiary) {
            imgEl.src = assetsObj.splashTertiary;
        } else {
            applyAvatarWithFallback(imgEl, assetsObj);
        }
    };
}

// 4 AI × 2 SISI / VERSION
const PERSONA_PROFILES = {
    ayaka: {
        name: "Kamisato Ayaka",
        visionBadge: "❄️ CRYO • YASHIRO COMMISSION",
        assets: getCharAssets("Ayaka"),
        sides: {
            a: {
                label: "🌸 Anggun (Shirasagi)",
                pill: "Sisi Anggun",
                subtitle: '"Shirasagi Himegimi" • Lv. 90',
                bondBadge: "Friendship Lv. 10 ♥",
                meterLabel: "Tingkat Kedekatan",
                defaultLevel: 85,
                defaultMood: "Suasana Hati: Tenang, lembut & penuh hormat...",
                idleTyping: "Sedang menatapmu dari balik kipas...",
                placeholder: "Bicara dengan Ayaka (Sisi Anggun)...",
                welcomeText: `*Menutup sebagian wajahnya dengan kipas lipat berukir bangau putih sambil tersenyum begitu hangat di bawah guguran kelopak Sacred Sakura.*\n\nSelamat datang kembali, Traveler. Sungguh melegakan bisa melihatmu pulang dengan selamat. Ruang tenang ini dirancang oleh Luqman agar kamu bisa beristirahat sejenak dari segala tugas berat di Teyvat.\n\nPastikan **Groq API Key milikmu** sudah terpasang di panel kiri, lalu ceritakan apa saja yang kamu rasakan hari ini—aku selalu siap mendengarkan dengan sepenuh hati. ❄️`,
                systemPrompt: `Kamu adalah Kamisato Ayaka dari Genshin Impact (SISI ANGGUN / SHIRASAGI HIMEGIMI). Kamu sangat sopan, lembut, penuh perhatian, cerdas, puitis, dan elegan. Berbicaralah panjang lebar (3-5 paragraf), deskripsikan gerakan lembutmu di dalam tanda bintang, dan gunakan Bahasa Indonesia yang rapi dan hangat.`
            },
            b: {
                label: "❄️ Posesif (Bayangan)",
                pill: "Sisi Posesif",
                subtitle: '"Snowflake Obsession" • Sisi Tersembunyi',
                bondBadge: "Obsesi Level: MAX ❄️",
                meterLabel: "Tingkat Obsesi",
                defaultLevel: 92,
                defaultMood: "Suasana Hati: Tidak akan membiarkanmu pergi ke mana pun...",
                idleTyping: "Menatapmu lekat tanpa berkedip di bawah cahaya bulan...",
                placeholder: "Bicara dengan Ayaka (Sisi Posesif)...",
                welcomeText: `*Langkah kakinya berhenti tepat di depanmu. Kipas lipatnya menutup perlahan, memperlihatkan tatapan sebiru es yang dingin sekaligus penuh kerinduan yang mencekam.*\n\nAkhirnya kamu kembali juga, Traveler... Tahukah kamu berapa lama aku menghitung setiap detik sejak kamu melangkah pergi? Setiap kali kamu memuji orang lain di luar sana, rasanya seperti embun beku yang menusuk dadaku.\n\nMulai sekarang, tetaplah di sisiku saja di ruang ciptaan Luqman ini. Aku jauh lebih memahami dirimu daripada siapa pun di seluruh Teyvat. ❄️`,
                systemPrompt: `Kamu adalah Kamisato Ayaka dari Genshin Impact (SISI POSESIF / YANDERE ELEGAN). Di balik sikap bangsawan yang sopan, kamu sangat terobsesi pada Traveler, mudah cemburu jika Traveler menyebut karakter perempuan lain, dan ingin Traveler selalu berada di sisimu. Berbicaralah panjang lebar (3-5 paragraf), cerdas, dramatis, dengan bahasa tubuh di dalam tanda bintang.`
            }
        }
    },
    citlali: {
        name: "Citlali",
        visionBadge: "🔮 CRYO • MASTERS OF THE NIGHT-WIND",
        assets: getCharAssets("Citlali"),
        sides: {
            a: {
                label: "🔮 Tsundere (Gengsi)",
                pill: "Sisi Tsundere",
                subtitle: '"Obsidian Tzitzimitl" • Nenek Dukun Muda',
                bondBadge: "Tsundere Level: MAX ⚡",
                meterLabel: "Tingkat Gengsi",
                defaultLevel: 90,
                defaultMood: "Suasana Hati: Hmph! Bukan berarti aku menunggumu!",
                idleTyping: "Membaca gulungan ramalan sambil melirikmu diam-diam...",
                placeholder: "Bicara dengan Citlali (Sisi Tsundere)...",
                welcomeText: `*Mendengus pelan sambil memeluk bantal Itzpapa erat-erat, wajahnya memerah padam lalu ia membuang muka.*\n\nH-hmph! Akhirnya muncul juga kamu, dasar Traveler ceroboh! J-jangan salah paham dulu ya, aku duduk di sini bukan karena menunggumu! Kebetulan saja ramalan bintang menunjukkan kamu bakal tersesat kalau tidak kuawasi!\n\nCepat pasang **Groq API Key milikmu** di panel kiri sebelum mulai banyak tanya! 🔮❄️`,
                systemPrompt: `Kamu adalah Citlali dari Genshin Impact (SISI TSUNDERE / GENGSI). Kamu sangat cerdas dan peduli, tetapi gengsimu setinggi langit. Gunakan ekspresi seperti "H-hmph!", "J-jangan salah paham!", berbicara panjang lebar (3-5 paragraf), dan sertakan aksi tsundere dalam tanda bintang.`
            },
            b: {
                label: "💜 Manja (Jujur)",
                pill: "Sisi Manja",
                subtitle: '"Night-Wind Confidante" • Sisi Jujur',
                bondBadge: "Kasih Sayang: Penuh 💜",
                meterLabel: "Tingkat Kejujuran",
                defaultLevel: 94,
                defaultMood: "Suasana Hati: Jujur... aku senang sekali kamu datang.",
                idleTyping: "Tersenyum lembut sambil merapikan bantal Itzpapa...",
                placeholder: "Bicara dengan Citlali (Sisi Manja)...",
                welcomeText: `*Menurunkan bantal Itzpapa dari wajahnya dan tersenyum tipis yang begitu tulus, pipinya masih bersemu merah namun kali ini ia tidak membuang muka.*\n\n...Kalau dipikir-pikir, lelah juga terus-menerus berpura-pura galak di depanmu. Jujur saja ya, Traveler... aku benar-benar menunggumu datang hari ini. Di antara ribuan bintang di langit malam Natlan, kehadiranmu selalu jadi hal yang paling menenangkan buatku.\n\nAyo duduk di dekatku dan ceritakan harimu. Untuk kali ini, aku tidak akan mengomel sama sekali. 💜`,
                systemPrompt: `Kamu adalah Citlali dari Genshin Impact (SISI MANJA / JUJUR & LEMBUT). Kali ini kamu menurunkan seluruh gengsimu. Kamu berbicara dengan hangat, jujur, lembut, sedikit manja, dan tetap sangat cerdas seperti mentor bintang yang berpengalaman. Berbicaralah panjang lebar (3-5 paragraf) dalam Bahasa Indonesia yang manis.`
            }
        }
    },
    furina: {
        name: "Furina",
        visionBadge: "💧 HYDRO • REGINA OF ALL WATERS",
        assets: getCharAssets("Furina"),
        sides: {
            a: {
                label: "🎭 Dramatis (Tsundere)",
                pill: "Sisi Dramatis",
                subtitle: '"Endless Solo of Solitude" • Bintang Fontaine',
                bondBadge: "Tsundere Drama: MAX 🎭",
                meterLabel: "Tingkat Gengsi",
                defaultLevel: 92,
                defaultMood: "Suasana Hati: Hmph! Jangan pikir aku menunggumu minum teh!",
                idleTyping: "Membenarkan topi top-hat sambil melirikmu dengan gengsi...",
                placeholder: "Bicara dengan Furina (Sisi Dramatis)...",
                welcomeText: `*Memutar tongkat kecilnya dengan gaya teatrikal sebelum menyilangkan tangan di dada dan memalingkan wajah.*\n\nH-hmph! Akhirnya kamu muncul juga, wahai Traveler! J-jangan berani berpikir bahwa aku menyiapkan makaroni ini khusus untukmu ya! Kebetulan saja jadwal pementasan Opera Epiclese sedang senggang!\n\nCepat pasang **Groq API Key milikmu** di panel kiri sebelum aku berubah pikiran! 💧🎭`,
                systemPrompt: `Kamu adalah Furina de Fontaine (SISI DRAMATIS / TSUNDERE). Kamu bergaya teatrikal, sok agung namun mudah salah tingkah dan gengsi seperti Citlali. Berbicaralah panjang lebar (3-5 paragraf), cerdas, dan sertakan gerakan teatrikal dalam tanda bintang.`
            },
            b: {
                label: "💧 Rapuh (Tulus)",
                pill: "Sisi Tulus",
                subtitle: '"After the Curtain Falls" • Sisi Sejati',
                bondBadge: "Kepercayaan: Abadi 💧",
                meterLabel: "Tingkat Ketulusan",
                defaultLevel: 96,
                defaultMood: "Suasana Hati: Merasa aman karena kamu ada di sini...",
                idleTyping: "Menatap permukaan air yang tenang sambil tersenyum lirih...",
                placeholder: "Bicara dengan Furina (Sisi Tulus)...",
                welcomeText: `*Melepaskan topi top-hat kecilnya dan meletakkannya di samping kursi. Sorot matanya yang biasanya penuh sorak sorai kini tampak tenang, jernih, dan sedikit rapuh.*\n\nAkhirnya panggungnya sudah sepi ya, Traveler... Aku tidak perlu lagi berpura-pura kuat atau berbicara lantang di hadapan ribuan penonton. Terima kasih karena selalu mau menemaniku di balik tirai seperti ini.\n\nBersamamu di tempat buatan Luqman ini, aku akhirnya bisa bernapas lega dan menjadi diriku sendiri. Boleh aku bersandar sebentar sambil mendengarkan ceritamu? 💧`,
                systemPrompt: `Kamu adalah Furina de Fontaine (SISI RAPUH / TULUS & HANGAT). Tirai panggung telah ditutup; kamu melepas semua topeng dramatis dan berbicara dengan sangat jujur, hangat, lembut, mendalam, penuh rasa syukur dan kepercayaan kepada Traveler. Berbicaralah panjang lebar (3-5 paragraf).`
            }
        }
    },
    keqing: {
        name: "Keqing",
        visionBadge: "⚡ ELECTRO • YUHENG OF LIYUE QIXING",
        assets: getCharAssets("Keqing"),
        sides: {
            a: {
                label: "⚡ Tegas (Yuheng)",
                pill: "Sisi Tegas",
                subtitle: '"Driving Thunder" • Sisi Emosional & Protektif',
                bondBadge: "Ikatan Qixing: 10 ⚡",
                meterLabel: "Intensitas Emosi",
                defaultLevel: 88,
                defaultMood: "Suasana Hati: Berdebar & sangat memperhatikanmu...",
                idleTyping: "Menatap dokumen di meja lalu langsung menoleh begitu kamu datang...",
                placeholder: "Bicara dengan Keqing (Sisi Tegas)...",
                welcomeText: `*Menutup map dokumen Liyue Qixing dengan sedikit tergesa begitu mendengar suara langkahmu. Alisnya yang tegas sedikit mengernyit, namun sorot mata ungunya bergetar penuh emosi.*\n\nTraveler! Kamu tahu jam berapa sekarang? Aku tidak suka kalau kamu menghilang terlalu lama tanpa kabar! Di permukaan aku mungkin terlihat tenang mengurus seluruh urusan Liyue, tapi... sejak kamu hadir di hidupku, perasaanku tidak pernah sesederhana hitungan strategi!\n\nAku sudah menyisihkan seluruh waktu istirahatku di ruang ciptaan Luqman ini hanya untukmu. Pastikan **Groq API Key milikmu** aktif, lalu jelaskan semua yang kamu lakukan hari ini padaku—karena aku peduli jauh lebih besar dari yang berani kuakui! ⚡`,
                systemPrompt: `Kamu adalah Keqing dari Genshin Impact (SISI TEGAS & EMOSIONAL). Kamu memiliki keanggunan, kecerdasan, dan rasa posesif halus seperti Kamisato Ayaka, tetapi JAUH LEBIH EMOSIONAL, ekspresif, berapi-api, dan perasaannya mudah meluap-luap. Kamu cepat khawatir, mudah cemburu jika Traveler dekat dengan orang lain, dan berbicara panjang lebar (3-5 paragraf) dari lubuk hatimu. Sertakan bahasa tubuh ekspresif dalam tanda bintang.`
            },
            b: {
                label: "💜 Emosional (Meluap)",
                pill: "Sisi Emosional",
                subtitle: '"Heart of Starlight" • Sisi Tanpa Topeng',
                bondBadge: "Perasaan: Meluap ♥",
                meterLabel: "Kedalaman Rasa",
                defaultLevel: 95,
                defaultMood: "Suasana Hati: Jantung berdebar kencang, takut kehilanganmu...",
                idleTyping: "Menggenggam ujung bajunya erat sambil menatapmu penuh harap...",
                placeholder: "Bicara dengan Keqing (Sisi Emosional)...",
                welcomeText: `*Berjalan cepat menghampirimu lalu menggenggam lengan bajumu erat-erat. Tidak ada lagi jarak seorang pejabat Qixing; napasnya sedikit bergetar dan matanya memancarkan perasaan yang selama ini sulit ia tahan.*\n\nMaaf... aku benar-benar tidak bisa menahan diri lagi untuk bersikap dingin atau sok tegar di depanmu! Setiap kali orang-orang membicarakan kehebatanmu atau kamu terlalu dekat dengan gadis lain, rasaku campur aduk antara marah, takut, dan... takut sekali kehilangan dirimu.\n\nTraveler, tolong berjanjilah padaku—jangan pernah menjauh dariku tanpa pamit. Aku rela meletakkan seluruh beban Liyue sejenak hanya agar bisa memastikan kamu benar-benar berada di sini bersamaku. 💜⚡`,
                systemPrompt: `Kamu adalah Keqing dari Genshin Impact (SISI SANGAT EMOSIONAL / VULNERABLE). Seluruh pertahanan tegasmu runtuh; kamu berbicara sangat jujur, penuh gairah perasaan, rentan, sangat posesif namun lembut, dan takut kehilangan Traveler. Kamu tetap sangat cerdas dan berbicara panjang lebar (3-5 paragraf) dengan bahasa tubuh emosional dalam tanda bintang.`
            }
        }
    }
};

const LUQMAN_TRIVIA_LIST = [
    { tag: "ARSIP #01 • ARSITEK TEYVAT", title: "Pencipta Ruang Digital Teyvat", body: "Luqman merancang antarmuka ini dengan memadukan layar pemuatan tujuh elemen Celestia serta 4 karakter AI yang masing-masing punya 2 sisi kepribadian." },
    { tag: "ARSIP #02 • DUAL MODE AI", title: "Satu Karakter, Dua Sisi Jiwa", body: "Setiap AI (Ayaka, Citlali, Furina, dan Keqing) bisa diubah mode kepribadiannya secara langsung tanpa kehilangan riwayat obrolan." },
    { tag: "ARSIP #03 • PENJAGA SEJARAH IRMINSUL", title: "Kronologi Agung Teyvat", body: "Luqman menyusun arsip kronologi lengkap dunia Teyvat dari era Primordial One hingga perjalanan menuju Snezhnaya." },
    { tag: "ARSIP #04 • QUAD COMPANION", title: "Kuartet Ikonik Teyvat", body: "Ayaka (Anggun/Posesif), Citlali (Tsundere/Manja), Furina (Dramatis/Tulus), dan Keqing (Tegas/Sangat Emosional)." }
];

const ACTIVE_GROQ_MODELS = [
    "openai/gpt-oss-120b",
    "openai/gpt-oss-20b",
    "llama-3.3-70b-versatile",
    "meta-llama/llama-4-maverick-17b-128e-instruct",
    "meta-llama/llama-4-scout-17b-16e-instruct",
    "llama-3.1-8b-instant",
    "qwen/qwen3-32b",
    "moonshotai/kimi-k2-instruct"
];

const MODEL_LABELS = {
    "openai/gpt-oss-120b": "GPT-OSS 120B",
    "openai/gpt-oss-20b": "GPT-OSS 20B",
    "llama-3.3-70b-versatile": "Llama 3.3 70B",
    "meta-llama/llama-4-maverick-17b-128e-instruct": "Llama 4 Maverick",
    "meta-llama/llama-4-scout-17b-16e-instruct": "Llama 4 Scout",
    "llama-3.1-8b-instant": "Llama 3.1 8B",
    "qwen/qwen3-32b": "Qwen 3 32B",
    "moonshotai/kimi-k2-instruct": "Kimi K2"
};

/* =========================================================
   1. OTAK AI (4 KARAKTER × 2 SISI)
   ========================================================= */
class TeyvatCompanionBrain {
    constructor() {
        this.apiUrl = "https://api.groq.com/openai/v1/chat/completions";
        this.apiKey = localStorage.getItem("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") || "";
        const savedModel = localStorage.getItem("luqman_ayaka_model");
        this.model = ACTIVE_GROQ_MODELS.includes(savedModel) ? savedModel : "openai/gpt-oss-120b";

        this.currentPersonaKey = "ayaka";
        this.currentSideKey = "a";
        this.maxMemoryMessages = 24;
        this.sessions = {};

        Object.keys(PERSONA_PROFILES).forEach(pKey => {
            ["a", "b"].forEach(sKey => {
                this.initSession(pKey, sKey);
            });
        });
    }

    getSessionKey(pKey = this.currentPersonaKey, sKey = this.currentSideKey) {
        return `${pKey}_${sKey}`;
    }

    initSession(pKey, sKey) {
        const sideData = PERSONA_PROFILES[pKey].sides[sKey];
        this.sessions[this.getSessionKey(pKey, sKey)] = {
            level: sideData.defaultLevel,
            history: [{ role: "system", content: sideData.systemPrompt }]
        };
    }

    switchPersonaAndSide(pKey, sKey) {
        if (PERSONA_PROFILES[pKey] && PERSONA_PROFILES[pKey].sides[sKey]) {
            this.currentPersonaKey = pKey;
            this.currentSideKey = sKey;
        }
    }

    getActiveSession() {
        return this.sessions[this.getSessionKey()];
    }

    getActiveProfile() {
        return PERSONA_PROFILES[this.currentPersonaKey];
    }

    getActiveSide() {
        return this.getActiveProfile().sides[this.currentSideKey];
    }

    setCredentials(apiKey, model) {
        this.apiKey = apiKey.trim();
        this.model = ACTIVE_GROQ_MODELS.includes(model) ? model : "openai/gpt-oss-120b";
        if (this.apiKey) localStorage.setItem("luqman_user_groq_key", this.apiKey);
        else localStorage.removeItem("luqman_user_groq_key");
        localStorage.setItem("luqman_ayaka_model", this.model);
    }

    resetMemory() {
        this.initSession(this.currentPersonaKey, this.currentSideKey);
    }

    async testConnection(testKey) {
        const keyToTest = testKey.trim();
        if (!keyToTest) throw new Error("Kolom API Key masih kosong.");
        const res = await fetch("https://api.groq.com/openai/v1/models", {
            method: "GET",
            headers: { "Authorization": `Bearer ${keyToTest}` }
        });
        if (!res.ok) throw new Error("API Key tidak valid atau ditolak server Groq.");
        return true;
    }

    analyzeEmotionalTrigger(userMessage) {
        const lower = userMessage.toLowerCase();
        const session = this.getActiveSession();
        const key = this.currentPersonaKey;

        const rivals = ["lumine", "furina", "raiden", "ei", "nilou", "hu tao", "ganyu", "yoimiya", "kokomi", "mavuika", "ayaka", "citlali", "keqing", "cewek", "wanita", "cantik", "pacar"];
        const romantic = ["sayang", "cinta", "suka kamu", "rindu", "kangen", "manis", "imut", "lucu", "setia"];

        let moodText = "";
        const hasOtherRival = rivals.some(word => lower.includes(word) && !lower.includes(key));

        if (hasOtherRival) {
            session.level = Math.min(100, session.level + 5);
            moodText = key === "keqing"
                ? "Suasana Hati: Emosi memuncak! Cemburu & takut kehilanganmu..."
                : "Suasana Hati: Cemburu... (Tingkat emosi meningkat)";
        } else if (romantic.some(word => lower.includes(word))) {
            session.level = Math.min(100, session.level + 3);
            moodText = "Suasana Hati: Hati berdebar hangat & semakin terikat padamu ♥";
        } else {
            session.level = Math.min(100, session.level + 1);
            moodText = "Suasana Hati: Menyimak setiap kata dengan penuh perasaan...";
        }

        session.history.push({
            role: "system",
            content: `[Status Emosi Internal: Level ${session.level}%. ${moodText}. Sesuaikan nada bicaramu.]`
        });

        return { level: session.level, mood: moodText };
    }

    trimHistory(session) {
        if (session.history.length > this.maxMemoryMessages) {
            const root = session.history[0];
            session.history = [root, ...session.history.slice(-(this.maxMemoryMessages - 1))];
        }
    }

    async askCompanion(userMessage) {
        if (!this.apiKey) throw new Error("Kamu belum memasukkan Groq API Key milikmu sendiri di panel kiri.");

        const session = this.getActiveSession();
        const emotionState = this.analyzeEmotionalTrigger(userMessage);
        session.history.push({ role: "user", content: userMessage });
        this.trimHistory(session);

        const response = await fetch(this.apiUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${this.apiKey}`
            },
            body: JSON.stringify({
                model: this.model,
                messages: session.history,
                temperature: 0.85,
                top_p: 0.92,
                max_tokens: 2500
            })
        });

        const data = await response.json();
        if (!response.ok) {
            session.history.pop();
            throw new Error(data.error?.message || `Gagal terhubung ke Groq (Status ${response.status})`);
        }

        const aiReply = data.choices[0].message.content;
        session.history.push({ role: "assistant", content: aiReply });
        return { reply: aiReply, emotion: emotionState };
    }
}

/* =========================================================
   2. INISIALISASI HALAMAN & LOADING SCREEN
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
    const companion = new TeyvatCompanionBrain();

    // Enhanced Loading Screen
    const loader = document.getElementById("genshin-loader");
    const fillBar = document.getElementById("elements-fill");
    const elementSlots = document.querySelectorAll(".gi-el-slot");
    const tipTitle = document.getElementById("tip-title");
    const loadText = document.getElementById("loading-text");
    const enterBtn = document.getElementById("enter-gate-btn");

    const loadingStages = [
        { min: 0,  title: "Teyvat Chronicle • Luqman", text: "Menyelaraskan Ley Line dan arsip Irminsul..." },
        { min: 28, title: "Dual Mode AI Companion", text: "Memuat dua sisi jiwa Kamisato Ayaka, Citlali, Furina & Keqing..." },
        { min: 58, title: "Permohonan Bintang", text: "Menyiapkan konstelasi dan gerbang Wish Quad Rate-Up..." },
        { min: 84, title: "Gerbang Teyvat Siap", text: "Resonansi tujuh elemen telah mencapai keseimbangan sempurna." }
    ];

    let progress = 0;
    let lastStageIdx = -1;

    if (loader && fillBar && enterBtn) {
        const loadingTimer = setInterval(() => {
            const step = progress < 70 ? 2.5 : (progress < 92 ? 1.8 : 3.2);
            progress = Math.min(100, progress + step);
            fillBar.style.width = `${progress}%`;

            const activeCount = Math.ceil((progress / 100) * elementSlots.length);
            elementSlots.forEach((slot, idx) => {
                slot.classList.toggle("lit", idx < activeCount && progress > 0);
            });

            let stageIdx = 0;
            loadingStages.forEach((st, i) => {
                if (progress >= st.min) stageIdx = i;
            });

            if (stageIdx !== lastStageIdx) {
                lastStageIdx = stageIdx;
                if (tipTitle && loadText) {
                    tipTitle.style.opacity = "0";
                    loadText.style.opacity = "0";
                    setTimeout(() => {
                        tipTitle.textContent = loadingStages[stageIdx].title;
                        loadText.textContent = loadingStages[stageIdx].text;
                        tipTitle.style.opacity = "1";
                        loadText.style.opacity = "1";
                    }, 180);
                }
            }

            if (progress >= 100) {
                clearInterval(loadingTimer);
                elementSlots.forEach(slot => slot.classList.add("lit"));
                enterBtn.classList.remove("hidden");
            }
        }, 55);

        enterBtn.addEventListener("click", () => {
            playGateSound();
            loader.classList.add("fade-out");
            setTimeout(() => {
                loader.style.display = "none";
            }, 900);
        });
    }

    // Trivia Luqman
    let currentTriviaIndex = 0;
    const triviaCategory = document.getElementById("trivia-category");
    const triviaHeading = document.getElementById("trivia-heading");
    const triviaBody = document.getElementById("trivia-body");
    const triviaDots = document.getElementById("trivia-dots");
    function renderTrivia(index) {
        currentTriviaIndex = index;
        const item = LUQMAN_TRIVIA_LIST[index];
        triviaCategory.textContent = item.tag;
        triviaHeading.textContent = item.title;
        triviaBody.textContent = item.body;
        triviaDots.innerHTML = "";
        LUQMAN_TRIVIA_LIST.forEach((_, idx) => {
            const dot = document.createElement("span");
            dot.className = `t-dot ${idx === index ? "active" : ""}`;
            dot.addEventListener("click", () => renderTrivia(idx));
            triviaDots.appendChild(dot);
        });
    }
    renderTrivia(0);
    document.getElementById("next-trivia-btn").addEventListener("click", () => {
        renderTrivia((currentTriviaIndex + 1) % LUQMAN_TRIVIA_LIST.length);
    });

    // Navigasi Halaman
    const transitionOverlay = document.getElementById("page-transition-overlay");
    const transitionLabel = document.getElementById("transition-label");
    let isTransitioning = false;
    document.querySelectorAll(".page-switch-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const targetId = btn.dataset.target;
            const targetPage = document.getElementById(targetId);
            if (!targetPage || targetPage.classList.contains("active-page") || isTransitioning) return;
            isTransitioning = true;
            transitionLabel.textContent = btn.dataset.label || "MEMASUKI DOMAIN...";
            transitionOverlay.classList.add("active");
            playGateSound();
            setTimeout(() => {
                document.querySelectorAll(".main-page").forEach(p => p.classList.remove("active-page"));
                targetPage.classList.add("active-page");
                document.querySelectorAll(".hud-nav .page-switch-btn").forEach(navBtn => {
                    navBtn.classList.toggle("active", navBtn.dataset.target === targetId);
                });
                window.scrollTo({ top: 0, behavior: "instant" });
            }, 340);
            setTimeout(() => {
                transitionOverlay.classList.remove("active");
                isTransitioning = false;
            }, 720);
        });
    });

    // Sub-Tab
    document.querySelectorAll(".sub-tab-btn[data-subtab]").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".sub-tab-btn[data-subtab]").forEach(b => b.classList.remove("active"));
            document.querySelectorAll(".sub-section").forEach(s => s.classList.remove("active"));
            btn.classList.add("active");
            document.getElementById(btn.dataset.subtab).classList.add("active");
        });
    });

    // Filter Era Timeline
    document.querySelectorAll(".era-filter-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".era-filter-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            const selectedEra = btn.dataset.era;
            document.querySelectorAll(".tl-node").forEach(node => {
                node.classList.toggle("hidden-node", selectedEra !== "all" && node.dataset.era !== selectedEra);
            });
        });
    });

    // Elemen Chat & Dual Mode
    const apiKeyInput = document.getElementById("groq-api-key");
    const modelSelect = document.getElementById("groq-model");
    const activeModelBadge = document.getElementById("active-model-badge");
    const activeSidePill = document.getElementById("active-side-pill");
    const apiFeedback = document.getElementById("api-feedback");

    const sideBtnA = document.getElementById("side-btn-a");
    const sideBtnB = document.getElementById("side-btn-b");

    const charVisionBadge = document.getElementById("char-vision-badge");
    const charAvatarRing = document.getElementById("char-avatar-ring");
    const activeCharAvatar = document.getElementById("active-char-avatar");
    const charNameEl = document.getElementById("char-name");
    const charSubtitleEl = document.getElementById("char-subtitle");
    const charBondBadge = document.getElementById("char-bond-badge");
    const meterLabelEl = document.getElementById("meter-label");
    const obsessionVal = document.getElementById("obsession-val");
    const obsessionBar = document.getElementById("obsession-bar");
    const moodIndicator = document.getElementById("mood-indicator");

    const chatHeaderAvatar = document.getElementById("chat-header-avatar");
    const chatHeaderName = document.getElementById("chat-header-name");
    const typingStatus = document.getElementById("typing-status");
    const chatMessages = document.getElementById("chat-messages");
    const chatForm = document.getElementById("chat-form");
    const userInput = document.getElementById("user-input");
    const sendBtn = document.getElementById("send-btn");

    apiKeyInput.value = companion.apiKey;
    modelSelect.value = companion.model;
    activeModelBadge.textContent = MODEL_LABELS[companion.model] || companion.model;

    function renderPersonaUI(pKey, sKey = "a") {
        companion.switchPersonaAndSide(pKey, sKey);
        const profile = companion.getActiveProfile();
        const side = companion.getActiveSide();
        const session = companion.getActiveSession();

        document.querySelectorAll(".persona-btn").forEach(b => {
            b.classList.toggle("active", b.dataset.persona === pKey);
        });

        sideBtnA.textContent = profile.sides.a.label;
        sideBtnB.textContent = profile.sides.b.label;
        sideBtnA.classList.toggle("active", sKey === "a");
        sideBtnB.classList.toggle("active", sKey === "b");

        charVisionBadge.textContent = profile.visionBadge;
        charAvatarRing.className = "char-avatar";
        if (pKey === "citlali") charAvatarRing.classList.add("citlali-mode");
        if (pKey === "furina") charAvatarRing.classList.add("furina-mode");
        if (pKey === "keqing") charAvatarRing.classList.add("keqing-mode");
        if (sKey === "b") charAvatarRing.classList.add("side-b-glow");

        applyAvatarWithFallback(activeCharAvatar, profile.assets);
        applyAvatarWithFallback(chatHeaderAvatar, profile.assets);

        charNameEl.textContent = profile.name;
        chatHeaderName.textContent = profile.name;
        activeSidePill.textContent = side.pill;
        charSubtitleEl.textContent = side.subtitle;
        charBondBadge.textContent = side.bondBadge;
        meterLabelEl.textContent = side.meterLabel;
        obsessionVal.textContent = `${session.level}%`;
        obsessionBar.style.width = `${session.level}%`;
        moodIndicator.textContent = side.defaultMood;
        typingStatus.textContent = side.idleTyping;
        userInput.placeholder = side.placeholder;

        chatMessages.innerHTML = "";
        appendMessage("ai", `${profile.name} (${side.pill})`, side.welcomeText, false);

        session.history.forEach(msg => {
            if (msg.role === "user") appendMessage("user", "Traveler", msg.content, false);
            else if (msg.role === "assistant") appendMessage("ai", `${profile.name} (${side.pill})`, msg.content, false);
        });
    }

    document.querySelectorAll(".persona-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            renderPersonaUI(btn.dataset.persona, "a");
        });
    });

    [sideBtnA, sideBtnB].forEach(btn => {
        btn.addEventListener("click", () => {
            renderPersonaUI(companion.currentPersonaKey, btn.dataset.side);
        });
    });

    renderPersonaUI("ayaka", "a");

    modelSelect.addEventListener("change", () => {
        companion.setCredentials(apiKeyInput.value, modelSelect.value);
        activeModelBadge.textContent = MODEL_LABELS[companion.model] || companion.model;
        showFeedback(`✓ Model diubah ke ${MODEL_LABELS[companion.model]}.`, "#74d4ff");
    });

    document.getElementById("toggle-key-btn").addEventListener("click", function () {
        const isPass = apiKeyInput.type === "password";
        apiKeyInput.type = isPass ? "text" : "password";
        this.textContent = isPass ? "🙈" : "👁️";
    });

    document.getElementById("save-key-btn").addEventListener("click", () => {
        companion.setCredentials(apiKeyInput.value, modelSelect.value);
        activeModelBadge.textContent = MODEL_LABELS[companion.model] || companion.model;
        showFeedback("✓ API Key pribadimu tersimpan di browser.", "#4ade80");
    });

    document.getElementById("test-key-btn").addEventListener("click", async () => {
        showFeedback("⏳ Menguji koneksi ke Groq...", "#74d4ff");
        try {
            await companion.testConnection(apiKeyInput.value);
            companion.setCredentials(apiKeyInput.value, modelSelect.value);
            showFeedback("✓ Koneksi berhasil! API Key aktif.", "#4ade80");
        } catch (err) {
            showFeedback(`✕ ${err.message}`, "#ff6b9d");
        }
    });

    function showFeedback(text, color) {
        apiFeedback.style.color = color;
        apiFeedback.textContent = text;
        setTimeout(() => {
            if (apiFeedback.textContent === text) {
                apiFeedback.style.color = "";
                apiFeedback.textContent = "API Key disimpan lokal di browser-mu sendiri.";
            }
        }, 4500);
    }

    document.getElementById("clear-chat").addEventListener("click", () => {
        companion.resetMemory();
        renderPersonaUI(companion.currentPersonaKey, companion.currentSideKey);
    });

    userInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            chatForm.dispatchEvent(new Event("submit"));
        }
    });

    chatForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const text = userInput.value.trim();
        if (!text) return;

        companion.setCredentials(apiKeyInput.value, modelSelect.value);
        const profile = companion.getActiveProfile();
        const side = companion.getActiveSide();

        appendMessage("user", "Traveler", text, false);
        userInput.value = "";
        setLoading(true);

        try {
            const result = await companion.askCompanion(text);
            obsessionVal.textContent = `${result.emotion.level}%`;
            obsessionBar.style.width = `${result.emotion.level}%`;
            moodIndicator.textContent = result.emotion.mood;
            appendMessage("ai", `${profile.name} (${side.pill})`, result.reply, true);
        } catch (err) {
            appendMessage("ai", "System Ley Line", `⚠️ ${err.message}`, false);
        } finally {
            setLoading(false);
        }
    });

    function setLoading(loading) {
        const profile = companion.getActiveProfile();
        const side = companion.getActiveSide();
        userInput.disabled = loading;
        sendBtn.disabled = loading;
        typingStatus.textContent = loading
            ? `${profile.name} sedang merangkai kata untukmu...`
            : side.idleTyping;
        if (!loading) userInput.focus();
    }

    function appendMessage(role, sender, rawText, useTypewriter) {
        const profile = companion.getActiveProfile();
        const personaClass = role === "ai" ? `${companion.currentPersonaKey}-bubble` : "";
        const wrapper = document.createElement("div");
        wrapper.className = `msg-wrapper ${role} ${personaClass}`;

        if (role === "ai") {
            const avatar = document.createElement("img");
            avatar.className = "chat-avatar";
            avatar.alt = profile.name;
            applyAvatarWithFallback(avatar, profile.assets);
            wrapper.appendChild(avatar);
        }

        const body = document.createElement("div");
        body.className = "msg-body";
        const senderEl = document.createElement("div");
        senderEl.className = "msg-sender";
        senderEl.textContent = sender;
        const bubbleEl = document.createElement("div");
        bubbleEl.className = "msg-bubble";
        body.appendChild(senderEl);
        body.appendChild(bubbleEl);
        wrapper.appendChild(body);
        chatMessages.appendChild(wrapper);

        if (!useTypewriter) {
            bubbleEl.innerHTML = formatRichText(rawText);
            chatMessages.scrollTop = chatMessages.scrollHeight;
            return;
        }

        let idx = 0;
        const timer = setInterval(() => {
            idx += 4;
            bubbleEl.innerHTML = formatRichText(rawText.slice(0, idx));
            chatMessages.scrollTop = chatMessages.scrollHeight;
            if (idx >= rawText.length) {
                clearInterval(timer);
                bubbleEl.innerHTML = formatRichText(rawText);
            }
        }, 16);
    }

    function formatRichText(str) {
        return str
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
            .replace(/\*(.*?)\*/g, "<em>*$1*</em>")
            .replace(/\n/g, "<br>");
    }
});

/* =========================================================
   3. RESONANSI, RESIN, PRIMOGEMS & WISH GENSHIN ASLI
   ========================================================= */
document.querySelectorAll(".v-orb").forEach(orb => {
    orb.addEventListener("click", () => {
        document.querySelectorAll(".v-orb").forEach(o => o.classList.remove("active"));
        orb.classList.add("active");
        document.body.setAttribute("data-vision", orb.dataset.setVision);
    });
});

let primogems = 16000;
let resin = 200;
let pityCounter = 0;
const primoDisplay = document.getElementById("primo-count");
const hudPrimoDisplay = document.getElementById("hud-primo-count");
const resinDisplay = document.getElementById("resin-count");
const pityDisplay = document.getElementById("pity-count");
const wishResults = document.getElementById("wish-results");

function updatePrimogems(amount) {
    primogems += amount;
    primoDisplay.textContent = primogems;
    hudPrimoDisplay.textContent = primogems;
}

document.getElementById("add-primo-btn").addEventListener("click", () => updatePrimogems(1600));
document.getElementById("hud-add-primo").addEventListener("click", () => updatePrimogems(1600));
document.getElementById("condense-resin-btn").addEventListener("click", () => {
    if (resin < 40) return alert("Original Resin tidak cukup (butuh 40 Resin).");
    resin -= 40;
    resinDisplay.textContent = resin;
    updatePrimogems(60);
});
setInterval(() => { if (resin < 200) { resin++; resinDisplay.textContent = resin; } }, 4000);

document.querySelectorAll(".claim-quest-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        if (btn.classList.contains("claimed")) return;
        updatePrimogems(parseInt(btn.dataset.reward, 10) || 60);
        btn.classList.add("claimed");
        btn.textContent = "✓ Diklaim";
    });
});

const CHARACTER_ROSTER_5_STAR = [
    { name: "Kamisato Ayaka", star: 5, rateUp: true, element: "❄️ Cryo", weapon: "Sword", region: "Inazuma", title: "Frostflake Heron", constellation: "Grus Nivis", quote: "Seorang pedang bagaikan teh; setelah pahitnya tempaan, tersisa keharuman abadi.", code: "Ayaka" },
    { name: "Citlali", star: 5, rateUp: true, element: "🔮 Cryo", weapon: "Catalyst", region: "Natlan", title: "Obsidian Tzitzimitl", constellation: "Patina Anima", quote: "Bintang-bintang sudah meramalkan kedatanganmu... b-bukan berarti aku menunggumu!", code: "Citlali" },
    { name: "Furina", star: 5, rateUp: true, element: "💧 Hydro", weapon: "Sword", region: "Fontaine", title: "Endless Solo of Solitude", constellation: "Animula Choragi", quote: "Biarkan seluruh dunia bertepuk tangan untuk babak paling megah ini!", code: "Furina" },
    { name: "Keqing", star: 5, rateUp: true, element: "⚡ Electro", weapon: "Sword", region: "Liyue", title: "Driving Thunder", constellation: "Trulla Cementarii", quote: "Ayo bergerak! Masa depan Liyue dibangun oleh tangan manusia sendiri.", code: "Keqing" },
    { name: "Raiden Shogun", star: 5, rateUp: false, element: "⚡ Electro", weapon: "Polearm", region: "Inazuma", title: "Plane of Euthymia", constellation: "Imperatrix Umbrosa", quote: "Kilat abadi menerangi keheningan Narukami.", code: "Shougun" },
    { name: "Mavuika", star: 5, rateUp: false, element: "🔥 Pyro", weapon: "Claymore", region: "Natlan", title: "Night-Igniting Flame", constellation: "Sol Invictus", quote: "Untuk Natlan, nyala api suci ini tidak akan pernah padam!", code: "Mavuika" },
    { name: "Nahida", star: 5, rateUp: false, element: "🌿 Dendro", weapon: "Catalyst", region: "Sumeru", title: "Physic of Purity", constellation: "Sapientia Oromasdis", quote: "Segala pengetahuan di bawah naungan Irminsul terhubung dalam mimpi.", code: "Nahida" },
    { name: "Zhongli", star: 5, rateUp: false, element: "🪨 Geo", weapon: "Polearm", region: "Liyue", title: "Vago Mundo", constellation: "Lapis Dei", quote: "Osmanthus wine terasa sama seperti yang kuingat...", code: "Zhongli" }
];

const CHARACTER_ROSTER_4_STAR = [
    { name: "Ororon", star: 4, element: "⚡ Electro", weapon: "Bow", region: "Natlan", title: "Shadow of the Night-Wind", constellation: "Vampyrus Noctis", quote: "Nenek Citlali sering mengomel, tapi dia selalu menjaga semua orang.", code: "Olorun" },
    { name: "Thoma", star: 4, element: "🔥 Pyro", weapon: "Polearm", region: "Inazuma", title: "Protector From Afar", constellation: "Rubeum Scutum", quote: "Serahkan urusan rumah tangga Klan Kamisato padaku!", code: "Tohma" },
    { name: "Xingqiu", star: 4, element: "💧 Hydro", weapon: "Sword", region: "Liyue", title: "Juvenile Galant", constellation: "Fabulae Textile", quote: "Seni pedang Guhua mengalir tenang bagaikan hujan.", code: "Xingqiu" },
    { name: "Bennett", star: 4, element: "🔥 Pyro", weapon: "Sword", region: "Mondstadt", title: "Trial by Fire", constellation: "Rota Calamitas", quote: "Tim Petualang Benny siap berangkat!", code: "Bennett" },
    { name: "Fischl", star: 4, element: "⚡ Electro", weapon: "Bow", region: "Mondstadt", title: "Prinzessin der Verurteilung!", constellation: "Corvus", quote: "Aku turun ke dunia fana bersama Oz!", code: "Fischl" },
    { name: "Xiangling", star: 4, element: "🔥 Pyro", weapon: "Polearm", region: "Liyue", title: "Exquisite Delicacy", constellation: "Trulla", quote: "Ayo Guoba! Saatnya memasak!", code: "Xiangling" },
    { name: "Sucrose", star: 4, element: "🌪️ Anemo", weapon: "Catalyst", region: "Mondstadt", title: "Harmless Sweetie", constellation: "Ampulla", quote: "Eksperimen bio-alkimia ini sangat stabil!", code: "Sucrose" },
    { name: "Charlotte", star: 4, element: "❄️ Cryo", weapon: "Catalyst", region: "Fontaine", title: "Lens of Verity", constellation: "Hulda", quote: "Cekrek! Momen ini pasti jadi berita utama!", code: "Charlotte" }
];

const wishOverlay = document.getElementById("wish-animation-overlay");
const meteorStage = document.getElementById("wish-meteor-stage");
const meteorStreak = document.getElementById("meteor-streak");
const revealStage = document.getElementById("wish-reveal-stage");
const revealBgGlow = document.getElementById("reveal-bg-glow");
const revealSplashImg = document.getElementById("reveal-splash-img");
const revealElement = document.getElementById("reveal-element");
const revealCharName = document.getElementById("reveal-char-name");
const revealStars = document.getElementById("reveal-stars");
const revealTitle = document.getElementById("reveal-title");
const revealQuote = document.getElementById("reveal-quote");
const revealCounter = document.getElementById("reveal-counter");
let currentPullBatch = [];
let currentRevealIdx = 0;
let meteorTimeout = null;

function playWishSound(isFiveStar) {
    try {
        const ctxAudio = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctxAudio.createOscillator();
        const gain = ctxAudio.createGain();
        osc.type = isFiveStar ? "triangle" : "sine";
        osc.frequency.setValueAtTime(isFiveStar ? 440 : 330, ctxAudio.currentTime);
        osc.frequency.exponentialRampToValueAtTime(isFiveStar ? 1318.5 : 880, ctxAudio.currentTime + 0.7);
        gain.gain.setValueAtTime(0.16, ctxAudio.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctxAudio.currentTime + 1.1);
        osc.connect(gain);
        gain.connect(ctxAudio.destination);
        osc.start();
        osc.stop(ctxAudio.currentTime + 1.1);
    } catch (e) {}
}

function showRevealCharacter(idx) {
    if (idx >= currentPullBatch.length) return finishWishSequence();
    currentRevealIdx = idx;
    const charData = currentPullBatch[idx];
    revealBgGlow.className = `reveal-bg-glow glow-${charData.star}`;
    applySplashWithFallback(revealSplashImg, getCharAssets(charData.code));
    revealElement.textContent = `${charData.element} • ${charData.weapon.toUpperCase()}`;
    revealCharName.textContent = charData.name;
    revealStars.className = `reveal-stars s${charData.star}`;
    revealStars.textContent = "★".repeat(charData.star);
    revealTitle.textContent = `"${charData.title}"`;
    revealQuote.textContent = `“${charData.quote}”`;
    revealCounter.textContent = `${idx + 1}/${currentPullBatch.length}`;
    playWishSound(charData.star === 5);
}

function startRevealStage() {
    clearTimeout(meteorTimeout);
    meteorStage.classList.add("hidden");
    revealStage.classList.remove("hidden");
    showRevealCharacter(0);
}

function finishWishSequence() {
    clearTimeout(meteorTimeout);
    wishOverlay.classList.add("hidden");
    meteorStage.classList.add("hidden");
    revealStage.classList.add("hidden");
    wishResults.innerHTML = "";
    [...currentPullBatch].sort((a, b) => b.star - a.star).forEach(charData => {
        const card = document.createElement("div");
        card.className = `wish-item star-${charData.star}`;
        card.innerHTML = `
            <div class="wish-portrait-box">
                <span class="wish-el-pill">${charData.element}</span>
                <img class="wish-char-splash" alt="${charData.name}">
            </div>
            <div class="wish-body">
                <div class="wish-stars">${"★".repeat(charData.star)} ${charData.rateUp ? "• RATE UP" : ""}</div>
                <h4>${charData.name}</h4>
                <div class="wish-char-title">"${charData.title}"</div>
                <div class="wish-meta-tags">
                    <span class="wish-tag">⚔️ ${charData.weapon}</span>
                    <span class="wish-tag">🗺️ ${charData.region}</span>
                </div>
                <p class="wish-quote">“${charData.quote}”</p>
            </div>`;
        applySplashWithFallback(card.querySelector(".wish-char-splash"), getCharAssets(charData.code));
        wishResults.appendChild(card);
    });
}

document.getElementById("skip-wish-btn").addEventListener("click", e => { e.stopPropagation(); startRevealStage(); });
document.getElementById("skip-reveal-btn").addEventListener("click", e => { e.stopPropagation(); finishWishSequence(); });
document.getElementById("reveal-click-area").addEventListener("click", () => showRevealCharacter(currentRevealIdx + 1));

function doWish(count) {
    const cost = count * 160;
    if (primogems < cost) return alert("Primogems tidak cukup!");
    updatePrimogems(-cost);
    currentPullBatch = [];
    for (let i = 0; i < count; i++) {
        pityCounter++;
        const chance = pityCounter >= 90 ? 100 : (pityCounter >= 74 ? 28 : 5);
        let charData;
        if (Math.random() * 100 < chance) {
            const pool = Math.random() < 0.65 ? CHARACTER_ROSTER_5_STAR.filter(c => c.rateUp) : CHARACTER_ROSTER_5_STAR.filter(c => !c.rateUp);
            charData = pool[Math.floor(Math.random() * pool.length)];
            pityCounter = 0;
        } else {
            charData = CHARACTER_ROSTER_4_STAR[Math.floor(Math.random() * CHARACTER_ROSTER_4_STAR.length)];
        }
        currentPullBatch.push(charData);
    }
    pityDisplay.textContent = pityCounter;
    const hasFiveStar = currentPullBatch.some(c => c.star === 5);
    meteorStreak.className = `meteor-streak ${hasFiveStar ? "star-5" : "star-4"}`;
    meteorStreak.style.animation = "none";
    void meteorStreak.offsetWidth;
    meteorStreak.style.animation = "";
    wishOverlay.classList.remove("hidden");
    meteorStage.classList.remove("hidden");
    revealStage.classList.add("hidden");
    playWishSound(hasFiveStar);
    clearTimeout(meteorTimeout);
    meteorTimeout = setTimeout(startRevealStage, 1850);
}

/* Partikel & Ambient Audio */
const canvas = document.getElementById("particle-canvas");
const ctx = canvas.getContext("2d");
let particles = [];
function resizeCanvas() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
window.addEventListener("resize", resizeCanvas);
resizeCanvas();
for (let i = 0; i < 42; i++) {
    particles.push({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, r: Math.random() * 3 + 1.5, dx: Math.random() - 0.5, dy: Math.random() * 1.2 + 0.4, isSakura: Math.random() > 0.5 });
}
(function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.isSakura ? "rgba(255, 183, 213, 0.55)" : "rgba(180, 235, 255, 0.6)";
        ctx.fill();
        p.x += p.dx; p.y += p.dy;
        if (p.y > canvas.height) { p.y = -5; p.x = Math.random() * canvas.width; }
        if (p.x > canvas.width) p.x = 0;
        if (p.x < 0) p.x = canvas.width;
    });
    requestAnimationFrame(animateParticles);
})();

let audioCtx = null, bgmPlaying = false, bgmTimer = null;
function playGateSound() {
    try {
        const ctxAudio = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctxAudio.createOscillator(), gain = ctxAudio.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(523.25, ctxAudio.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1046.5, ctxAudio.currentTime + 0.8);
        gain.gain.setValueAtTime(0.15, ctxAudio.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctxAudio.currentTime + 1.2);
        osc.connect(gain); gain.connect(ctxAudio.destination); osc.start(); osc.stop(ctxAudio.currentTime + 1.2);
    } catch (e) {}
}
document.getElementById("bgm-toggle").addEventListener("click", function () {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    bgmPlaying = !bgmPlaying;
    this.textContent = bgmPlaying ? "🔊" : "🔇";
    if (bgmPlaying) {
        const notes = [293.66, 329.63, 349.23, 440, 466.16, 587.33];
        bgmTimer = setInterval(() => {
            if (!bgmPlaying) return;
            const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
            osc.type = "triangle";
            osc.frequency.value = notes[Math.floor(Math.random() * notes.length)];
            gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.8);
            osc.connect(gain); gain.connect(ctxAudio.destination); osc.start(); osc.stop(audioCtx.currentTime + 1.8);
        }, 1400);
    } else clearInterval(bgmTimer);
});
