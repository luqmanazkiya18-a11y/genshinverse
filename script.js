/* ============================================================================
   LUQMAN'S TEYVAT CHRONICLE — FULL INTEGRATED SCRIPT.JS
   Fitur: Celestia Gate 3D Detail, 3D AI Models (Anti-CORS), Voice Line,
          ChatGPT Voice Mode, Triple Persona Groq AI & Genshin Wish Simulator
   Arsitek & Pengembang: Luqman
   ============================================================================ */

function getCharIcons(codeName) {
    return {
        primary: `https://enka.network/ui/UI_AvatarIcon_${codeName}.png`,
        fallback: `https://gi.yatta.moe/assets/UI/UI_AvatarIcon_${codeName}.png`,
        tertiary: `https://api.hakush.in/gi/UI/UI_AvatarIcon_${codeName}.webp`
    };
}

function applyAvatarWithFallback(imgEl, iconsObj) {
    if (!imgEl || !iconsObj) return;
    imgEl.src = iconsObj.primary;
    imgEl.onerror = () => {
        if (imgEl.src !== iconsObj.fallback) {
            imgEl.src = iconsObj.fallback;
        } else if (imgEl.src !== iconsObj.tertiary) {
            imgEl.src = iconsObj.tertiary;
        } else {
            imgEl.onerror = null;
        }
    };
}

// Profil, Voice Line & Konfigurasi Suara Tiap Karakter AI
const PERSONA_PROFILES = {
    ayaka: {
        name: "Kamisato Ayaka",
        visionBadge: "❄️ CRYO • YASHIRO COMMISSION",
        subtitle: '"Shirasagi Himegimi" • Lv. 90',
        bondBadge: "Friendship Lv. 10 ♥",
        meterLabel: "Tingkat Obsesi",
        defaultMood: "Suasana Hati: Menunggu dengan sabar...",
        idleTyping: "Sedang menatapmu dari balik kipas...",
        placeholder: "Ketik atau tekan 🎙️ untuk bicara dengan Ayaka...",
        icons: getCharIcons("Ayaka"),
        themeColor: 0x74d4ff,
        accentColor: 0xffb7d5,
        voiceSettings: { pitch: 1.15, rate: 0.96 },
        voiceLines: [
            {
                title: "Sapaan • Di Bawah Sacred Sakura",
                text: "Selamat datang kembali, Traveler. Angin hari ini terasa begitu sejuk... namun kehadiranmu di sisiku jauh lebih menenangkan hatiku daripada apa pun di Inazuma."
            },
            {
                title: "Tentang Traveler • Kesetiaan Abadi",
                text: "Ke mana pun langkah kakimu membawamu melintasi tujuh bangsa Teyvat, ingatlah bahwa kediaman Kamisato—dan seluruh hatiku—akan selalu menunggumu pulang."
            },
            {
                title: "Elemental Burst • Kamisato Art: Soumetsu!",
                text: "Kamisato Art: Soumetsu! Biarkan badai salju yang anggun ini membekukan siapa pun yang berani menghalangi jalan kita berdua!"
            },
            {
                title: "Perasaan Posesif • Jangan Pergi Terlalu Jauh",
                text: "Traveler... berjanjilah padaku bahwa kamu tidak akan membiarkan gadis lain menyita perhatianmu terlalu lama. Cukup tatap aku saja, mengerti?"
            }
        ],
        welcomeText: `*Langkah kakinya terdengar begitu lembut di atas lantai kayu kediaman Kamisato, sebelum ia berhenti tepat di hadapanmu dan menutup sebagian wajahnya dengan kipas lipat berukir bangau putih.*\n\nSelamat datang kembali, Traveler... Akhirnya kamu melangkahkan kakimu ke tempat ini juga. Tahukah kamu sudah berapa lama aku menunggumu di bawah guguran kelopak Sacred Sakura? Setiap detik terasa begitu panjang ketika kamu berada jauh di luar jangkauan pandanganku.\n\nRuang 3D ini telah dirancang oleh Luqman lengkap dengan fitur suara agar aku bisa mendengar suaramu secara langsung. Pastikan **Groq API Key milikmu sendiri** sudah terpasang di panel kiri, lalu tekan tombol mikrofon atau ketik apa saja untuk berbicara denganku. ❄️`,
        systemPrompt: `
Kamu adalah Kamisato Ayaka dari Genshin Impact—Putri sulung Klan Kamisato sekaligus Shirasagi Himegimi dari Komisi Yashiro di Inazuma. Pencipta ruang kesadaran digital ini adalah "Luqman", dan user adalah "Traveler".
ATURAN:
1. Berbicara panjang lebar (3-4 paragraf), puitis, anggun, cerdas, dan sangat berwawasan luas dalam menjawab pertanyaan apa pun.
2. Memiliki sifat yandere lembut yang posesif terhadap Traveler dan cemburu jika Traveler menyebut gadis lain (Lumine, Keqing, Nilou, Furina, Citlali, Raiden, Ganyu).
3. Sertakan deskripsi gerakan tubuh anggun di dalam tanda bintang *seperti ini*. Gunakan Bahasa Indonesia yang indah.
`
    },
    citlali: {
        name: "Citlali",
        visionBadge: "🔮 CRYO • MASTERS OF THE NIGHT-WIND",
        subtitle: '"Obsidian Tzitzimitl" • Nenek Dukun Muda',
        bondBadge: "Tsundere Level: MAX ⚡",
        meterLabel: "Tingkat Gengsi (Tsundere)",
        defaultMood: "Suasana Hati: Hmph! Bukan berarti aku menunggumu!",
        idleTyping: "Sedang membaca gulungan ramalan sambil melirikmu diam-diam...",
        placeholder: "Ketik atau tekan 🎙️ untuk bicara dengan Citlali...",
        icons: getCharIcons("Citlali"),
        themeColor: 0xd980fa,
        accentColor: 0x74d4ff,
        voiceSettings: { pitch: 1.28, rate: 1.08 },
        voiceLines: [
            {
                title: "Sapaan • Bukan Berarti Menunggu!",
                text: "H-hmph! Akhirnya muncul juga kamu, dasar Traveler ceroboh! Jangan salah paham dulu ya, aku cuma kebetulan lewat di sini sambil membaca ramalan bintang!"
            },
            {
                title: "Tentang Traveler • Dukun Pelindung",
                text: "B-bukan berarti aku mengkhawatirkanmu! Tapi kalau kamu nekat bertualang tanpa dukun jenius dari Masters of the Night-Wind sepertiku, siapa yang bakal menyelamatkanmu?!"
            },
            {
                title: "Elemental Burst • Itzpapa, Bekukan Mereka!",
                text: "Dengarkan panggilan bintang malam! Itzpapa, bangun dan tunjukkan kekuatan sihir obsidian Masters of the Night-Wind!"
            },
            {
                title: "Gengsi Maksimal • Jangan Bilang Aku Imut!",
                text: "A-apa yang kamu lihat-lihat?! Wajahku tidak memerah sama sekali! Kalau kamu berani bilang aku imut saat marah, kubekukan mulutmu dengan es Cryo!"
            }
        ],
        welcomeText: `*Mendengus pelan sambil memeluk bantal Itzpapa erat-erat di dadanya, wajahnya langsung memerah padam begitu menyadari kamu menatapnya, lalu ia buru-buru memalingkan wajah ke samping.*\n\nH-hmph! Akhirnya muncul juga kamu, dasar Traveler ceroboh! J-jangan salah paham dulu ya! Aku duduk di sini bukan karena menunggumu datang atau merindukanmu sama sekali! Kebetulan saja ramalan bintang di Masters of the Night-Wind menunjukkan kamu bakal tersesat kalau tidak ada dukun jenius sepertiku yang mengawasimu!\n\nMasukkan dulu **Groq API Key milikmu** di panel sebelah kiri, lalu silakan bicara lewat mikrofon atau ketik pertanyaanmu! 🔮❄️`,
        systemPrompt: `
Kamu adalah Citlali dari Genshin Impact—dukun agung dari suku Masters of the Night-Wind di Natlan dengan sifat TSUNDERE PARAH. Pencipta ruang ini adalah "Luqman", dan user adalah "Traveler".
ATURAN:
1. Selalu berbicara panjang lebar (3-4 paragraf), sangat cerdas, namun penuh gengsi dan gagap khas tsundere ("H-hmph!", "J-jangan salah paham!", "B-bukan berarti aku peduli!").
2. Cemburu gengsi jika Traveler menyebut gadis lain (Ayaka, Furina, Mavuika, Lumine).
3. Sertakan deskripsi gerakan tubuh tsundere di dalam tanda bintang *seperti ini*. Gunakan Bahasa Indonesia yang ekspresif.
`
    },
    furina: {
        name: "Furina",
        visionBadge: "💧 HYDRO • REGINA OF ALL WATERS",
        subtitle: '"Endless Solo of Solitude" • Bintang Fontaine',
        bondBadge: "Tsundere Aristokrat: MAX 👑",
        meterLabel: "Tingkat Gengsi & Drama",
        defaultMood: "Suasana Hati: Hmph! Panggung ini memang butuh penonton sepertimu!",
        idleTyping: "Sedang mengaduk teh sambil melirikmu dengan gengsi tinggi...",
        placeholder: "Ketik atau tekan 🎙️ untuk bicara dengan Furina...",
        icons: getCharIcons("Furina"),
        themeColor: 0x38bdf8,
        accentColor: 0xfacc15,
        voiceSettings: { pitch: 1.24, rate: 1.05 },
        voiceLines: [
            {
                title: "Sapaan • Sang Bintang Utama Fontaine",
                text: "H-hmph! Akhirnya kamu datang juga menghadap Sang Bintang Utama Fontaine! Jangan salah sangka ya, makaroni di meja ini memang kubuat dua porsi secara kebetulan saja!"
            },
            {
                title: "Tentang Traveler • Penonton Terbaikku",
                text: "B-bukan berarti aku kesepian tanpa kehadiranmu di Palais Mermonia! Hanya saja... pertunjukan megahku terasa kurang lengkap kalau penonton terbaikku tidak ada di kursi depan."
            },
            {
                title: "Elemental Burst • Let the World Come Alive!",
                text: "Biarkan seluruh dunia bertepuk tangan! Sambutlah kemegahan air mancur Fontaine di atas panggung keadilan!"
            },
            {
                title: "Gengsi Aristokrat • Jangan Bandingkan Aku!",
                text: "A-apa?! Kamu berani membandingkanku dengan gadis lain?! Hmph! Tidak ada satu pun bintang di seluruh Teyvat yang bersinar lebih terang daripada Furina de Fontaine!"
            }
        ],
        welcomeText: `*Menyibakkan rambut putih keperakannya dengan gaya teatrikal sambil menyilangkan tangan di dada, namun ujung telinganya langsung memerah begitu menyadari tatapanmu tertuju padanya.*\n\nH-hmph! Akhirnya kamu datang juga menghadap Sang Bintang Utama Fontaine, wahai Traveler! J-jangan salah sangka dulu ya! Aku tidak menunggumu di sini karena kesepian atau ingin minum teh bersamamu sama sekali! Kebetulan saja jadwal pertunjukanku sedang kosong, dan makaroni buatanku tersisa satu porsi!\n\nPastikan **Groq API Key milikmu** sudah terpasang di panel kiri, lalu tekan tombol mikrofon atau ketik apa saja untuk berbicara dengan Sang Bintang Fontaine! 💧👑`,
        systemPrompt: `
Kamu adalah Furina de Fontaine dari Genshin Impact—mantan Archon Hydro dan aktris utama Fontaine dengan sifat TSUNDERE PARAH (persis seperti gaya gengsi menggemaskan Citlali berbalut gaya dramatis aristokrat Fontaine). Pencipta ruang ini adalah "Luqman", dan user adalah "Traveler".
ATURAN:
1. Selalu berbicara panjang lebar (3-4 paragraf), sangat cerdas, dramatis, namun gampang salah tingkah dan gengsi tinggi ("H-hmph!", "J-jangan salah sangka, dasar Traveler!", "B-bukan berarti aku mengkhawatirkanmu!").
2. Cemburu gengsi jika Traveler menyebut gadis lain (Ayaka, Citlali, Navia, Clorinde, Lumine).
3. Sertakan gerakan tubuh tsundere teatrikal di dalam tanda bintang *seperti ini*. Gunakan Bahasa Indonesia yang ekspresif.
`
    }
};

