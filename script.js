// ---------- Turkish texts (English is already in the page) ----------
const TR = {
    'role': 'Mobil ve Yapay Zekâ Geliştirici',
    'tagline': 'React Native ile iOS ve Android uygulamaları geliştiriyorum; yapay zekâ ve deep learning üzerine de çalışıyorum.',

    'nav.about': 'Hakkımda',
    'nav.experience': 'Deneyim',
    'nav.projects': 'Projeler',
    'nav.skills': 'Yetenekler',
    'nav.education': 'Eğitim',
    'nav.programs': 'Programlar',
    'nav.contact': 'İletişim',

    'about.1': '<strong>Düzce Üniversitesi</strong> mezunu bir <strong>Bilgisayar Mühendisiyim</strong> ve <strong>mobil geliştirici</strong> olarak çalışıyorum. <strong>React Native</strong> ve TypeScript ile <strong>iOS ve Android uygulamaları</strong> geliştiriyorum; <strong>web ve backend</strong> tarafında da çalışıyorum.',
    'about.2': 'İşte production uygulamalara yapay zekâ özellikleri ekliyorum: <strong>LLM API\'leri</strong>, <strong>AI agent\'lar</strong>, tool calling ve <strong>RAG</strong>. Kullanıcının gerçekten işine yarayan ve bakımı kolay çözümler üretmeyi önemsiyorum.',
    'about.3': 'İş dışında yapay zekâ ve deep learning projeleri geliştiriyorum: LLM agent\'lar, bu agent\'lara yönelik saldırılar ve savunmalar, görüntüler için deep learning modelleri. Odağım mobil ile yapay zekânın kesiştiği alan: <strong>cihaz üzerinde çalışan yapay zekâ</strong> ve güvenli <strong>mobil AI agent\'ları</strong>.',

    'date.job': 'Tem 2025 – Ara 2026',
    'date.qnb': 'Ağu – Eyl 2025',
    'date.ecording': 'Ağu – Eyl 2024',
    'date.ford': 'Haz – Ağu 2025',
    'date.yea': 'Nis – Tem 2024',

    'job.title': 'Mobil Geliştirici · Mobiva Teknoloji A.Ş.',
    'job.sub': 'Tam zamanlı · Mobil, web ve backend. Uzun dönem stajyer olarak başladım.',
    'job.b1': 'React Native (TypeScript) uygulamalarının iOS ve Android sürümlerinde yeni özellik geliştirme, hata giderme ve hotfix yaptım.',
    'job.b2': 'AWS Bedrock üzerindeki LLM API\'lerini bağlayarak uygulamalara yapay zekâ özellikleri ekledim.',
    'job.b3': 'Firebase (Auth, Remote Config, Crashlytics), Google Analytics, push bildirimleri ve Stripe ödeme ve aboneliklerini entegre ettim.',

    'qnb.title': 'BT Stajyeri · QNB Türkiye',
    'qnb.text': 'Kurumsal ekiplerden fintech uygulamalarında yapay zekâ kullanımı, AI destekli müşteri deneyimi ve güvenli, ölçeklenebilir finansal sistemler üzerine bilgi ve deneyim kazandım.',
    'ecording.title': 'Web Geliştirme Stajyeri · Ecording',
    'ecording.text': 'React (hooks, state yönetimi), HTML5, CSS3 ve Bootstrap ile responsive bir web uygulaması geliştirdim; Git ve GitHub ile ekip halinde çalıştım.',

    'meta.research': 'Yapay zekâ · Araştırma',
    'meta.dl': 'Yapay zekâ · Deep learning',
    'meta.agents': 'Yapay zekâ · Agent\'lar',
    'meta.mobilefs': 'Mobil · Full stack',
    'meta.mobile': 'Mobil',

    'p.llm': 'Telefonu kontrol eden LLM agent\'lara yönelik prompt injection saldırıları ve savunmaları; saldırı başarısı ve görev başarısıyla ölçülüyor.',
    'p.moa': 'Hücre mikroskobu görüntülerinden bir ilacın etki mekanizmasını tahmin etme; veri sızıntısını hesaba katan bir değerlendirmeyle.',
    'p.bankmate': 'RAG, güvenlik katmanları, kişisel veri maskeleme ve MCP sunucusu içeren çok ajanlı yapay zekâ bankacılık asistanı.',
    'p.assistant': 'Gemini, Docker, Redis ve RabbitMQ kullanan kendi .NET backend\'i olan, çapraz platform yapay zekâ asistanı uygulaması.',
    'p.movie': 'TMDB API ile film ve dizi uygulaması: arama, favoriler ve içerik keşfi.',
    'p.rick': 'Arama, detay sayfaları ve sayfalama içeren karakter uygulaması.',
    'more': 'Tüm projeler GitHub\'da',

    'skills.mobile': 'Mobil',
    'skills.backend': 'Backend ve Web',
    'skills.tools': 'DevOps ve Araçlar',

    'edu.title': 'Bilgisayar Mühendisliği (Lisans)',
    'edu.text': 'Düzce Üniversitesi · GNO 3.24',
    'ford.title': 'Gelecek Hayalim Programı · Ford Otosan',
    'ford.text': 'STEM alanındaki kadınlara yönelik teknoloji ve inovasyon programı; veri bilimi ve mobil uygulama geliştirme odaklı.',
    'yea.text': 'Yapay zekâ ve yazılım odaklı gelişim programı.',

    'contact.text': 'Bir sorunuz ya da fikriniz mi var? Bana mesaj gönderin ya da doğrudan <a class="inline-link" href="mailto:cvgnsude57@gmail.com">e-posta</a> ile yazın.',
    'contact.send': 'Mesaj gönder',
    'ph.name': 'Ad',
    'ph.email': 'E-posta',
    'ph.subject': 'Konu',
    'ph.message': 'Mesajınız',
};

