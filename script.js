// DOM Elements
const confessionBtn = document.getElementById('confession-btn');
const confessionModal = document.getElementById('confession-modal');
const closeConfession = document.getElementById('close-confession');
const yesBtn = document.getElementById('yes-btn');
const ofCourseBtn = document.getElementById('of-course-btn');
const successMessage = document.getElementById('success-message');
const musicToggle = document.getElementById('music-toggle');
const particlesContainer = document.querySelector('.particles');
const heartsContainer = document.querySelector('.floating-hearts');

// Initialize animations and interactions
document.addEventListener('DOMContentLoaded', () => {
    createParticles();
    createFloatingHearts();
    initializeEventListeners();
    initBackgroundMusic();
    startCountdown();
});

// Create animated particles
function createParticles() {
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (15 + Math.random() * 10) + 's';
        particlesContainer.appendChild(particle);
    }
}

// Create floating hearts
function createFloatingHearts() {
    const heartSymbols = ['❤️', '💕', '💖', '💗', '💝', '💘', '💞'];
    
    for (let i = 0; i < 15; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDelay = Math.random() * 20 + 's';
        heart.style.animationDuration = (20 + Math.random() * 10) + 's';
        heart.style.fontSize = (15 + Math.random() * 15) + 'px';
        heartsContainer.appendChild(heart);
    }
}

// Initialize event listeners
function initializeEventListeners() {
    // Confession button
    confessionBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        showConfession();
    });
    
    // Close confession modal
    closeConfession.addEventListener('click', hideConfession);
    
    // Final answer buttons
    yesBtn.addEventListener('click', () => showSuccess('Yes'));
    ofCourseBtn.addEventListener('click', () => showSuccess('Of course'));
    
    // Music player
    musicToggle.addEventListener('click', toggleMusic);
    
    // Close modal on outside click
    confessionModal.addEventListener('click', (e) => {
        if (e.target === confessionModal) {
            hideConfession();
        }
    });
}

// Show confession modal
function showConfession() {
    if (confessionModal.classList.contains('active')) return;

    confessionModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    requestAnimationFrame(() => {
        confessionModal.classList.add('active');
    });

    createBurstHearts();
}

// Hide confession modal
function hideConfession() {
    confessionModal.classList.remove('active');
    confessionModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    setTimeout(() => {
        const gallery = document.querySelector('.gallery');
        if (gallery) {
            gallery.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }, 400);
}

// Show success message with confetti
function showSuccess(answer) {
    successMessage.classList.add('active');
    successMessage.classList.remove('hidden');
    
    // Create confetti explosion
    createConfetti();
    
    // Create floating hearts
    createBurstHearts();
    
    // Update success message based on answer
    const successText = successMessage.querySelector('.success-text');
    if (answer === 'Yes') {
        successText.textContent = "I knew you'd say yes! You make me the happiest person alive ❤️";
    } else {
        successText.textContent = "Of course you would! We're meant to be together forever ❤️";
    }
    
    // Scroll to success message
    setTimeout(() => {
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
}

// Create confetti animation
function createConfetti() {
    const colors = ['#ff69b4', '#ff1493', '#ff69b4', '#ffb6c1', '#ffc0cb', '#ffffff'];
    
    for (let i = 0; i < 100; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDuration = (2 + Math.random() * 2) + 's';
            confetti.style.width = (5 + Math.random() * 10) + 'px';
            confetti.style.height = (5 + Math.random() * 10) + 'px';
            document.body.appendChild(confetti);
            
            // Remove confetti after animation
            setTimeout(() => {
                confetti.remove();
            }, 4000);
        }, i * 30);
    }
}

// Create burst of hearts
function createBurstHearts() {
    const heartSymbols = ['❤️', '💕', '💖', '💗', '💝'];
    
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.style.position = 'fixed';
            heart.style.left = '50%';
            heart.style.top = '50%';
            heart.style.transform = 'translate(-50%, -50%)';
            heart.style.fontSize = '30px';
            heart.style.zIndex = '9999';
            heart.style.pointerEvents = 'none';
            heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
            heart.style.animation = `burst-heart 2s ease-out forwards`;
            
            // Random direction
            const angle = (Math.PI * 2 * i) / 20;
            const velocity = 200 + Math.random() * 200;
            const dx = Math.cos(angle) * velocity;
            const dy = Math.sin(angle) * velocity;
            
            heart.style.setProperty('--dx', dx + 'px');
            heart.style.setProperty('--dy', dy + 'px');
            
            document.body.appendChild(heart);
            
            setTimeout(() => {
                heart.remove();
            }, 2000);
        }, i * 50);
    }
}