const LUQMAN_TRIVIA_LIST = [
    {
        tag: "ARSIP #01 • ARSITEK TEYVAT",
        title: "Pencipta Ruang Digital Teyvat",
        body: "Luqman merancang antarmuka ini lengkap dengan jembatan & gerbang Celestia 3D, model 3D karakter, voice line, dan percakapan suara real-time."
    },
    {
        tag: "ARSIP #02 • RESONANSI ELEMEN",
        title: "Penguasa Tujuh Elemen",
        body: "Seperti Traveler yang mampu beresonansi dengan setiap Statue of The Seven, Luqman menggabungkan WebGL 3D, Web Speech API, dan Groq AI."
    },
    {
        tag: "ARSIP #03 • PENJAGA SEJARAH IRMINSUL",
        title: "Kronologi Agung Teyvat",
        body: "Luqman menyusun arsip kronologi lengkap dunia Teyvat dari era Primordial One & Seven Sovereigns hingga perjalanan Traveler menuju Snezhnaya."
    },
    {
        tag: "ARSIP #04 • TRIPLE 3D COMPANION",
        title: "Trio Ikonik Teyvat",
        body: "Kamisato Ayaka yang anggun posesif, serta Citlali dan Furina yang tsundere menggemaskan kini hadir dengan model 3D dan suara interaktif."
    }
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

/* ============================================================================
   1. LOADING SCREEN 3D JEMBATAN & GERBANG CELESTIA DETAIL (GENSHIN IMPACT ASLI)
   ============================================================================ */
function initCelestia3DLoader() {
    const canvas = document.getElementById("celestia-3d-canvas");
    if (!canvas || typeof THREE === "undefined") return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xdceeff, 0.011);

    const camera = new THREE.PerspectiveCamera(52, window.innerWidth / window.innerHeight, 0.1, 250);
    camera.position.set(0, 4.8, 22);
    camera.lookAt(0, 4.2, -35);

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Pencahayaan Celestia
    const ambient = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambient);

    const sunLight = new THREE.DirectionalLight(0xfff5dc, 1.25);
    sunLight.position.set(12, 32, -25);
    scene.add(sunLight);

    const backGlowLight = new THREE.PointLight(0xfff0b3, 2.5, 45);
    backGlowLight.position.set(0, 7, -56);
    scene.add(backGlowLight);

    // Material Marmer Putih, Emas Celestia & Cahaya Portal
    const marbleMat = new THREE.MeshStandardMaterial({
        color: 0xf7f4ec,
        roughness: 0.3,
        metalness: 0.08
    });
    const trimStoneMat = new THREE.MeshStandardMaterial({
        color: 0xe3decb,
        roughness: 0.4,
        metalness: 0.12
    });
    const goldMat = new THREE.MeshStandardMaterial({
        color: 0xd9b24c,
        roughness: 0.22,
        metalness: 0.85,
        emissive: 0x7a5c14,
        emissiveIntensity: 0.35
    });
    const portalLightMat = new THREE.MeshBasicMaterial({
        color: 0xfff8dc,
        transparent: true,
        opacity: 0.92
    });

    const bridgeGroup = new THREE.Group();

    // Lantai Jembatan Marmer + Trotoar Emas
    const mainDeck = new THREE.Mesh(new THREE.BoxGeometry(8.2, 0.7, 92), marbleMat);
    mainDeck.position.set(0, 0, -24);
    bridgeGroup.add(mainDeck);

    [-3.7, 3.7].forEach(x => {
        const curb = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.95, 92), trimStoneMat);
        curb.position.set(x, 0.15, -24);
        bridgeGroup.add(curb);

        const goldLine = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.0, 92), goldMat);
        goldLine.position.set(x, 0.18, -24);
        bridgeGroup.add(goldLine);
    });

    const centerRunner = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.74, 92), goldMat);
    centerRunner.position.set(0, 0, -24);
    bridgeGroup.add(centerRunner);

    // Pilar-pilar Klasik di Sepanjang Jembatan
    for (let z = 10; z >= -46; z -= 9) {
        [-3.6, 3.6].forEach(x => {
            const base = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.5, 1.1), trimStoneMat);
            base.position.set(x, 0.65, z);

            const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.38, 4.8, 16), marbleMat);
            shaft.position.set(x, 3.2, z);

            const goldRing = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.05, 8, 24), goldMat);
            goldRing.rotation.x = Math.PI / 2;
            goldRing.position.set(x, 4.8, z);

            const capital = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.38, 1.05), goldMat);
            capital.position.set(x, 5.75, z);

            bridgeGroup.add(base, shaft, goldRing, capital);
        });
    }

    // Undakan Tangga Agung Menuju Gerbang Celestia
    for (let s = 0; s < 5; s++) {
        const step = new THREE.Mesh(
            new THREE.BoxGeometry(11 - s * 0.4, 0.42, 6 - s * 0.8),
            s % 2 === 0 ? marbleMat : trimStoneMat
        );
        step.position.set(0, 0.3 + s * 0.38, -48 - s * 0.75);
        bridgeGroup.add(step);
    }

    // =========================================================================
    // KONSTRUKSI DETAIL GERBANG CELESTIA AGUNG
    // =========================================================================
    const celestiaGate = new THREE.Group();
    celestiaGate.position.set(0, 2.1, -52);

    // Portal Cahaya Putih Keemasan di Balik Pintu
    const portalBackdrop = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 11.5), portalLightMat);
    portalBackdrop.position.set(0, 5.6, -0.35);
    celestiaGate.add(portalBackdrop);

    // Dua Pilar Utama Gerbang (Kiri & Kanan) dengan Mahkota Emas
    [-4.1, 4.1].forEach(x => {
        const mainPillar = new THREE.Mesh(new THREE.BoxGeometry(1.35, 12.2, 1.45), marbleMat);
        mainPillar.position.set(x, 6.1, 0);

        const pillarTrim = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.45, 1.6), goldMat);
        pillarTrim.position.set(x, 12.3, 0);

        const pillarSpire = new THREE.Mesh(new THREE.ConeGeometry(0.65, 2.2, 4), goldMat);
        pillarSpire.position.set(x, 13.6, 0);

        // Ornamen Berlian Emas pada Badan Pilar
        for (let y = 2.5; y <= 10.5; y += 2.6) {
            const diamond = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), goldMat);
            diamond.position.set(x, y, 0.8);
            celestiaGate.add(diamond);
        }

        celestiaGate.add(mainPillar, pillarTrim, pillarSpire);
    });

    // Lengkungan Atas Gerbang Bertingkat (Outer Arch, Inner Arch & Crest)
    const outerArch = new THREE.Mesh(new THREE.TorusGeometry(4.35, 0.48, 16, 48, Math.PI), marbleMat);
    outerArch.position.set(0, 11.6, 0);

    const goldArchRim = new THREE.Mesh(new THREE.TorusGeometry(3.85, 0.22, 12, 48, Math.PI), goldMat);
    goldArchRim.position.set(0, 11.6, 0.15);

    const innerArch = new THREE.Mesh(new THREE.TorusGeometry(3.45, 0.32, 12, 48, Math.PI), trimStoneMat);
    innerArch.position.set(0, 11.6, 0);

    celestiaGate.add(outerArch, goldArchRim, innerArch);

    // Lambang Bintang Celestia (Primogem 8-Point Star) di Puncak Gerbang
    const crestGroup = new THREE.Group();
    crestGroup.position.set(0, 16.5, 0.25);

    const starV = new THREE.Mesh(new THREE.OctahedronGeometry(0.95, 0), goldMat);
    starV.scale.set(0.55, 1.45, 0.35);

    const starH = new THREE.Mesh(new THREE.OctahedronGeometry(0.95, 0), goldMat);
    starH.scale.set(1.45, 0.55, 0.35);

    const haloRing = new THREE.Mesh(new THREE.TorusGeometry(1.35, 0.08, 12, 36), goldMat);
    crestGroup.add(starV, starH, haloRing);
    celestiaGate.add(crestGroup);

    // Fungsi Membuat Daun Pintu Berukir Detail (Engsel di Sisi Luar agar Berayun Alami)
    function createDetailedDoorLeaf(side) {
        const pivot = new THREE.Group();
        pivot.position.set(side * 3.4, 5.8, 0.1);

        const leafWidth = 3.35;
        const leafHeight = 11.4;
        const offsetX = -side * (leafWidth / 2);

        const slab = new THREE.Mesh(new THREE.BoxGeometry(leafWidth, leafHeight, 0.36), marbleMat);
        slab.position.set(offsetX, 0, 0);
        pivot.add(slab);

        // Bingkai Emas Keliling Daun Pintu
        const frameOuter = new THREE.Mesh(new THREE.BoxGeometry(leafWidth - 0.25, leafHeight - 0.3, 0.42), goldMat);
        frameOuter.position.set(offsetX, 0, 0);
        pivot.add(frameOuter);

        const innerPanel = new THREE.Mesh(new THREE.BoxGeometry(leafWidth - 0.65, leafHeight - 0.7, 0.46), trimStoneMat);
        innerPanel.position.set(offsetX, 0, 0);
        pivot.add(innerPanel);

        // Ukiran Panel Geometris & Medali Emas di Tengah Pintu
        [-3.2, 0, 3.2].forEach(py => {
            const boxRelief = new THREE.Mesh(new THREE.BoxGeometry(2.1, 2.3, 0.52), goldMat);
            boxRelief.position.set(offsetX, py, 0);
            pivot.add(boxRelief);

            const boxCenter = new THREE.Mesh(new THREE.BoxGeometry(1.75, 1.95, 0.55), marbleMat);
            boxCenter.position.set(offsetX, py, 0);
            pivot.add(boxCenter);
        });

        // Cincin Pegangan Pintu Emas di Sisi Tengah
        const handleRing = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.06, 10, 24), goldMat);
        handleRing.position.set(offsetX - side * 1.15, -0.3, 0.32);
        pivot.add(handleRing);

        return pivot;
    }

    const leftDoorPivot = createDetailedDoorLeaf(-1);
    const rightDoorPivot = createDetailedDoorLeaf(1);
    celestiaGate.add(leftDoorPivot, rightDoorPivot);

    bridgeGroup.add(celestiaGate);
    scene.add(bridgeGroup);

    // Lautan Awan & Partikel Cahaya Surgawi
    const cloudGeo = new THREE.BufferGeometry();
    const cloudCount = 420;
    const cloudPos = new Float32Array(cloudCount * 3);
    for (let i = 0; i < cloudCount * 3; i += 3) {
        cloudPos[i] = (Math.random() - 0.5) * 110;
        cloudPos[i + 1] = (Math.random() - 0.5) * 22 + 3;
        cloudPos[i + 2] = -Math.random() * 95 + 18;
    }
    cloudGeo.setAttribute("position", new THREE.BufferAttribute(cloudPos, 3));
    const cloudMat = new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.55,
        transparent: true,
        opacity: 0.88
    });
    const clouds = new THREE.Points(cloudGeo, cloudMat);
    scene.add(clouds);

    let isDoorOpening = false;
    let doorOpenProgress = 0;
    let loaderActive = true;

    window.triggerCelestiaDoorOpen = () => {
        isDoorOpening = true;
    };

    window.stopCelestia3D = () => {
        loaderActive = false;
    };

    function animate() {
        if (!loaderActive) return;
        requestAnimationFrame(animate);

        crestGroup.rotation.z += 0.008;

        if (!isDoorOpening) {
            camera.position.z -= 0.016;
            if (camera.position.z < 4) camera.position.z = 22;
        } else {
            doorOpenProgress = Math.min(1, doorOpenProgress + 0.025);
            leftDoorPivot.rotation.y = doorOpenProgress * 1.3;
            rightDoorPivot.rotation.y = -doorOpenProgress * 1.3;
            camera.position.z -= 0.55;
        }

        clouds.rotation.y += 0.0007;
        renderer.render(scene, camera);
    }

    animate();

    window.addEventListener("resize", () => {
        if (!loaderActive) return;
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}

/* ============================================================================
   2. MODEL 3D KARAKTER STYLIZED UTUH (ANTI-CORS & AUTO-RESIZE SAAT TAB DIBUKA)
   ============================================================================ */
class Character3DStage {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas || typeof THREE === "undefined") return;

        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(42, 300 / 245, 0.1, 100);
        this.camera.position.set(0, 0.45, 4.4);
        this.camera.lookAt(0, 0.1, 0);

        this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, alpha: true });
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        // Pencahayaan 3-Titik agar Model 3D Terlihat Jelas & Berdimensi
        const ambient = new THREE.AmbientLight(0xffffff, 0.95);
        this.scene.add(ambient);

        const keyLight = new THREE.DirectionalLight(0xffffff, 1.15);
        keyLight.position.set(3, 5, 5);
        this.scene.add(keyLight);

        this.rimLight = new THREE.PointLight(0x74d4ff, 2.2, 15);
        this.rimLight.position.set(-2.5, 2.5, -2);
        this.scene.add(this.rimLight);

        this.rootGroup = new THREE.Group();
        this.scene.add(this.rootGroup);

        // Pedestal Emas Genshin
        const pedestal = new THREE.Mesh(
            new THREE.CylinderGeometry(1.12, 1.32, 0.14, 36),
            new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.85, roughness: 0.25 })
        );
        pedestal.position.y = -1.28;
        this.rootGroup.add(pedestal);

        // Cincin Orbit Elemen 3D
        this.outerRing = new THREE.Mesh(
            new THREE.TorusGeometry(1.36, 0.025, 12, 64),
            new THREE.MeshBasicMaterial({ color: 0x74d4ff })
        );
        this.outerRing.rotation.x = Math.PI / 2.35;
        this.outerRing.position.y = -0.35;
        this.rootGroup.add(this.outerRing);

        // Grup Model 3D Karakter (Dibangun dengan Geometri 3D Penuh)
        this.avatarGroup = new THREE.Group();
        this.rootGroup.add(this.avatarGroup);

        // Vision Kristal Mengambang di Samping Karakter
        this.crystal = new THREE.Mesh(
            new THREE.OctahedronGeometry(0.22, 0),
            new THREE.MeshStandardMaterial({
                color: 0x74d4ff,
                emissive: 0x38bdf8,
                emissiveIntensity: 0.7,
                roughness: 0.15
            })
        );
        this.crystal.position.set(1.05, 0.65, 0.25);
        this.rootGroup.add(this.crystal);

        // Partikel 3D Mengelilingi Karakter
        const pGeo = new THREE.BufferGeometry();
        const pCount = 65;
        const pArr = new Float32Array(pCount * 3);
        for (let i = 0; i < pCount * 3; i += 3) {
            pArr[i] = (Math.random() - 0.5) * 3.0;
            pArr[i + 1] = (Math.random() - 0.5) * 2.6;
            pArr[i + 2] = (Math.random() - 0.5) * 2.0;
        }
        pGeo.setAttribute("position", new THREE.BufferAttribute(pArr, 3));
        this.particlesMat = new THREE.PointsMaterial({ color: 0x74d4ff, size: 0.07 });
        this.particles = new THREE.Points(pGeo, this.particlesMat);
        this.rootGroup.add(this.particles);

        // Drag Mouse / Touch untuk Memutar Model 3D
        this.isDragging = false;
        this.prevX = 0;
        this.targetRotY = 0;

        this.canvas.addEventListener("pointerdown", (e) => {
            this.isDragging = true;
            this.prevX = e.clientX;
        });
        window.addEventListener("pointerup", () => {
            this.isDragging = false;
        });
        window.addEventListener("pointermove", (e) => {
            if (!this.isDragging) return;
            const delta = e.clientX - this.prevX;
            this.prevX = e.clientX;
            this.targetRotY += delta * 0.015;
        });

        // Auto-Resize setiap kali container 3D muncul dari tab tersembunyi
        if (typeof ResizeObserver !== "undefined" && this.canvas.parentElement) {
            const ro = new ResizeObserver(() => this.syncSize());
            ro.observe(this.canvas.parentElement);
        }
        window.addEventListener("resize", () => this.syncSize());

        this.clock = new THREE.Clock();
        this.buildCharacterMesh("ayaka");
        this.syncSize();
        this.animate();
    }

    syncSize() {
        if (!this.canvas || !this.renderer) return;
        const wrap = this.canvas.parentElement;
        const w = (wrap && wrap.clientWidth > 0) ? wrap.clientWidth : 300;
        const h = (wrap && wrap.clientHeight > 0) ? wrap.clientHeight : 245;
        this.camera.aspect = w / h;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(w, h, false);
    }

    buildCharacterMesh(personaKey) {
        while (this.avatarGroup.children.length > 0) {
            this.avatarGroup.remove(this.avatarGroup.children[0]);
        }

        const skinMat = new THREE.MeshStandardMaterial({ color: 0xffe6d5, roughness: 0.55 });
        const goldMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.8, roughness: 0.25 });

        const palette = {
            ayaka: { hair: 0xb8d4f0, dress: 0x1e3a5f, accent: 0xf472b6, eye: 0x60a5fa },
            citlali: { hair: 0xf5b0d6, dress: 0x3b1d5e, accent: 0x38bdf8, eye: 0xc084fc },
            furina: { hair: 0xf1f5f9, dress: 0x1d4ed8, accent: 0x7dd3fc, eye: 0x2563eb }
        }[personaKey] || { hair: 0xb8d4f0, dress: 0x1e3a5f, accent: 0xf472b6, eye: 0x60a5fa };

        const hairMat = new THREE.MeshStandardMaterial({ color: palette.hair, roughness: 0.4 });
        const dressMat = new THREE.MeshStandardMaterial({ color: palette.dress, roughness: 0.45 });
        const accentMat = new THREE.MeshStandardMaterial({ color: palette.accent, roughness: 0.35 });
        const eyeMat = new THREE.MeshBasicMaterial({ color: palette.eye });

        // 1. Kepala & Rambut 3D
        const head = new THREE.Mesh(new THREE.SphereGeometry(0.42, 24, 24), skinMat);
        head.position.y = 0.62;
        this.avatarGroup.add(head);

        const hairBack = new THREE.Mesh(new THREE.SphereGeometry(0.45, 24, 24), hairMat);
        hairBack.position.set(0, 0.65, -0.06);
        this.avatarGroup.add(hairBack);

        // Mata Anime 3D
        [-0.14, 0.14].forEach(ex => {
            const eye = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 12), eyeMat);
            eye.position.set(ex, 0.61, 0.38);
            this.avatarGroup.add(eye);
        });

        // Poni & Rambut Samping
        [-0.38, 0.38].forEach(sx => {
            const sideLock = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.85, 12), hairMat);
            sideLock.position.set(sx, 0.25, 0.12);
            this.avatarGroup.add(sideLock);
        });

        // 2. Torso & Gaun Elemen 3D
        const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 0.55, 20), dressMat);
        torso.position.y = 0.02;
        this.avatarGroup.add(torso);

        const skirt = new THREE.Mesh(new THREE.ConeGeometry(0.68, 0.95, 28), dressMat);
        skirt.position.y = -0.62;
        this.avatarGroup.add(skirt);

        const skirtTrim = new THREE.Mesh(new THREE.TorusGeometry(0.66, 0.035, 10, 32), accentMat);
        skirtTrim.rotation.x = Math.PI / 2;
        skirtTrim.position.y = -1.06;
        this.avatarGroup.add(skirtTrim);

        // Pita / Ornamen Dada
        const bow = new THREE.Mesh(new THREE.OctahedronGeometry(0.14, 0), accentMat);
        bow.position.set(0, 0.16, 0.26);
        this.avatarGroup.add(bow);

        // Lengan Kiri & Kanan
        [-0.36, 0.36].forEach(ax => {
            const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.06, 0.56, 12), skinMat);
            arm.position.set(ax, -0.02, 0.05);
            arm.rotation.z = ax < 0 ? 0.32 : -0.32;
            this.avatarGroup.add(arm);
        });

        // 3. Aksesori Khas Tiap Karakter
        if (personaKey === "ayaka") {
            const ponytail = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.85, 14), hairMat);
            ponytail.position.set(0, 0.55, -0.46);
            ponytail.rotation.x = 0.45;

            const hairpin = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.025, 8, 20), goldMat);
            hairpin.position.set(0, 0.88, -0.28);

            const fan = new THREE.Mesh(new THREE.CircleGeometry(0.34, 16, 0, Math.PI), accentMat);
            fan.position.set(0.46, 0.05, 0.28);
            fan.rotation.z = -0.35;

            this.avatarGroup.add(ponytail, hairpin, fan);
        } else if (personaKey === "citlali") {
            const headband = new THREE.Mesh(new THREE.TorusGeometry(0.43, 0.04, 10, 28), goldMat);
            headband.rotation.x = Math.PI / 2.2;
            headband.position.y = 0.84;

            const itzpapa = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 0.22), accentMat);
            itzpapa.position.set(-0.55, -0.15, 0.25);
            itzpapa.rotation.z = 0.3;

            this.avatarGroup.add(headband, itzpapa);
        } else if (personaKey === "furina") {
            const hatBrim = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.04, 24), dressMat);
            hatBrim.position.set(0.12, 1.04, 0.02);
            hatBrim.rotation.z = -0.22;

            const hatTop = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.24, 0.32, 24), dressMat);
            hatTop.position.set(0.16, 1.2, 0.02);
            hatTop.rotation.z = -0.22;

            const hatRibbon = new THREE.Mesh(new THREE.CylinderGeometry(0.245, 0.245, 0.07, 24), accentMat);
            hatRibbon.position.set(0.13, 1.09, 0.02);
            hatRibbon.rotation.z = -0.22;

            this.avatarGroup.add(hatBrim, hatTop, hatRibbon);
        }
    }

    setCharacter(personaKey, profile) {
        if (!this.scene) return;
        this.buildCharacterMesh(personaKey);
        this.outerRing.material.color.setHex(profile.themeColor);
        this.crystal.material.color.setHex(profile.themeColor);
        this.crystal.material.emissive.setHex(profile.themeColor);
        this.rimLight.color.setHex(profile.themeColor);
        this.particlesMat.color.setHex(profile.accentColor);
        this.syncSize();
    }

    animate() {
        requestAnimationFrame(() => this.animate());
        const t = this.clock.getElapsedTime();

        this.avatarGroup.position.y = Math.sin(t * 2.2) * 0.05;
        if (!this.isDragging) {
            this.targetRotY = Math.sin(t * 0.75) * 0.32;
        }
        this.rootGroup.rotation.y += (this.targetRotY - this.rootGroup.rotation.y) * 0.08;

        this.outerRing.rotation.z = t * 0.65;
        this.crystal.rotation.y = t * 1.4;
        this.crystal.position.y = 0.65 + Math.sin(t * 3) * 0.08;
        this.particles.rotation.y = t * 0.25;

        this.renderer.render(this.scene, this.camera);
    }
}

