document.addEventListener('DOMContentLoaded', () => {
    // Initialize AOS
    AOS.init({
        duration: 800,
        once: true,
        offset: 100,
    });

    // Hamburger Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const nav = document.querySelector('nav');
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        nav.classList.toggle('active');
    });

    // Close mobile menu when a nav link is clicked
    document.querySelectorAll('nav ul li a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            nav.classList.remove('active');
        });
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Register Overlay Toggle
    const signinButton = document.getElementById('signinButton');
    const participateButton = document.getElementById('participateButton');
    const registerOverlay = document.getElementById('registerOverlay');
    const closeRegister = document.getElementById('closeRegister');

    signinButton.addEventListener('click', () => {
        registerOverlay.classList.add('active');
        registerOverlay.setAttribute('aria-hidden', 'false');
    });

    participateButton.addEventListener('click', () => {
        registerOverlay.classList.add('active');
        registerOverlay.setAttribute('aria-hidden', 'false');
    });

    closeRegister.addEventListener('click', () => {
        registerOverlay.classList.remove('active');
        registerOverlay.setAttribute('aria-hidden', 'true');
    });

    // Close overlay when clicking outside the register card
    registerOverlay.addEventListener('click', (e) => {
        if (e.target === registerOverlay) {
            registerOverlay.classList.remove('active');
            registerOverlay.setAttribute('aria-hidden', 'true');
        }
    });

    // FAQ Toggle
    document.querySelectorAll('.faq-question').forEach(button => {
        button.addEventListener('click', () => {
            const faqItem = button.parentElement;
            const isActive = faqItem.classList.contains('active');
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
                item.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
            });
            if (!isActive) {
                faqItem.classList.add('active');
                button.setAttribute('aria-expanded', 'true');
            }
        });
    });

    // Countdown Timer
    const timer = document.getElementById('timer');
    const eventDate = new Date('2026-06-12T00:00:00').getTime();

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = eventDate - now;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        timer.textContent = `${days}d ${hours}h ${minutes}m ${seconds}s`;

        if (distance < 0) {
            clearInterval(countdownInterval);
            timer.textContent = 'Event Started!';
        }
    }

    const countdownInterval = setInterval(updateCountdown, 1000);

    // Parallax Effect
    document.addEventListener('scroll', () => {
        document.querySelectorAll('.parallax').forEach(element => {
            const speed = element.getAttribute('data-speed');
            const yPos = -(window.pageYOffset * speed / 10);
            element.style.transform = `translateY(${yPos}px)`;
        });
    });

    // Header scroll effect
    window.addEventListener('scroll', () => {
        const header = document.querySelector('header');
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Language Selector (Placeholder functionality)
    const languageSelect = document.getElementById('languageSelect');
    languageSelect.addEventListener('change', (e) => {
        const selectedLang = e.target.value;
        // Placeholder for language switching logic
        console.log(`Language changed to: ${selectedLang}`);
        // Implement actual language switching here (e.g., load translated content)
    });
});