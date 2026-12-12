const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const particlesArray = [];
const numberOfParticles = 100; 
const particleColor = 'rgba(149, 158, 164, 0.8)'; 

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = (Math.random() * 2) - 1;
        this.speedY = (Math.random() * 2) - 1;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > canvas.width || this.x < 0) {
            this.speedX = -this.speedX;
        }
        if (this.y > canvas.height || this.y < 0) {
            this.speedY = -this.speedY;
        }
    }

    draw() {
        ctx.fillStyle = particleColor;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.closePath();
        ctx.fill();
    }
}

function init() {
    for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
    }
  
    requestAnimationFrame(animate);
}

init();
animate();

const translations = {
    en: {
        bio: "I am 19 years old (or 0x13); I graduated from L.A.K., am currently studying at DBTU, and am not working at the moment.",
        socialsTitle: "Social link's",
        skillsTitle: "Skill's",
        donateModalTitle: "Donate / Support",
        cardLabel: "Credit Card (Monobank)",
        devicesTitle: "My devices",
        donateTitle: "Support Me",
        langTitle: "Switch to Russian",
        langBtnText: "RU",
        copyTitle: "Copy"
    },
    ru: {
        bio: "Мне 19 лет (или 0x13); окончил ЛАК, сейчас учусь в ДБТУ и на данный момент нигде не работаю.",
        socialsTitle: "Соцсети",
        skillsTitle: "Навыки",
        donateModalTitle: "Донат / Поддержка",
        cardLabel: "Банковская карта (Monobank)",
        devicesTitle: "Мои устройства",
        donateTitle: "Поддержать",
        langTitle: "Переключить на английский",
        langBtnText: "EN",
        copyTitle: "Скопировать"
    }
};

function applyLanguage(lang) {
    const dict = translations[lang] || translations.en;
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        if (dict[key] !== undefined) {
            el.textContent = dict[key];
        }
    });

    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
        const key = el.getAttribute('data-i18n-title');
        if (dict[key] !== undefined) {
            el.setAttribute('title', dict[key]);
        }
    });

    const langToggleBtn = document.getElementById('langToggle');
    if (langToggleBtn) {
        langToggleBtn.textContent = dict.langBtnText;
    }

    localStorage.setItem('siteLang', lang);
}

document.addEventListener('DOMContentLoaded', () => {
    const langToggleBtn = document.getElementById('langToggle');
    if (langToggleBtn) {
        const savedLang = localStorage.getItem('siteLang') || 'en';
        applyLanguage(savedLang);

        langToggleBtn.addEventListener('click', () => {
            const currentLang = localStorage.getItem('siteLang') || 'en';
            const nextLang = currentLang === 'en' ? 'ru' : 'en';
            applyLanguage(nextLang);
        });
    }

    const donateModal = document.getElementById('donateModal');
    const openDonateBtn = document.getElementById('openDonate');
    if (donateModal && openDonateBtn) {
        const closeDonateBtn = donateModal.querySelector('.close-btn');
        openDonateBtn.addEventListener('click', () => {
            donateModal.classList.add('active');
        });
        if (closeDonateBtn) {
            closeDonateBtn.addEventListener('click', () => {
                donateModal.classList.remove('active');
            });
        }
    }

    const wechatModal = document.getElementById('wechatModal');
    const openWechatBtn = document.getElementById('openWechat');
    if (wechatModal && openWechatBtn) {
        const closeWechatBtn = wechatModal.querySelector('.close-btn');
        openWechatBtn.addEventListener('click', () => {
            wechatModal.classList.add('active');
        });
        if (closeWechatBtn) {
            closeWechatBtn.addEventListener('click', () => {
                wechatModal.classList.remove('active');
            });
        }
    }

    window.addEventListener('click', (e) => {
        if (donateModal && e.target === donateModal) {
            donateModal.classList.remove('active');
        }
        if (wechatModal && e.target === wechatModal) {
            wechatModal.classList.remove('active');
        }
    });
});

function copyToClipboard(elementId, btnElement) {
    const textToCopy = document.getElementById(elementId).innerText;
    
    navigator.clipboard.writeText(textToCopy).then(() => {
        const icon = btnElement.querySelector('i');
        
        icon.classList.remove('fa-regular', 'fa-copy');
        icon.classList.add('fa-solid', 'fa-check');
        icon.style.color = '#06C755';
        
        setTimeout(() => {
            icon.classList.remove('fa-solid', 'fa-check');
            icon.classList.add('fa-regular', 'fa-copy');
            icon.style.color = '';
        }, 2000);
    }).catch(err => {
        console.error('Не удалось скопировать текст: ', err);
    });
}