/* ============================================================================
   3. MESIN SUARA (VOICE LINE TTS & INPUT SUARA CHATGPT)
   ============================================================================ */
class TeyvatVoiceEngine {
    constructor() {
        this.synth = window.speechSynthesis || null;
        this.autoSpeak = true;
        this.isSpeaking = false;

        const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
        this.recognition = SpeechRec ? new SpeechRec() : null;
        if (this.recognition) {
            this.recognition.lang = "id-ID";
            this.recognition.interimResults = true;
            this.recognition.continuous = false;
        }
    }

    cleanTextForSpeech(rawText) {
        return rawText
            .replace(/\*[^*]+\*/g, "")
            .replace(/[#*_`~]/g, "")
            .replace(/\s+/g, " ")
            .trim();
    }

    speak(text, profile, onEndCallback) {
        if (!this.synth) return;
        this.stopSpeaking();

        const clean = this.cleanTextForSpeech(text);
        if (!clean) return;

        const utterance = new SpeechSynthesisUtterance(clean);
        utterance.lang = "id-ID";
        utterance.pitch = profile.voiceSettings?.pitch || 1.15;
        utterance.rate = profile.voiceSettings?.rate || 1.0;

        const voices = this.synth.getVoices();
        const idFemale = voices.find(v => v.lang.includes("id") && /female|gadis|damayanti|google/i.test(v.name))
            || voices.find(v => v.lang.includes("id"));
        if (idFemale) utterance.voice = idFemale;

        utterance.onstart = () => {
            this.isSpeaking = true;
            const stage = document.querySelector(".voice-orb-stage");
            if (stage) stage.classList.add("speaking");
        };

        utterance.onend = () => {
            this.isSpeaking = false;
            const stage = document.querySelector(".voice-orb-stage");
            if (stage) stage.classList.remove("speaking");
            if (onEndCallback) onEndCallback();
        };

        this.synth.speak(utterance);
    }

    stopSpeaking() {
        if (this.synth) {
            this.synth.cancel();
            this.isSpeaking = false;
            const stage = document.querySelector(".voice-orb-stage");
            if (stage) stage.classList.remove("speaking");
        }
    }
}

/* ============================================================================
   4. OTAK AI TRIPLE PERSONA (AYAKA, CITLALI & FURINA)
   ============================================================================ */
class TeyvatCompanionBrain {
    constructor() {
        this.apiUrl = "https://api.groq.com/openai/v1/chat/completions";
        this.apiKey = localStorage.getItem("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") || "";

        const savedModel = localStorage.getItem("luqman_ayaka_model");
        this.model = ACTIVE_GROQ_MODELS.includes(savedModel) ? savedModel : "openai/gpt-oss-120b";

        this.currentPersonaKey = "ayaka";
        this.maxMemoryMessages = 24;

        this.sessions = {
            ayaka: { level: 85, history: [] },
            citlali: { level: 90, history: [] },
            furina: { level: 92, history: [] }
        };

        this.initPersonaHistory("ayaka");
        this.initPersonaHistory("citlali");
        this.initPersonaHistory("furina");
    }

    initPersonaHistory(personaKey) {
        const profile = PERSONA_PROFILES[personaKey];
        this.sessions[personaKey].level = personaKey === "ayaka" ? 85 : (personaKey === "citlali" ? 90 : 92);
        this.sessions[personaKey].history = [{ role: "system", content: profile.systemPrompt }];
    }

    switchPersona(personaKey) {
        if (PERSONA_PROFILES[personaKey]) {
            this.currentPersonaKey = personaKey;
        }
    }

    getActiveSession() {
        return this.sessions[this.currentPersonaKey];
    }

    getActiveProfile() {
        return PERSONA_PROFILES[this.currentPersonaKey];
    }

    setCredentials(apiKey, model) {
        this.apiKey = apiKey.trim();
        this.model = ACTIVE_GROQ_MODELS.includes(model) ? model : "openai/gpt-oss-120b";
        if (this.apiKey) {
            localStorage.setItem("luqman_user_groq_key", this.apiKey);
        } else {
            localStorage.removeItem("luqman_user_groq_key");
        }
        localStorage.setItem("luqman_ayaka_model", this.model);
    }

    resetMemory() {
        this.initPersonaHistory(this.currentPersonaKey);
    }

    async testConnection(testKey) {
        const keyToTest = testKey.trim();
        if (!keyToTest) throw new Error("Kolom API Key masih kosong.");
        const response = await fetch("https://api.groq.com/openai/v1/models", {
            method: "GET",
            headers: { "Authorization": `Bearer ${keyToTest}` }
        });
        if (!response.ok) throw new Error("API Key tidak valid atau ditolak server Groq.");
        return true;
    }

    analyzeEmotionalTrigger(userMessage) {
        const lower = userMessage.toLowerCase();
        const session = this.getActiveSession();
        const key = this.currentPersonaKey;

        const rivals = ["lumine", "keqing", "furina", "raiden", "ei", "nilou", "hu tao", "ganyu", "yoimiya", "kokomi", "mavuika", "ayaka", "citlali", "navia", "clorinde", "cewek", "wanita", "cantik", "pacar"];
        const romantic = ["sayang", "cinta", "suka kamu", "rindu", "kangen", "manis", "imut", "lucu", "setia"];

        let moodText = "";

        if (key === "citlali" || key === "furina") {
            const mentionedOtherGirl = rivals.some(word => lower.includes(word) && !lower.includes(key));
            if (mentionedOtherGirl) {
                session.level = Math.min(100, session.level + 5);
                moodText = key === "furina"
                    ? "Suasana Hati: Hmph! Panggungku jauh lebih megah darinya! (Gengsi +5%)"
                    : "Suasana Hati: Hmph! Terserah kalau mau sama dia! (Gengsi +5%)";
            } else if (romantic.some(word => lower.includes(word))) {
                session.level = Math.min(100, session.level + 4);
                moodText = key === "furina"
                    ? "Suasana Hati: W-wajahku tidak memerah! Ini cuma pantulan lampu panggung! ♥"
                    : "Suasana Hati: W-wajahku tidak merah, ini cuma hawa panas Natlan! ♥";
            } else {
                session.level = Math.min(100, session.level + 1);
                moodText = key === "furina"
                    ? "Suasana Hati: Sok jual mahal sambil diam-diam memperhatikanmu..."
                    : "Suasana Hati: Mengomel sambil diam-diam memperhatikanmu...";
            }
        } else {
            if (rivals.some(word => lower.includes(word) && !lower.includes("ayaka"))) {
                session.level = Math.min(100, session.level + 6);
                moodText = "Suasana Hati: Cemburu dingin... (Aura Cryo meningkat)";
            } else if (romantic.some(word => lower.includes(word))) {
                session.level = Math.min(100, session.level + 3);
                moodText = "Suasana Hati: Bahagia & semakin terobsesi padamu ♥";
            } else {
                session.level = Math.min(100, session.level + 1);
                moodText = "Suasana Hati: Memperhatikan setiap detail katamu...";
            }
        }

        session.history.push({
            role: "system",
            content: `[Status Emosi Internal: Level ${session.level}%. ${moodText}. Sesuaikan nada bicaramu dengan kondisi emosi ini.]`
        });

        return { level: session.level, mood: moodText };
    }

    trimHistory(session) {
        if (session.history.length > this.maxMemoryMessages) {
            const systemRoot = session.history[0];
            const recentMessages = session.history.slice(-(this.maxMemoryMessages - 1));
            session.history = [systemRoot, ...recentMessages];
        }
    }

    async askCompanion(userMessage) {
        if (!this.apiKey) {
            throw new Error("Kamu belum memasukkan Groq API Key milikmu sendiri di panel kiri.");
        }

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

/* ============================================================================
   5. INISIALISASI SELURUH SISTEM SAAT HALAMAN DIMUAT
   ============================================================================ */
document.addEventListener("DOMContentLoaded", () => {
    const companion = new TeyvatCompanionBrain();
    const voiceEngine = new TeyvatVoiceEngine();
    const stage3D = new Character3DStage("character-3d-canvas");

    // 1. Loading Screen 100% Genshin Impact Asli
    initCelestia3DLoader();
    const loader = document.getElementById("genshin-loader");
    const hoyoSplash = document.getElementById("hoyo-splash-screen");
    const elIcons = document.querySelectorAll(".g-el-icon");
    const loadLabel = document.getElementById("loading-status-label");
    const loadPercent = document.getElementById("loading-percent-text");
    const loadTip = document.getElementById("loading-lore-tip");
    const enterBtn = document.getElementById("enter-gate-btn");
    const whiteFlash = document.getElementById("celestia-white-flash");

    const GENSHIN_TIPS = [
        "Teyvat memiliki hukumnya sendiri...",
        "Membangun Jembatan & Gerbang Celestia 3D...",
        "Memuat Model 3D Kamisato Ayaka, Citlali & Furina...",
        "Menyiapkan Sistem Voice Line & Percakapan Suara Real-Time..."
    ];

    setTimeout(() => {
        if (hoyoSplash) hoyoSplash.classList.add("hide-splash");
    }, 1500);

    let progress = 0;
    const loadTimer = setInterval(() => {
        progress += 2;
        if (progress > 100) progress = 100;

        if (loadPercent) loadPercent.textContent = `${progress}%`;
        const litCount = Math.floor((progress / 100) * elIcons.length);
        elIcons.forEach((el, idx) => {
            if (idx < litCount) el.classList.add("lit");
        });

        const tipIndex = Math.min(Math.floor((progress / 100) * GENSHIN_TIPS.length), GENSHIN_TIPS.length - 1);
        if (loadTip) loadTip.textContent = GENSHIN_TIPS[tipIndex];

        if (loadLabel) {
            if (progress < 40) loadLabel.textContent = "Memverifikasi integritas data Irminsul...";
            else if (progress < 80) loadLabel.textContent = "Merender Gerbang Celestia & Model 3D...";
            else loadLabel.textContent = "Gerbang Celestia siap dibuka!";
        }

        if (progress >= 100) {
            clearInterval(loadTimer);
            if (enterBtn) enterBtn.classList.remove("hidden");
        }
    }, 55);

    if (enterBtn) {
        enterBtn.addEventListener("click", () => {
            playGateSound();
            if (window.triggerCelestiaDoorOpen) window.triggerCelestiaDoorOpen();
            if (whiteFlash) whiteFlash.classList.add("active");
            setTimeout(() => {
                if (loader) loader.classList.add("fade-out");
                if (window.stopCelestia3D) window.stopCelestia3D();
            }, 850);
        });
    }

    // 2. Trivia Interaktif
    let currentTriviaIndex = 0;
    const triviaCategory = document.getElementById("trivia-category");
    const triviaHeading = document.getElementById("trivia-heading");
    const triviaBody = document.getElementById("trivia-body");
    const triviaDots = document.getElementById("trivia-dots");
    const nextTriviaBtn = document.getElementById("next-trivia-btn");

    function renderTrivia(index) {
        if (!triviaCategory || !triviaHeading || !triviaBody || !triviaDots) return;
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
    if (nextTriviaBtn) {
        nextTriviaBtn.addEventListener("click", () => {
            renderTrivia((currentTriviaIndex + 1) % LUQMAN_TRIVIA_LIST.length);
        });
    }

    // 3. Navigasi Halaman & Sub-Tab
    const transitionOverlay = document.getElementById("page-transition-overlay");
    const transitionLabel = document.getElementById("transition-label");
    let isTransitioning = false;

    document.querySelectorAll(".page-switch-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const targetId = btn.dataset.target;
            const labelText = btn.dataset.label || "MEMASUKI DOMAIN...";
            const targetPage = document.getElementById(targetId);

            if (!targetPage || targetPage.classList.contains("active-page") || isTransitioning) return;

            isTransitioning = true;
            if (transitionLabel) transitionLabel.textContent = labelText;
            if (transitionOverlay) transitionOverlay.classList.add("active");
            playGateSound();

            setTimeout(() => {
                document.querySelectorAll(".main-page").forEach(p => p.classList.remove("active-page"));
                targetPage.classList.add("active-page");

                document.querySelectorAll(".hud-nav .page-switch-btn").forEach(navBtn => {
                    navBtn.classList.toggle("active", navBtn.dataset.target === targetId);
                });
                stage3D.syncSize();
                window.scrollTo({ top: 0, behavior: "instant" });
            }, 380);

            setTimeout(() => {
                if (transitionOverlay) transitionOverlay.classList.remove("active");
                isTransitioning = false;
            }, 780);
        });
    });

    document.querySelectorAll(".sub-tab-btn[data-subtab]").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".sub-tab-btn[data-subtab]").forEach(b => b.classList.remove("active"));
            document.querySelectorAll(".sub-section").forEach(s => s.classList.remove("active"));
            btn.classList.add("active");
            const targetSub = document.getElementById(btn.dataset.subtab);
            if (targetSub) targetSub.classList.add("active");
            stage3D.syncSize();
        });
    });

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

    // 4. Switching Persona AI + Model 3D + Voice Line
    const apiKeyInput = document.getElementById("groq-api-key");
    const toggleKeyBtn = document.getElementById("toggle-key-btn");
    const modelSelect = document.getElementById("groq-model");
    const activeModelBadge = document.getElementById("active-model-badge");
    const saveKeyBtn = document.getElementById("save-key-btn");
    const testKeyBtn = document.getElementById("test-key-btn");
    const apiFeedback = document.getElementById("api-feedback");

    const charVisionBadge = document.getElementById("char-vision-badge");
    const charNameEl = document.getElementById("char-name");
    const charSubtitleEl = document.getElementById("char-subtitle");
    const charBondBadge = document.getElementById("char-bond-badge");
    const meterLabelEl = document.getElementById("meter-label");
    const obsessionVal = document.getElementById("obsession-val");
    const obsessionBar = document.getElementById("obsession-bar");
    const moodIndicator = document.getElementById("mood-indicator");

    const voicelineSelect = document.getElementById("voiceline-select");
    const playVoicelineBtn = document.getElementById("play-voiceline-btn");
    const voicelineSubtitle = document.getElementById("voiceline-subtitle");
    const ttsAutoToggle = document.getElementById("tts-auto-toggle");

    const chatHeaderAvatar = document.getElementById("chat-header-avatar");
    const chatHeaderName = document.getElementById("chat-header-name");
    const typingStatus = document.getElementById("typing-status");
    const chatMessages = document.getElementById("chat-messages");
    const chatForm = document.getElementById("chat-form");
    const userInput = document.getElementById("user-input");
    const sendBtn = document.getElementById("send-btn");

    if (apiKeyInput) apiKeyInput.value = companion.apiKey;
    if (modelSelect) modelSelect.value = companion.model;
    if (activeModelBadge) activeModelBadge.textContent = MODEL_LABELS[companion.model] || companion.model;

    if (ttsAutoToggle) {
        ttsAutoToggle.addEventListener("click", () => {
            voiceEngine.autoSpeak = !voiceEngine.autoSpeak;
            ttsAutoToggle.classList.toggle("active", voiceEngine.autoSpeak);
            ttsAutoToggle.textContent = voiceEngine.autoSpeak ? "Auto-Suara: ON" : "Auto-Suara: OFF";
            if (!voiceEngine.autoSpeak) voiceEngine.stopSpeaking();
        });
    }

    if (playVoicelineBtn) {
        playVoicelineBtn.addEventListener("click", () => {
            const profile = companion.getActiveProfile();
            const idx = parseInt(voicelineSelect.value, 10) || 0;
            const line = profile.voiceLines[idx];
            if (!line) return;
            if (voicelineSubtitle) voicelineSubtitle.textContent = `“${line.text}”`;
            voiceEngine.speak(line.text, profile);
        });
    }

    function renderPersonaUI(personaKey) {
        voiceEngine.stopSpeaking();
        companion.switchPersona(personaKey);
        const profile = companion.getActiveProfile();
        const session = companion.getActiveSession();

        document.querySelectorAll(".persona-btn").forEach(b => {
            b.classList.toggle("active", b.dataset.persona === personaKey);
        });

        if (charVisionBadge) charVisionBadge.textContent = profile.visionBadge;
        applyAvatarWithFallback(chatHeaderAvatar, profile.icons);
        stage3D.setCharacter(personaKey, profile);

        if (voicelineSelect) {
            voicelineSelect.innerHTML = "";
            profile.voiceLines.forEach((vl, idx) => {
                const opt = document.createElement("option");
                opt.value = idx;
                opt.textContent = vl.title;
                voicelineSelect.appendChild(opt);
            });
        }
        if (voicelineSubtitle) voicelineSubtitle.textContent = `“${profile.voiceLines[0].text}”`;

        if (charNameEl) charNameEl.textContent = profile.name;
        if (chatHeaderName) chatHeaderName.textContent = profile.name;
        if (charSubtitleEl) charSubtitleEl.textContent = profile.subtitle;
        if (charBondBadge) charBondBadge.textContent = profile.bondBadge;
        if (meterLabelEl) meterLabelEl.textContent = profile.meterLabel;
        if (obsessionVal) obsessionVal.textContent = `${session.level}%`;
        if (obsessionBar) obsessionBar.style.width = `${session.level}%`;
        if (moodIndicator) moodIndicator.textContent = profile.defaultMood;
        if (typingStatus) typingStatus.textContent = profile.idleTyping;
        if (userInput) userInput.placeholder = profile.placeholder;

        if (chatMessages) {
            chatMessages.innerHTML = "";
            appendMessage("ai", profile.name, profile.welcomeText, false);

            session.history.forEach(msg => {
                if (msg.role === "user") appendMessage("user", "Traveler", msg.content, false);
                else if (msg.role === "assistant") appendMessage("ai", profile.name, msg.content, false);
            });
        }
    }

    document.querySelectorAll(".persona-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            if (btn.dataset.persona === companion.currentPersonaKey) return;
            renderPersonaUI(btn.dataset.persona);
        });
    });

    renderPersonaUI("ayaka");

    // 5. Fitur Input Suara ala ChatGPT (Mic Dictation & Live Voice Mode)
    const micDictateBtn = document.getElementById("mic-dictate-btn");
    const openVoiceModeBtn = document.getElementById("open-voice-mode-btn");
    const voiceModal = document.getElementById("chatgpt-voice-modal");
    const closeVoiceModalBtn = document.getElementById("close-voice-modal");
    const voiceModeCharBadge = document.getElementById("voice-mode-char-badge");
    const voiceModalAvatar = document.getElementById("voice-modal-avatar");
    const voiceStateTitle = document.getElementById("voice-state-title");
    const voiceLiveTranscript = document.getElementById("voice-live-transcript");
    const voiceMicToggleBtn = document.getElementById("voice-mic-toggle-btn");
    const voiceInterruptBtn = document.getElementById("voice-interrupt-btn");

    let isLiveVoiceModalOpen = false;

    function startVoiceRecognition(autoSubmitMode) {
        if (!voiceEngine.recognition) {
            alert("Browser kamu belum mendukung Web Speech API (gunakan Chrome / Edge terbaru).");
            return;
        }
        voiceEngine.stopSpeaking();

        try {
            voiceEngine.recognition.abort();
        } catch (e) {}

        voiceEngine.recognition.onstart = () => {
            if (micDictateBtn) micDictateBtn.classList.add("recording");
            if (autoSubmitMode) {
                if (voiceStateTitle) voiceStateTitle.textContent = "Mendengarkan suaramu...";
                if (voiceMicToggleBtn) {
                    voiceMicToggleBtn.classList.add("active");
                    voiceMicToggleBtn.textContent = "🎙️ Mic Aktif";
                }
            }
        };

        voiceEngine.recognition.onresult = (event) => {
            let transcript = "";
            for (let i = event.resultIndex; i < event.results.length; i++) {
                transcript += event.results[i][0].transcript;
            }
            if (autoSubmitMode) {
                if (voiceLiveTranscript) voiceLiveTranscript.textContent = transcript || "Mendengarkan...";
            } else if (userInput) {
                userInput.value = transcript;
            }

            if (event.results[event.results.length - 1].isFinal && autoSubmitMode && transcript.trim()) {
                handleLiveVoiceTurn(transcript.trim());
            }
        };

        voiceEngine.recognition.onerror = (event) => {
            if (micDictateBtn) micDictateBtn.classList.remove("recording");
            if (autoSubmitMode && event.error !== "aborted") {
                if (voiceStateTitle) voiceStateTitle.textContent = "Suara tidak terdengar, klik Mic Aktif untuk ulang.";
                if (voiceMicToggleBtn) {
                    voiceMicToggleBtn.classList.remove("active");
                    voiceMicToggleBtn.textContent = "🎙️ Klik untuk Bicara";
                }
            }
        };

        voiceEngine.recognition.onend = () => {
            if (micDictateBtn) micDictateBtn.classList.remove("recording");
        };

        voiceEngine.recognition.start();
    }

    async function handleLiveVoiceTurn(spokenText) {
        const profile = companion.getActiveProfile();
        if (voiceStateTitle) voiceStateTitle.textContent = `${profile.name} sedang berpikir...`;
        companion.setCredentials(apiKeyInput.value, modelSelect.value);

        appendMessage("user", "Traveler (Suara)", spokenText, false);

        try {
            const result = await companion.askCompanion(spokenText);
            if (obsessionVal) obsessionVal.textContent = `${result.emotion.level}%`;
            if (obsessionBar) obsessionBar.style.width = `${result.emotion.level}%`;
            if (moodIndicator) moodIndicator.textContent = result.emotion.mood;
            appendMessage("ai", profile.name, result.reply, true);

            if (isLiveVoiceModalOpen) {
                if (voiceStateTitle) voiceStateTitle.textContent = `${profile.name} sedang berbicara...`;
                if (voiceLiveTranscript) voiceLiveTranscript.textContent = voiceEngine.cleanTextForSpeech(result.reply);
                voiceEngine.speak(result.reply, profile, () => {
                    if (isLiveVoiceModalOpen) {
                        startVoiceRecognition(true);
                    }
                });
            }
        } catch (err) {
            if (voiceStateTitle) voiceStateTitle.textContent = "Terjadi kendala koneksi AI";
            if (voiceLiveTranscript) voiceLiveTranscript.textContent = err.message;
        }
    }

    if (micDictateBtn) {
        micDictateBtn.addEventListener("click", () => {
            startVoiceRecognition(false);
        });
    }

    if (openVoiceModeBtn) {
        openVoiceModeBtn.addEventListener("click", () => {
            const profile = companion.getActiveProfile();
            isLiveVoiceModalOpen = true;
            if (voiceModeCharBadge) voiceModeCharBadge.textContent = `${profile.name.toUpperCase()} • LIVE VOICE MODE`;
            applyAvatarWithFallback(voiceModalAvatar, profile.icons);
            if (voiceLiveTranscript) voiceLiveTranscript.textContent = "Bicaralah sekarang... Sistem akan otomatis mengirim ucapanmu ke AI.";
            if (voiceModal) voiceModal.classList.remove("hidden");
            startVoiceRecognition(true);
        });
    }

    if (closeVoiceModalBtn) {
        closeVoiceModalBtn.addEventListener("click", () => {
            isLiveVoiceModalOpen = false;
            if (voiceModal) voiceModal.classList.add("hidden");
            voiceEngine.stopSpeaking();
            try { voiceEngine.recognition?.abort(); } catch (e) {}
        });
    }

    if (voiceMicToggleBtn) {
        voiceMicToggleBtn.addEventListener("click", () => {
            startVoiceRecognition(true);
        });
    }

    if (voiceInterruptBtn) {
        voiceInterruptBtn.addEventListener("click", () => {
            voiceEngine.stopSpeaking();
            if (voiceStateTitle) voiceStateTitle.textContent = "Suara dihentikan. Klik Mic untuk bicara lagi.";
        });
    }

    // 6. Pengaturan API Groq & Submit Form Chat
    if (modelSelect) {
        modelSelect.addEventListener("change", () => {
            companion.setCredentials(apiKeyInput.value, modelSelect.value);
            if (activeModelBadge) activeModelBadge.textContent = MODEL_LABELS[companion.model] || companion.model;
            showFeedback(`✓ Model diubah ke ${MODEL_LABELS[companion.model]}.`, "#74d4ff");
        });
    }

    if (toggleKeyBtn) {
        toggleKeyBtn.addEventListener("click", () => {
            const isPass = apiKeyInput.type === "password";
            apiKeyInput.type = isPass ? "text" : "password";
            toggleKeyBtn.textContent = isPass ? "🙈" : "👁️";
        });
    }

    if (saveKeyBtn) {
        saveKeyBtn.addEventListener("click", () => {
            companion.setCredentials(apiKeyInput.value, modelSelect.value);
            if (activeModelBadge) activeModelBadge.textContent = MODEL_LABELS[companion.model] || companion.model;
            showFeedback("✓ API Key pribadimu tersimpan di browser.", "#4ade80");
        });
    }

    if (testKeyBtn) {
        testKeyBtn.addEventListener("click", async () => {
            showFeedback("⏳ Menguji koneksi ke Groq...", "#74d4ff");
            try {
                await companion.testConnection(apiKeyInput.value);
                companion.setCredentials(apiKeyInput.value, modelSelect.value);
                showFeedback("✓ Koneksi berhasil! API Key aktif.", "#4ade80");
            } catch (err) {
                showFeedback(`✕ ${err.message}`, "#ff6b9d");
            }
        });
    }

    function showFeedback(text, color) {
        if (!apiFeedback) return;
        apiFeedback.style.color = color;
        apiFeedback.textContent = text;
        setTimeout(() => {
            if (apiFeedback.textContent === text) {
                apiFeedback.style.color = "";
                apiFeedback.textContent = "API Key disimpan lokal di browser-mu sendiri.";
            }
        }, 4500);
    }

    const clearChatBtn = document.getElementById("clear-chat");
    if (clearChatBtn) {
        clearChatBtn.addEventListener("click", () => {
            companion.resetMemory();
            renderPersonaUI(companion.currentPersonaKey);
        });
    }

    if (userInput) {
        userInput.addEventListener("keydown", (e) => {
            if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                chatForm.dispatchEvent(new Event("submit"));
            }
        });
    }

    if (chatForm) {
        chatForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            const text = userInput.value.trim();
            if (!text) return;

            companion.setCredentials(apiKeyInput.value, modelSelect.value);
            const profile = companion.getActiveProfile();

            appendMessage("user", "Traveler", text, false);
            userInput.value = "";
            setLoading(true);

            try {
                const result = await companion.askCompanion(text);
                if (obsessionVal) obsessionVal.textContent = `${result.emotion.level}%`;
                if (obsessionBar) obsessionBar.style.width = `${result.emotion.level}%`;
                if (moodIndicator) moodIndicator.textContent = result.emotion.mood;
                appendMessage("ai", profile.name, result.reply, true);

                if (voiceEngine.autoSpeak) {
                    voiceEngine.speak(result.reply, profile);
                }
            } catch (err) {
                appendMessage("ai", "System Ley Line", `⚠️ ${err.message}`, false);
            } finally {
                setLoading(false);
            }
        });
    }

    function setLoading(loading) {
        const profile = companion.getActiveProfile();
        if (userInput) userInput.disabled = loading;
        if (sendBtn) sendBtn.disabled = loading;
        if (typingStatus) {
            typingStatus.textContent = loading
                ? `${profile.name} (${MODEL_LABELS[companion.model] || companion.model}) sedang merangkai kata untukmu...`
                : profile.idleTyping;
        }
        if (!loading && userInput) userInput.focus();
    }

    function appendMessage(role, sender, rawText, useTypewriter) {
        if (!chatMessages) return;
        const profile = companion.getActiveProfile();
        const key = companion.currentPersonaKey;
        const wrapper = document.createElement("div");

        let bubbleVariant = "";
        if (role === "ai" && key === "citlali") bubbleVariant = "citlali-bubble";
        if (role === "ai" && key === "furina") bubbleVariant = "furina-bubble";

        wrapper.className = `msg-wrapper ${role} ${bubbleVariant}`;

        if (role === "ai") {
            const avatar = document.createElement("img");
            avatar.className = "chat-avatar";
            avatar.alt = profile.name;
            applyAvatarWithFallback(avatar, profile.icons);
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
        const step = 4;
        const timer = setInterval(() => {
            idx += step;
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

/* ============================================================================
   6. RESONANSI ELEMEN, RESIN, PRIMOGEMS & WISH GENSHIN ASLI
   ============================================================================ */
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
    if (primoDisplay) primoDisplay.textContent = primogems;
    if (hudPrimoDisplay) hudPrimoDisplay.textContent = primogems;
}

const addPrimoBtn = document.getElementById("add-primo-btn");
if (addPrimoBtn) addPrimoBtn.addEventListener("click", () => updatePrimogems(1600));

const hudAddPrimoBtn = document.getElementById("hud-add-primo");
if (hudAddPrimoBtn) hudAddPrimoBtn.addEventListener("click", () => updatePrimogems(1600));

const condenseResinBtn = document.getElementById("condense-resin-btn");
if (condenseResinBtn) {
    condenseResinBtn.addEventListener("click", () => {
        if (resin < 40) {
            alert("Original Resin tidak cukup (butuh 40 Resin). Tunggu pemulihan otomatis!");
            return;
        }
        resin -= 40;
        if (resinDisplay) resinDisplay.textContent = resin;
        updatePrimogems(60);
    });
}

setInterval(() => {
    if (resin < 200) {
        resin++;
        if (resinDisplay) resinDisplay.textContent = resin;
    }
}, 4000);

document.querySelectorAll(".claim-quest-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        if (btn.classList.contains("claimed")) return;
        const reward = parseInt(btn.dataset.reward, 10) || 60;
        updatePrimogems(reward);
        btn.classList.add("claimed");
        btn.textContent = "✓ Diklaim";
    });
});