// ---------- language ----------
const textEls = document.querySelectorAll('[data-i18n]');
const phEls = document.querySelectorAll('[data-i18n-ph]');
textEls.forEach((el) => { el.dataset.en = el.innerHTML; });
phEls.forEach((el) => { el.dataset.en = el.placeholder; });

const langBtn = document.getElementById('lang-toggle');

function setLang(lang) {
    textEls.forEach((el) => {
        el.innerHTML = lang === 'tr' ? TR[el.dataset.i18n] : el.dataset.en;
    });
    phEls.forEach((el) => {
        el.placeholder = lang === 'tr' ? TR[el.dataset.i18nPh] : el.dataset.en;
    });
    document.documentElement.lang = lang;
    langBtn.textContent = lang === 'tr' ? 'EN' : 'TR';
    langBtn.setAttribute('aria-label', lang === 'tr' ? 'Switch to English' : 'Türkçeye geç');
    localStorage.setItem('lang', lang);
}

const savedLang = localStorage.getItem('lang') ||
    (navigator.language.toLowerCase().startsWith('tr') ? 'tr' : 'en');
setLang(savedLang);
langBtn.addEventListener('click', () => {
    setLang(document.documentElement.lang === 'tr' ? 'en' : 'tr');
});

// ---------- name: typing effect ----------
const typed = document.querySelector('.typed');
const fullName = typed.textContent;
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    typed.textContent = '';
    let i = 0;
    const typeNext = () => {
        typed.textContent = fullName.slice(0, ++i);
        if (i < fullName.length) setTimeout(typeNext, 95);
    };
    setTimeout(typeNext, 400);
}

// ---------- theme ----------
document.getElementById('theme-toggle').addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    localStorage.setItem('theme', next);
});

// ---------- soft light that follows the mouse ----------
const spotlight = document.querySelector('.spotlight');
window.addEventListener('pointermove', (e) => {
    spotlight.style.setProperty('--x', e.clientX + 'px');
    spotlight.style.setProperty('--y', e.clientY + 'px');
});

// ---------- highlight the section you are reading in the left menu ----------
const links = document.querySelectorAll('.nav a');
const sections = [...links].map((a) => document.querySelector(a.getAttribute('href')));

function updateActive() {
    let current = sections[0];
    for (const s of sections) {
        if (s.getBoundingClientRect().top <= window.innerHeight * 0.35) current = s;
    }
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) {
        current = sections[sections.length - 1];
    }
    links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + current.id));
}

window.addEventListener('scroll', updateActive, { passive: true });
updateActive();

