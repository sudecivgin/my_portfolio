// ---------- Turkish texts (English is already in the page) ----------
const TR = {
    'role': 'Mobil Geliştirici · Bilgisayar Mühendisi',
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