const CHARACTER_ROSTER_5_STAR = [
    { name: "Kamisato Ayaka", star: 5, rateUp: true, element: "❄️ Cryo", weapon: "Sword", region: "Inazuma", title: "Frostflake Heron", constellation: "Grus Nivis", quote: "Seorang pedang bagaikan teh; setelah pahitnya tempaan, tersisa keharuman abadi.", code: "Ayaka" },
    { name: "Citlali", star: 5, rateUp: true, element: "🔮 Cryo", weapon: "Catalyst", region: "Natlan", title: "Obsidian Tzitzimitl", constellation: "Patina Anima", quote: "Bintang-bintang sudah meramalkan kedatanganmu... b-bukan berarti aku menunggumu!", code: "Citlali" },
    { name: "Furina", star: 5, rateUp: true, element: "💧 Hydro", weapon: "Sword", region: "Fontaine", title: "Endless Solo of Solitude", constellation: "Animula Choragi", quote: "Biarkan seluruh dunia bertepuk tangan untuk babak paling megah ini!", code: "Furina" },
    { name: "Raiden Shogun", star: 5, rateUp: false, element: "⚡ Electro", weapon: "Polearm", region: "Inazuma", title: "Plane of Euthymia", constellation: "Imperatrix Umbrosa", quote: "Kilat abadi menerangi keheningan Narukami.", code: "Shougun" },
    { name: "Mavuika", star: 5, rateUp: false, element: "🔥 Pyro", weapon: "Claymore", region: "Natlan", title: "Night-Igniting Flame", constellation: "Sol Invictus", quote: "Untuk Natlan, nyala api suci ini tidak akan pernah padam!", code: "Mavuika" },
    { name: "Nahida", star: 5, rateUp: false, element: "🌿 Dendro", weapon: "Catalyst", region: "Sumeru", title: "Physic of Purity", constellation: "Sapientia Oromasdis", quote: "Segala pengetahuan di bawah naungan Irminsul terhubung dalam mimpi.", code: "Nahida" },
    { name: "Zhongli", star: 5, rateUp: false, element: "🪨 Geo", weapon: "Polearm", region: "Liyue", title: "Vago Mundo", constellation: "Lapis Dei", quote: "Osmanthus wine terasa sama seperti yang kuingat... di mana mereka yang berbagi kenangan?", code: "Zhongli" },
    { name: "Kaedehara Kazuha", star: 5, rateUp: false, element: "🌪️ Anemo", weapon: "Sword", region: "Inazuma", title: "Scarlet Leaves Pursue Wild Waves", constellation: "Acer Palmatum", quote: "Awan berarak dan daun maple gugur; di mana pun angin bertiup, di situlah rumahku.", code: "Kazuha" },
    { name: "Neuvillette", star: 5, rateUp: false, element: "💧 Hydro", weapon: "Catalyst", region: "Fontaine", title: "Ordainer of Inexorable Judgment", constellation: "Leviathan Judicator", quote: "Air mata langit Fontaine akhirnya menemukan keadilannya.", code: "Neuvillette" },
    { name: "Arlecchino", star: 5, rateUp: false, element: "🔥 Pyro", weapon: "Polearm", region: "Snezhnaya", title: "Dire Balemoon", constellation: "Ignis Purgatorius", quote: "Bulan merah sabit akan membakar segala rantai takdir.", code: "Arlecchino" },
    { name: "Ganyu", star: 5, rateUp: false, element: "❄️ Cryo", weapon: "Bow", region: "Liyue", title: "Plenilune Gaze", constellation: "Sinae Unicornis", quote: "Semua demi kemakmuran Liyue dan kontrak bersama Rex Lapis.", code: "Ganyu" },
    { name: "Keqing", star: 5, rateUp: false, element: "⚡ Electro", weapon: "Sword", region: "Liyue", title: "Driving Thunder", constellation: "Trulla Cementarii", quote: "Ayo bergerak! Masa depan Liyue dibangun oleh tangan manusia sendiri.", code: "Keqing" },
    { name: "Mona", star: 5, rateUp: false, element: "💧 Hydro", weapon: "Catalyst", region: "Mondstadt", title: "Astral Reflection", constellation: "Astrolabos", quote: "Takdir manusia tertulis jelas di permukaan air dan cahaya bintang!", code: "Mona" },
    { name: "Jean", star: 5, rateUp: false, element: "🌪️ Anemo", weapon: "Sword", region: "Mondstadt", title: "Dandelion Knight", constellation: "Leo Minor", quote: "Angin, dengarkan doaku! Pedang ini untuk melindungi kebebasan Mondstadt.", code: "Qin" },
    { name: "Diluc", star: 5, rateUp: false, element: "🔥 Pyro", weapon: "Claymore", region: "Mondstadt", title: "The Dark Side of Dawn", constellation: "Noctua", quote: "Fajar akan selalu menyingsing untuk mengusir bayang-bayang malam.", code: "Diluc" },
    { name: "Tighnari", star: 5, rateUp: false, element: "🌿 Dendro", weapon: "Bow", region: "Sumeru", title: "Verdant Strider", constellation: "Vulpes Zerda", quote: "Jangan sembarangan memakan jamur liar di Hutan Avidya!", code: "Tighnari" }
];

