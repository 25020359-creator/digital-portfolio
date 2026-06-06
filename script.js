// JavaScript - Digital Portfolio Interaction

document.addEventListener('DOMContentLoaded', () => {
    // 1. Theme Toggle Management
    const themeToggleBtn = document.getElementById('theme-toggle');
    const bodyElement = document.body;

    // Check saved local storage theme choice
    const savedTheme = localStorage.getItem('portfolio-theme');
    if (savedTheme) {
        bodyElement.className = savedTheme;
    } else {
        bodyElement.className = 'dark-theme'; // default standard dark-theme
    }

    themeToggleBtn.addEventListener('click', () => {
        if (bodyElement.classList.contains('dark-theme')) {
            bodyElement.classList.replace('dark-theme', 'light-theme');
            localStorage.setItem('portfolio-theme', 'light-theme');
        } else {
            bodyElement.classList.replace('light-theme', 'dark-theme');
            localStorage.setItem('portfolio-theme', 'dark-theme');
        }
    });

    // 2. Animate Skill Progress Bars on Viewport Enter
    const progressBars = document.querySelectorAll('.progress-bar');
    
    const animateProgress = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const targetValue = bar.getAttribute('data-progress');
                bar.style.width = targetValue;
                observer.unobserve(bar); // Stop observing once animated
            }
        });
    };

    const progressObserver = new IntersectionObserver(animateProgress, {
        root: null,
        threshold: 0.1
    });

    progressBars.forEach(bar => progressObserver.observe(bar));

    // 3. Navigation Highlighting matching sections scrolling
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    const handleScrollHighlight = () => {
        let scrollY = window.pageYOffset;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 100; // Offset for navbar height
            const sectionId = current.getAttribute('id');

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };

    window.addEventListener('scroll', handleScrollHighlight);
});