// Add burst heart animation
const style = document.createElement('style');
style.textContent = `
    @keyframes burst-heart {
        0% {
            transform: translate(-50%, -50%) scale(0);
            opacity: 1;
        }
        50% {
            transform: translate(calc(-50% + var(--dx)), calc(-50% + var(--dy))) scale(1);
            opacity: 1;
        }
        100% {
            transform: translate(calc(-50% + var(--dx) * 1.5), calc(-50% + var(--dy) * 1.5)) scale(0.5);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Music player — autoplay with fade; click-anywhere fallback; mute/unmute toggle
let bgMusic = null;
let isMuted = false;
let musicStarted = false;
let fadeFrame = null;

const MUSIC_TARGET_VOLUME = 0.22;
const MUSIC_FADE_MS = 2200;

const musicIcon = document.getElementById('music-icon');
const musicLabel = document.getElementById('music-label');

function initBackgroundMusic() {
    bgMusic = document.getElementById('bg-music');
    if (!bgMusic) return;

    bgMusic.volume = 0;
    attemptAutoplay();

    document.addEventListener('click', startMusicOnUserGesture, { once: false });
    document.addEventListener('touchstart', startMusicOnUserGesture, { once: false, passive: true });
    document.addEventListener('keydown', startMusicOnUserGesture, { once: false });
}

function startMusicOnUserGesture() {
    if (!musicStarted && bgMusic && bgMusic.paused) {
        attemptAutoplay();
    }
}

function attemptAutoplay() {
    if (!bgMusic || musicStarted) return;

    bgMusic.play()
        .then(() => {
            musicStarted = true;
            isMuted = false;
            musicToggle.classList.add('playing');
            updateMusicButton();
            fadeMusicVolume(0, MUSIC_TARGET_VOLUME, MUSIC_FADE_MS);
        })
        .catch(() => {
            // Browser blocked autoplay — will retry on next user interaction
        });
}

function toggleMusic() {
    if (!bgMusic) return;

    if (!musicStarted || bgMusic.paused) {
        attemptAutoplay();
        return;
    }

    isMuted = !isMuted;

    if (isMuted) {
        fadeMusicVolume(bgMusic.volume, 0, MUSIC_FADE_MS);
        musicToggle.classList.remove('playing');
    } else {
        musicToggle.classList.add('playing');
        fadeMusicVolume(bgMusic.volume, MUSIC_TARGET_VOLUME, MUSIC_FADE_MS);
    }

    updateMusicButton();
}

function updateMusicButton() {
    if (!musicIcon || !musicLabel) return;

    if (isMuted) {
        musicIcon.textContent = '🔇';
        musicLabel.textContent = 'Unmute';
        musicToggle.setAttribute('aria-label', 'Unmute music');
        musicToggle.title = 'Unmute';
    } else {
        musicIcon.textContent = '🔊';
        musicLabel.textContent = 'Mute';
        musicToggle.setAttribute('aria-label', 'Mute music');
        musicToggle.title = 'Mute';
    }
}

function fadeMusicVolume(from, to, durationMs, onComplete) {
    if (!bgMusic) return;
    if (fadeFrame) cancelAnimationFrame(fadeFrame);

    const start = performance.now();

    function step(now) {
        const t = Math.min((now - start) / durationMs, 1);
        const eased = t * t * (3 - 2 * t);
        bgMusic.volume = from + (to - from) * eased;

        if (t < 1) {
            fadeFrame = requestAnimationFrame(step);
        } else {
            fadeFrame = null;
            if (onComplete) onComplete();
        }
    }

    fadeFrame = requestAnimationFrame(step);
}

// Countdown functionality (safe if #days element is absent — inline timer may be used instead)
function startCountdown() {
    const daysEl = document.getElementById('days');
    if (!daysEl) return;

    const startDate = new Date('2024-01-01T00:00:00');

    function updateCountdown() {
        const now = new Date();
        const diff = now - startDate;

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        daysEl.textContent = days;

        const hoursEl = document.getElementById('hours');
        const minutesEl = document.getElementById('minutes');
        const secondsEl = document.getElementById('seconds');
        if (hoursEl) hoursEl.textContent = hours;
        if (minutesEl) minutesEl.textContent = minutes;
        if (secondsEl) secondsEl.textContent = seconds;
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// Add smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add parallax effect to hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Add hover effects to polaroid cards
document.querySelectorAll('.polaroid-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'rotate(0deg) scale(1.05)';
    });
    
    card.addEventListener('mouseleave', function() {
        const index = Array.from(this.parentNode.children).indexOf(this);
        if (index % 2 === 0) {
            this.style.transform = 'rotate(-2deg)';
        } else {
            this.style.transform = 'rotate(2deg)';
        }
    });
});

// Add intersection observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe timeline items and gallery cards
document.querySelectorAll('.timeline-item, .polaroid-card, .countdown-item').forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(30px)';
    item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(item);
});

// Add typing effect restart on visibility
const typewriterElements = document.querySelectorAll('.typewriter');
const typewriterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('typed')) {
            entry.target.classList.add('typed');
            // Reset animation
            entry.target.style.animation = 'none';
            entry.target.offsetHeight; // Trigger reflow
            entry.target.style.animation = null;
        }
    });
}, { threshold: 0.5 });

typewriterElements.forEach(element => {
    typewriterObserver.observe(element);
});

// Add keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (confessionModal.classList.contains('active')) {
            hideConfession();
        }
        if (successMessage.classList.contains('active')) {
            successMessage.classList.remove('active');
            setTimeout(() => {
                successMessage.classList.add('hidden');
            }, 500);
        }
    }
});

// Add touch support for mobile
let touchStartY = 0;
let touchEndY = 0;

document.addEventListener('touchstart', (e) => {
    touchStartY = e.changedTouches[0].screenY;
});

document.addEventListener('touchend', (e) => {
    touchEndY = e.changedTouches[0].screenY;
    handleSwipe();
});

function handleSwipe() {
    if (touchEndY < touchStartY - 50) {
        // Swipe up - scroll to next section
        const currentSection = document.elementFromPoint(window.innerWidth / 2, window.innerHeight / 2);
        const nextSection = currentSection?.nextElementSibling;
        if (nextSection) {
            nextSection.scrollIntoView({ behavior: 'smooth' });
        }
    }
    
    if (touchEndY > touchStartY + 50) {
        // Swipe down - scroll to previous section
        const currentSection = document.elementFromPoint(window.innerWidth / 2, window.innerHeight / 2);
        const prevSection = currentSection?.previousElementSibling;
        if (prevSection) {
            prevSection.scrollIntoView({ behavior: 'smooth' });
        }
    }
}