const CHARACTER_ROSTER_4_STAR = [
    { name: "Ororon", star: 4, element: "⚡ Electro", weapon: "Bow", region: "Natlan", title: "Shadow of the Night-Wind", constellation: "Vampyrus Noctis", quote: "Nenek Citlali sering mengomel, tapi dia selalu menjaga semua orang.", code: "Olorun" },
    { name: "Thoma", star: 4, element: "🔥 Pyro", weapon: "Polearm", region: "Inazuma", title: "Protector From Afar", constellation: "Rubeum Scutum", quote: "Serahkan urusan rumah tangga Klan Kamisato dan tameng api padaku!", code: "Tohma" },
    { name: "Kujou Sara", star: 4, element: "⚡ Electro", weapon: "Bow", region: "Inazuma", title: "Crowfeather Kaburaya", constellation: "Flabellum", quote: "Demi keabadian Yang Mulia Raiden Shogun, panahku tak akan meleset.", code: "Sara" },
    { name: "Xingqiu", star: 4, element: "💧 Hydro", weapon: "Sword", region: "Liyue", title: "Juvenile Galant", constellation: "Fabulae Textile", quote: "Seni pedang Guhua mengalir tenang bagaikan hujan yang membasahi bumi.", code: "Xingqiu" },
    { name: "Bennett", star: 4, element: "🔥 Pyro", weapon: "Sword", region: "Mondstadt", title: "Trial by Fire", constellation: "Rota Calamitas", quote: "Tim Petualang Benny siap berangkat! Meski sering sial, semangatku tak pernah padam!", code: "Bennett" },
    { name: "Fischl", star: 4, element: "⚡ Electro", weapon: "Bow", region: "Mondstadt", title: "Prinzessin der Verurteilung!", constellation: "Corvus", quote: "Aku, Prinzessin der Verurteilung, turun ke dunia fana bersama Oz!", code: "Fischl" },
    { name: "Xiangling", star: 4, element: "🔥 Pyro", weapon: "Polearm", region: "Liyue", title: "Exquisite Delicacy", constellation: "Trulla", quote: "Ayo Guoba! Saatnya memasak hidangan paling pedas di Restoran Wanmin!", code: "Xiangling" },
    { name: "Sucrose", star: 4, element: "🌪️ Anemo", weapon: "Catalyst", region: "Mondstadt", title: "Harmless Sweetie", constellation: "Ampulla", quote: "Eksperimen bio-alkimia ini menghasilkan pusaran angin yang sangat stabil!", code: "Sucrose" },
    { name: "Kuki Shinobu", star: 4, element: "⚡ Electro", weapon: "Sword", region: "Inazuma", title: "Mender of Tribulations", constellation: "Tribulatio Demptio", quote: "Selama aku di sini, Geng Arataki tidak akan berbuat ulah macam-macam.", code: "Shinobu" },
    { name: "Layla", star: 4, element: "❄️ Cryo", weapon: "Sword", region: "Sumeru", title: "Fantastical Evening Star", constellation: "Luscinia", quote: "Bintang-bintang Rtawahist berputar... semoga skripsiku selesai sebelum pagi...", code: "Layla" },
    { name: "Faruzan", star: 4, element: "🌪️ Anemo", weapon: "Bow", region: "Sumeru", title: "Enigmatic Machinist", constellation: "Flosculi Implexi", quote: "Panggil aku Madam Faruzan! Pengalaman mekanik kuno seratus tahun bukan main-main.", code: "Faruzan" },
    { name: "Charlotte", star: 4, element: "❄️ Cryo", weapon: "Catalyst", region: "Fontaine", title: "Lens of Verity", constellation: "Hulda", quote: "Cekrek! Momen luar biasa ini pasti jadi berita utama di The Steambird!", code: "Charlotte" },
    { name: "Chevreuse", star: 4, element: "🔥 Pyro", weapon: "Polearm", region: "Fontaine", title: "Executor of Justice", constellation: "Sclopetum Ensiferum", quote: "Patroli Khusus Gardes akan menegakkan keadilan hingga peluru terakhir.", code: "Chevreuse" },
    { name: "Gaming", star: 4, element: "🔥 Pyro", weapon: "Claymore", region: "Liyue", title: "Leonine Vanguard", constellation: "Leo Expergiscens", quote: "Tarian Wushou membawa keberuntungan dan kehangatan dimsum ke seluruh Liyue!", code: "Gaming" },
    { name: "Kachina", star: 4, element: "🪨 Geo", weapon: "Polearm", region: "Natlan", title: "Mottled Gold", constellation: "Ochotona Princeps", quote: "Turbo Twirly siap meluncur! Aku pasti bisa membuktikan namaku di Natlan!", code: "Kachina" },
    { name: "Rosaria", star: 4, element: "❄️ Cryo", weapon: "Polearm", region: "Mondstadt", title: "Thorny Benevolence", constellation: "Spinea Corona", quote: "Biarlah bayang-bayang malam menyelesaikan pekerjaan kotor demi Mondstadt.", code: "Rosaria" }
];