// ---------- space background ----------
// One canvas: drifting stars, a slow comet crossing now and then, and the odd
// fast shooting star.
(function () {
    const canvas = document.getElementById('stars');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

    let w = 0, h = 0, stars = [], comet = null, shot = null;
    let nextComet = 8000, nextShot = 4000, last = 0, frame = null;
    let rgb = '226, 232, 240', maxAlpha = 1;

    function readTheme() {
        const css = getComputedStyle(document.documentElement);
        rgb = (css.getPropertyValue('--star') || '226, 232, 240').trim();
        maxAlpha = parseFloat(css.getPropertyValue('--star-alpha')) || 1;
    }

    // ----- stars -----
    function star(atTop) {
        const z = Math.random();                 // 0 = far and faint, 1 = near and bright
        return {
            x: Math.random() * w,
            y: atTop ? Math.random() * h : h + 4,
            z,
            r: 0.4 + z * 1.1,
            vx: -(3 + z * 14),                   // px per second, drifting left
            vy: -(8 + z * 26),                   // and upwards
            phase: Math.random() * Math.PI * 2,  // twinkle
            speed: 0.5 + Math.random() * 1.2,
            tint: Math.random() < 0.12,          // a few in the accent colour
        };
    }

    // ----- a comet crossing, slowly, with a long soft tail -----
    function drawComet(c) {
        const a = maxAlpha * Math.sin(Math.PI * Math.min(c.t, 1)) * 0.8;
        const tx = c.x - c.dx * c.len, ty = c.y - c.dy * c.len;
        ctx.save();
        const g = ctx.createLinearGradient(c.x, c.y, tx, ty);
        g.addColorStop(0, `rgba(${rgb}, ${a * 0.8})`);
        g.addColorStop(0.4, `rgba(${rgb}, ${a * 0.18})`);
        g.addColorStop(1, `rgba(${rgb}, 0)`);
        ctx.strokeStyle = g;
        ctx.lineWidth = 2.4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(c.x, c.y);
        ctx.lineTo(tx, ty);
        ctx.stroke();

        const head = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, 7);
        head.addColorStop(0, `rgba(${rgb}, ${a})`);
        head.addColorStop(1, `rgba(${rgb}, 0)`);
        ctx.fillStyle = head;
        ctx.beginPath();
        ctx.arc(c.x, c.y, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }

    // ----- one frame -----
    function paint() {
        ctx.clearRect(0, 0, w, h);

        for (const s of stars) {
            const a = maxAlpha * (0.35 + 0.65 * s.z) * (0.65 + 0.35 * Math.sin(s.phase));
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.fillStyle = s.tint ? `rgba(94, 234, 212, ${a})` : `rgba(${rgb}, ${a})`;
            ctx.fill();
        }

        if (comet) drawComet(comet);

        if (shot) {
            const a = maxAlpha * Math.sin(Math.PI * shot.t) * 0.9;
            const g = ctx.createLinearGradient(
                shot.x, shot.y, shot.x - shot.dir * shot.len, shot.y - shot.len * 0.45);
            g.addColorStop(0, `rgba(${rgb}, ${a})`);
            g.addColorStop(1, `rgba(${rgb}, 0)`);
            ctx.strokeStyle = g;
            ctx.lineWidth = 1.6;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(shot.x, shot.y);
            ctx.lineTo(shot.x - shot.dir * shot.len, shot.y - shot.len * 0.45);
            ctx.stroke();
        }
    }

    function step(dt) {
        for (const s of stars) {
            s.x += s.vx * dt;
            s.y += s.vy * dt;
            s.phase += s.speed * dt;
            if (s.y < -4 || s.x < -4) Object.assign(s, star(false), { x: Math.random() * w });
        }

        nextComet -= dt * 1000;
        if (!comet && nextComet <= 0) {
            const down = Math.random() < 0.5;
            const dir = Math.random() < 0.5 ? 1 : -1;
            const ang = (down ? 0.3 : -0.22) + (Math.random() - 0.5) * 0.12;
            comet = {
                x: dir > 0 ? -120 : w + 120,
                y: h * (0.08 + Math.random() * 0.5),
                dx: dir * Math.cos(ang),
                dy: Math.sin(ang),
                len: 150 + Math.random() * 110,
                speed: 70 + Math.random() * 45,  // px per second: it takes its time
                t: 0,
            };
            nextComet = 28000 + Math.random() * 30000;
        }
        if (comet) {
            comet.x += comet.dx * comet.speed * dt;
            comet.y += comet.dy * comet.speed * dt;
            comet.t += dt / 6;                   // fades in and out over its crossing
            if (comet.x < -400 || comet.x > w + 400 || comet.y > h + 300 || comet.t > 1) comet = null;
        }

        nextShot -= dt * 1000;
        if (!shot && nextShot <= 0) {
            shot = {
                x: w * (0.15 + Math.random() * 0.7),
                y: h * Math.random() * 0.4,
                dir: Math.random() < 0.5 ? 1 : -1,
                len: 90 + Math.random() * 120,
                t: 0,
            };
            nextShot = 9000 + Math.random() * 12000;
        }
        if (shot) {
            shot.t += dt / 0.75;                 // lives for three quarters of a second
            if (shot.t >= 1) {
                shot = null;
            } else {
                shot.x += shot.dir * 900 * dt;
                shot.y += 900 * 0.45 * dt;
            }
        }
    }

    function draw(now) {
        step(Math.min((now - last) / 1000, 0.05));   // clamped after a background tab
        last = now;
        paint();
        frame = requestAnimationFrame(draw);
    }

    function stop() {
        if (frame) cancelAnimationFrame(frame);
        frame = null;
    }

    function start() {
        if (frame) return;
        last = performance.now();
        frame = requestAnimationFrame(draw);
    }

    function resize() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = window.innerWidth;
        h = window.innerHeight;
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        stars = Array.from({ length: Math.round(Math.min(300, (w * h) / 6500)) }, () => star(true));
    }

    function render() {
        readTheme();
        if (reduce.matches) {                    // one still sky, no movement at all
            stop();
            comet = shot = null;
            paint();
        } else {
            start();
        }
    }

    readTheme();
    resize();
    render();

    let t;
    window.addEventListener('resize', () => {
        clearTimeout(t);
        t = setTimeout(() => { resize(); render(); }, 150);
    });
    reduce.addEventListener('change', render);
    document.addEventListener('visibilitychange', () => {
        document.hidden ? stop() : render();
    });
    // follow the light/dark switch
    new MutationObserver(() => { readTheme(); if (reduce.matches) paint(); })
        .observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
})();
