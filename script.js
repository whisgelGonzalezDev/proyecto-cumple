// ===== Partículas de fondo =====
function createParticles() {
    const container = document.getElementById('particles');
    const particleCount = 30;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (12 + Math.random() * 8) + 's';
        container.appendChild(particle);
    }
}

// ===== Animación al hacer scroll =====
function initScrollAnimations() {
    const sections = document.querySelectorAll('.section');
    const polaroids = document.querySelectorAll('.polaroid.animate-reveal');
    const observerOptions = {
        threshold: 0.05,
        rootMargin: '0px 0px -30px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));
    polaroids.forEach(item => observer.observe(item));
}

// ===== Lightbox =====
function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = lightbox?.querySelector('.lightbox-img');
    const closeBtn = lightbox?.querySelector('.lightbox-close');

    document.querySelectorAll('.polaroid img, .polaroid-float img').forEach(img => {
        img.parentElement.addEventListener('click', (e) => {
            e.stopPropagation();
            if (lightboxImg) {
                lightboxImg.src = img.src;
                lightboxImg.alt = img.alt;
                lightbox.classList.add('active');
            }
        });
    });

    function closeLightbox() {
        lightbox?.classList.remove('active');
    }

    closeBtn?.addEventListener('click', closeLightbox);
    lightbox?.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeLightbox();
    });
}

// ===== Navegación suave =====
document.querySelectorAll('.nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return; // Los manejamos aparte
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== Botón Aniversario =====
const ANIVERSARY_DATE = new Date(new Date().getFullYear(), 1, 14, 0, 0, 0); // 14 Feb

function isAniversarioUnlocked() {
    return new Date() >= ANIVERSARY_DATE;
}

function handleAniversarioClick(e) {
    e.preventDefault();
    if (isAniversarioUnlocked()) {
        window.location.href = 'aniversario.html';
    } else {
        document.getElementById('modal-aniversario').classList.add('active');
        updateModalCountdown();
    }
}

function closeModal() {
    document.getElementById('modal-aniversario').classList.remove('active');
}

function updateModalCountdown() {
    const now = new Date();
    const diff = ANIVERSARY_DATE - now;

    if (diff <= 0) {
        window.location.href = 'aniversario.html';
        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    const daysEl = document.getElementById('modal-days');
    const hoursEl = document.getElementById('modal-hours');
    const minutesEl = document.getElementById('modal-minutes');
    const secondsEl = document.getElementById('modal-seconds');

    if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
    if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
    if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
    if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');
}

// ===== Botón Tócame y Jardín de Girasoles =====
function initTocame() {
    const btn = document.getElementById('tocame-btn');
    const gardenView = document.getElementById('garden-view');
    const gardenClose = document.getElementById('garden-close');

    if (!btn || !gardenView) return;

    let escapeCount = 0;
    const POSITIONS = [
        { x: '-120px', y: '-40px' },
        { x: '100px', y: '20px' },
        { x: '-80px', y: '60px' }
    ];

    btn.addEventListener('click', (e) => {
        e.preventDefault();
        if (btn.classList.contains('ready')) {
            gardenView.classList.add('active');
            return;
        }
        if (escapeCount < 3) {
            btn.style.transform = `translate(${POSITIONS[escapeCount].x}, ${POSITIONS[escapeCount].y})`;
            escapeCount++;
            if (escapeCount >= 3) {
                setTimeout(() => {
                    btn.style.transform = 'translate(0, 0)';
                    btn.classList.add('ready');
                }, 300);
            }
        }
    });

    gardenClose?.addEventListener('click', () => {
        gardenView.classList.remove('active');
    });

    gardenView.addEventListener('click', (e) => {
        if (e.target === gardenView) gardenView.classList.remove('active');
    });
}

// ===== Inicialización =====
document.addEventListener('DOMContentLoaded', () => {
    createParticles();
    initScrollAnimations();
    initLightbox();
    initTocame();

    // Botones de aniversario
    ['btn-aniversario', 'hero-btn-aniversario', 'footer-btn-aniversario'].forEach(id => {
        const btn = document.getElementById(id);
        if (btn) btn.addEventListener('click', handleAniversarioClick);
    });

    // Cerrar modal
    document.getElementById('modal-close').addEventListener('click', closeModal);
    document.getElementById('modal-aniversario').addEventListener('click', (e) => {
        if (e.target === e.currentTarget) closeModal();
    });

    // Countdown del modal: actualizar cada segundo cuando está visible
    const modal = document.getElementById('modal-aniversario');
    let modalCountdownInterval;
    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.attributeName === 'class') {
                if (modal.classList.contains('active')) {
                    updateModalCountdown();
                    modalCountdownInterval = setInterval(updateModalCountdown, 1000);
                } else {
                    clearInterval(modalCountdownInterval);
                }
            }
        });
    });
    observer.observe(modal, { attributes: true });
});