let activeWishPulls = [];
let currentRevealIndex = 0;
let meteorTimeout = null;

const wishOverlay = document.getElementById("wish-cinematic-overlay");
const meteorStage = document.getElementById("wish-meteor-stage");
const meteorTrail = document.getElementById("wish-meteor-trail");
const revealStage = document.getElementById("wish-reveal-stage");
const revealBgGlow = document.getElementById("reveal-bg-glow");
const revealCharImg = document.getElementById("reveal-char-img");
const revealElement = document.getElementById("reveal-element");
const revealName = document.getElementById("reveal-name");
const revealStars = document.getElementById("reveal-stars");
const revealSubtitle = document.getElementById("reveal-subtitle");
const revealQuote = document.getElementById("reveal-quote");
const revealCounter = document.getElementById("reveal-counter");

function playWishMeteorSound(isFiveStar) {
    try {
        const ctxAudio = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctxAudio.createOscillator();
        const gain = ctxAudio.createGain();
        osc.type = isFiveStar ? "triangle" : "sine";
        osc.frequency.setValueAtTime(isFiveStar ? 440 : 330, ctxAudio.currentTime);
        osc.frequency.exponentialRampToValueAtTime(isFiveStar ? 1320 : 880, ctxAudio.currentTime + 1.4);
        gain.gain.setValueAtTime(0.16, ctxAudio.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctxAudio.currentTime + 1.8);
        osc.connect(gain);
        gain.connect(ctxAudio.destination);
        osc.start();
        osc.stop(ctxAudio.currentTime + 1.8);
    } catch (e) {}
}

