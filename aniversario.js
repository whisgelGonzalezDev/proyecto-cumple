// ===== Lógica de Aniversario: Countdown y Desbloqueo =====
// Fecha objetivo: 14 de Febrero (día del aniversario)
// Se desbloquea a las 00:00 del 14 de Febrero

const ANIVERSARY_DATE = new Date(new Date().getFullYear(), 1, 14, 0, 0, 0); // 14 Feb, 00:00

function isUnlocked() {
    return new Date() >= ANIVERSARY_DATE;
}

function updateCountdown() {
    const now = new Date();
    const diff = ANIVERSARY_DATE - now;

    if (diff <= 0) {
        showUnlockedView();
        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

function showUnlockedView() {
    const countdownView = document.getElementById('countdown-view');
    const enterView = document.getElementById('enter-view');

    if (countdownView) countdownView.classList.add('hidden');
    if (enterView) enterView.classList.remove('hidden');
}

function showContent() {
    const enterView = document.getElementById('enter-view');
    const content = document.getElementById('content');

    if (enterView) enterView.classList.add('hidden');
    if (content) {
        content.classList.remove('hidden');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function init() {
    if (isUnlocked()) {
        document.getElementById('countdown-view').classList.add('hidden');
        document.getElementById('enter-view').classList.remove('hidden');

        document.getElementById('enter-btn').addEventListener('click', (e) => {
            e.preventDefault();
            showContent();
        });

        // Si viene con #content en la URL, mostrar contenido directamente
        if (window.location.hash === '#content') {
            showContent();
        }
    } else {
        updateCountdown();
        setInterval(updateCountdown, 1000);
    }
}

// Partículas
function createParticles() {
    const container = document.getElementById('particles');
    if (!container) return;

    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (12 + Math.random() * 8) + 's';
        container.appendChild(particle);
    }
}

function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = lightbox?.querySelector('.lightbox-img');
    const closeBtn = lightbox?.querySelector('.lightbox-close');

    document.querySelectorAll('.polaroid-float img').forEach(img => {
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

document.addEventListener('DOMContentLoaded', () => {
    createParticles();
    init();
    initLightbox();

    // Scroll animations para cuando el contenido está desbloqueado
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.section').forEach(el => observer.observe(el));
});
