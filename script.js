document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('nav a');
    const sections = document.querySelectorAll('main section');
    const navbar = document.getElementById('navbar');

    // 1. Défilement fluide (Smooth Scrolling)
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                // Ajustement pour la barre de navigation fixe
                const offset = navbar.offsetHeight; // Utilisation de la navbar pour l'offset
                window.scrollTo({
                    top: targetSection.offsetTop - offset,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 2. Mise en évidence du lien actif lors du défilement (Active Link State)
    const observerOptions = {
        root: null,
        // La section devient active lorsqu'elle arrive sous la barre de navigation
        rootMargin: `-${navbar.offsetHeight}px 0px -50% 0px`, 
        threshold: 0.0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        sectionObserver.observe(section);
    });


    // 3. NOUVEAU : Animation des Barres de Compétence à l'Intersection
    const skillsSection = document.getElementById('schema');
    const skillBars = document.querySelectorAll('.skill-bar');

    const skillsObserverOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5 // Déclenchement quand 50% de la section est visible
    };

    const skillsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                skillBars.forEach(bar => {
                    const level = bar.getAttribute('data-level');
                    bar.style.width = level; // Déclenche l'animation CSS (transition)
                });
                // Arrête d'observer après le premier déclenchement
                observer.unobserve(entry.target);
            }
        });
    }, skillsObserverOptions);

    if (skillsSection) {
        skillsObserver.observe(skillsSection);
    }
});