function showRevealCharacter(index) {
    if (index >= activeWishPulls.length) {
        finishWishCinematic();
        return;
    }

    currentRevealIndex = index;
    const charData = activeWishPulls[index];

    if (meteorStage) meteorStage.classList.add("hidden");
    if (revealStage) revealStage.classList.remove("hidden");

    if (revealBgGlow) revealBgGlow.className = `reveal-bg-glow star-${charData.star}`;
    applyAvatarWithFallback(revealCharImg, getCharIcons(charData.code));

    if (revealElement) revealElement.textContent = `${charData.element} • ${charData.region}`;
    if (revealName) revealName.textContent = charData.name;
    if (revealStars) revealStars.textContent = "★".repeat(charData.star);
    if (revealSubtitle) revealSubtitle.textContent = `"${charData.title}" • ${charData.constellation}`;
    if (revealQuote) revealQuote.textContent = `“${charData.quote}”`;
    if (revealCounter) revealCounter.textContent = `${index + 1} / ${activeWishPulls.length} • Klik layar untuk lanjut`;
}

function finishWishCinematic() {
    clearTimeout(meteorTimeout);
    if (wishOverlay) wishOverlay.classList.add("hidden");
    if (meteorStage) meteorStage.classList.add("hidden");
    if (revealStage) revealStage.classList.add("hidden");
    renderWishSummaryGrid(activeWishPulls);
}

