/**
 * GreenTech Smart Farms - Decorative Scroll-Driven & Interaction Transitions
 */
document.addEventListener('DOMContentLoaded', () => {
    initHeroAnimations();
    initScrollReveal();
    initCounterAnimations();
    initButtonRipples();
});

// Onload Hero Section Sequencing
function initHeroAnimations() {
    const title = document.querySelector('.hero-text');
    const desc = document.querySelector('.hero-desc');
    const btns = document.querySelector('.hero-btns');

    if (title) {
        setTimeout(() => {
            title.style.transition = 'all 1s cubic-bezier(0.16, 1, 0.3, 1)';
            title.style.opacity = '1';
            title.style.transform = 'translateY(0)';
        }, 200);
    }
    if (desc) {
        desc.style.transform = 'translateY(20px)';
        setTimeout(() => {
            desc.style.transition = 'all 1s cubic-bezier(0.16, 1, 0.3, 1)';
            desc.style.opacity = '1';
            desc.style.transform = 'translateY(0)';
        }, 500);
    }
    if (btns) {
        btns.style.transform = 'translateY(20px)';
        setTimeout(() => {
            btns.style.transition = 'all 1s cubic-bezier(0.16, 1, 0.3, 1)';
            btns.style.opacity = '1';
            btns.style.transform = 'translateY(0)';
        }, 800);
    }
}

// Scroll Reveal Transition Mechanism using Intersection Observer
function initScrollReveal() {
    const items = document.querySelectorAll('.fade-in-scroll');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    items.forEach(item => observer.observe(item));
}

// Dynamic Numerical Statistical Counter Incrementor
function initCounterAnimations() {
    const counters = document.querySelectorAll('.counter');
    if (counters.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'), 10);
                let current = 0;
                const duration = 2000; // 2 seconds execution duration
                const increment = target / (duration / 16); // ~60fps performance check

                const updateCount = () => {
                    current += increment;
                    if (current < target) {
                        counter.innerText = Math.ceil(current);
                        requestAnimationFrame(updateCount);
                    } else {
                        counter.innerText = target;
                    }
                };
                
                updateCount();
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

// Button Ripple Effect Generation Handler
function initButtonRipples() {
    const targetButtons = document.querySelectorAll('.btn-ripple');

    targetButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const ripple = document.createElement('span');
            ripple.className = 'ripple-effect';
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;

            this.appendChild(ripple);

            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}