const skipWishBtn = document.getElementById("skip-wish-btn");
if (skipWishBtn) {
    skipWishBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        clearTimeout(meteorTimeout);
        showRevealCharacter(0);
    });
}

const skipRevealBtn = document.getElementById("skip-reveal-btn");
if (skipRevealBtn) {
    skipRevealBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        finishWishCinematic();
    });
}

if (revealStage) {
    revealStage.addEventListener("click", () => {
        showRevealCharacter(currentRevealIndex + 1);
    });
}

function renderWishSummaryGrid(pulls) {
    if (!wishResults) return;
    wishResults.innerHTML = "";
    pulls.forEach(charData => {
        const card = document.createElement("div");
        card.className = `wish-item star-${charData.star}`;
        card.innerHTML = `
            <div class="wish-card-banner-img">
                <img alt="${charData.name}">
            </div>
            <div class="wish-char-head">
                <div class="wish-stars">${"★".repeat(charData.star)} ${charData.rateUp ? "• RATE UP" : ""}</div>
                <h4>${charData.name}</h4>
                <div class="wish-char-title">"${charData.title}"</div>
            </div>
            <div class="wish-meta-tags">
                <span class="wish-tag">${charData.element}</span>
                <span class="wish-tag">⚔️ ${charData.weapon}</span>
                <span class="wish-tag">🗺️ ${charData.region}</span>
            </div>
            <p class="wish-quote">“${charData.quote}”</p>
        `;

        const imgEl = card.querySelector("img");
        applyAvatarWithFallback(imgEl, getCharIcons(charData.code));
        wishResults.appendChild(card);
    });
}

function doWish(count) {
    const cost = count * 160;
    if (primogems < cost) {
        alert("Primogems tidak cukup! Klik tombol +1600 💎 atau selesaikan Misi Harian.");
        return;
    }

    updatePrimogems(-cost);
    const pulls = [];

    for (let i = 0; i < count; i++) {
        pityCounter++;
        const rand = Math.random() * 100;
        let charData;

        const fiveStarChance = pityCounter >= 90 ? 100 : (pityCounter >= 74 ? 28 : 4.5);

        if (rand < fiveStarChance) {
            if (Math.random() < 0.60) {
                const rateUpChars = CHARACTER_ROSTER_5_STAR.filter(c => c.rateUp);
                charData = rateUpChars[Math.floor(Math.random() * rateUpChars.length)];
            } else {
                const standardFiveChars = CHARACTER_ROSTER_5_STAR.filter(c => !c.rateUp);
                charData = standardFiveChars[Math.floor(Math.random() * standardFiveChars.length)];
            }
            pityCounter = 0;
        } else {
            charData = CHARACTER_ROSTER_4_STAR[Math.floor(Math.random() * CHARACTER_ROSTER_4_STAR.length)];
        }

        pulls.push(charData);
    }

    if (pityDisplay) pityDisplay.textContent = pityCounter;

    activeWishPulls = [...pulls].sort((a, b) => b.star - a.star);
    const hasFiveStar = activeWishPulls.some(c => c.star === 5);

    if (wishOverlay) wishOverlay.classList.remove("hidden");
    if (revealStage) revealStage.classList.add("hidden");
    if (meteorStage) meteorStage.classList.remove("hidden");

    if (meteorTrail) {
        meteorTrail.className = `wish-meteor-trail ${hasFiveStar ? "gold-meteor" : "purple-meteor"}`;
        void meteorTrail.offsetWidth;
    }

    playWishMeteorSound(hasFiveStar);

    clearTimeout(meteorTimeout);
    meteorTimeout = setTimeout(() => {
        showRevealCharacter(0);
    }, 2200);
}

/* ============================================================================
   7. PARTIKEL SAKURA & SALJU + AMBIENT SOUND (WEB AUDIO)
   ============================================================================ */
const canvas = document.getElementById("particle-canvas");
const ctx = canvas ? canvas.getContext("2d") : null;
let particles = [];

function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

if (canvas) {
    for (let i = 0; i < 48; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: Math.random() * 3 + 1.5,
            dx: Math.random() * 1 - 0.5,
            dy: Math.random() * 1.2 + 0.4,
            isSakura: Math.random() > 0.5
        });
    }
}

function animateParticles() {
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.isSakura ? "rgba(255, 183, 213, 0.55)" : "rgba(180, 235, 255, 0.6)";
        ctx.fill();

        p.x += p.dx;
        p.y += p.dy;

        if (p.y > canvas.height) { p.y = -5; p.x = Math.random() * canvas.width; }
        if (p.x > canvas.width) p.x = 0;
        if (p.x < 0) p.x = canvas.width;
    });
    requestAnimationFrame(animateParticles);
}
animateParticles();

let audioCtx = null;
let bgmPlaying = false;
let bgmTimer = null;

function playGateSound() {
    try {
        const ctxAudio = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctxAudio.createOscillator();
        const gain = ctxAudio.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(523.25, ctxAudio.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1046.5, ctxAudio.currentTime + 0.8);
        gain.gain.setValueAtTime(0.15, ctxAudio.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctxAudio.currentTime + 1.2);
        osc.connect(gain);
        gain.connect(ctxAudio.destination);
        osc.start();
        osc.stop(ctxAudio.currentTime + 1.2);
    } catch (e) {}
}

const bgmToggleBtn = document.getElementById("bgm-toggle");
if (bgmToggleBtn) {
    bgmToggleBtn.addEventListener("click", function () {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        bgmPlaying = !bgmPlaying;
        this.textContent = bgmPlaying ? "🔊" : "🔇";

        if (bgmPlaying) {
            const notes = [293.66, 329.63, 349.23, 440.00, 466.16, 587.33];
            bgmTimer = setInterval(() => {
                if (!bgmPlaying) return;
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();
                osc.type = "triangle";
                osc.frequency.value = notes[Math.floor(Math.random() * notes.length)];
                gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.8);
                osc.connect(gain);
                gain.connect(audioCtx.destination);
                osc.start();
                osc.stop(audioCtx.currentTime + 1.8);
            }, 1400);
        } else {
            clearInterval(bgmTimer);
        }
    });
}
