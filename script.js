// Menu mobile
const boutonMenuMobile = document.querySelector('.bouton-menu-mobile');
const menuMobile = document.querySelector('.menu-mobile');
const boutonFermerMenu = document.querySelector('.bouton-fermer-menu');
const liensMobile = document.querySelectorAll('.lien-mobile');

// Ouvrir le menu mobile
boutonMenuMobile?.addEventListener('click', () => {
    menuMobile.classList.add('actif');
    document.body.style.overflow = 'hidden';
});

// Fermer le menu mobile
boutonFermerMenu?.addEventListener('click', () => {
    menuMobile.classList.remove('actif');
    document.body.style.overflow = '';
});

// Fermer le menu mobile lors du clic sur un lien
liensMobile.forEach(lien => {
    lien.addEventListener('click', () => {
        menuMobile.classList.remove('actif');
        document.body.style.overflow = '';
    });
});

// Navigation smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(lien => {
    lien.addEventListener('click', function(e) {
        e.preventDefault();
        const cible = document.querySelector(this.getAttribute('href'));
        if (cible) {
            const offsetTop = cible.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// En-tête au scroll
const enTete = document.querySelector('.en-tete');
let dernierScroll = 0;

window.addEventListener('scroll', () => {
    const scrollActuel = window.pageYOffset;
    
    if (scrollActuel > 100) {
        enTete.classList.add('scrolled');
    } else {
        enTete.classList.remove('scrolled');
    }
    
    dernierScroll = scrollActuel;
});

// Carrousels Films
const carrousselsFilms = document.querySelectorAll('.carrousel-films');

carrousselsFilms.forEach(carrousel => {
    const grilleFilms = carrousel.querySelector('.grille-films');
    const boutonPrecedent = carrousel.querySelector('.bouton-precedent');
    const boutonSuivant = carrousel.querySelector('.bouton-suivant');
    
    if (!grilleFilms) return;
    
    const largeurScroll = grilleFilms.offsetWidth;
    
    boutonPrecedent?.addEventListener('click', () => {
        grilleFilms.scrollBy({
            left: -largeurScroll,
            behavior: 'smooth'
        });
    });
    
    boutonSuivant?.addEventListener('click', () => {
        grilleFilms.scrollBy({
            left: largeurScroll,
            behavior: 'smooth'
        });
    });
    
    // Masquer les boutons si pas de scroll nécessaire
    function verifierBoutons() {
        if (grilleFilms.scrollWidth <= grilleFilms.offsetWidth) {
            boutonPrecedent?.style.setProperty('display', 'none');
            boutonSuivant?.style.setProperty('display', 'none');
        } else {
            boutonPrecedent?.style.setProperty('display', 'flex');
            boutonSuivant?.style.setProperty('display', 'flex');
        }
    }
    
    verifierBoutons();
    window.addEventListener('resize', verifierBoutons);
});

// Carrousel Live TV
const carrouselLive = document.querySelector('.carrousel-live');

if (carrouselLive) {
    const grilleLive = carrouselLive.querySelector('.grille-live');
    const boutonPrecedent = carrouselLive.querySelector('.bouton-precedent');
    const boutonSuivant = carrouselLive.querySelector('.bouton-suivant');
    
    const largeurScroll = grilleLive.offsetWidth;
    
    boutonPrecedent?.addEventListener('click', () => {
        grilleLive.scrollBy({
            left: -largeurScroll,
            behavior: 'smooth'
        });
    });
    
    boutonSuivant?.addEventListener('click', () => {
        grilleLive.scrollBy({
            left: largeurScroll,
            behavior: 'smooth'
        });
    });
}

// Onglets de tri
const onglets = document.querySelectorAll('.onglet');

onglets.forEach(onglet => {
    onglet.addEventListener('click', function() {
        // Retirer la classe active de tous les onglets du même groupe
        const groupe = this.parentElement;
        groupe.querySelectorAll('.onglet').forEach(o => o.classList.remove('actif'));
        
        // Ajouter la classe active à l'onglet cliqué
        this.classList.add('actif');
        
        // Ici vous pouvez ajouter la logique pour filtrer les films
        console.log('Onglet sélectionné:', this.textContent);
    });
});

// Sélecteurs de genre et année
const selecteurs = document.querySelectorAll('.selecteur');

selecteurs.forEach(selecteur => {
    selecteur.addEventListener('change', function() {
        console.log('Filtre sélectionné:', this.value);
        // Ici vous pouvez ajouter la logique pour filtrer les films
    });
});

// Bouton Load More
const boutonChargerPlus = document.querySelector('.bouton-charger-plus');

boutonChargerPlus?.addEventListener('click', function() {
    console.log('Chargement de plus de films...');
    // Ici vous pouvez ajouter la logique pour charger plus de films
    
    // Animation du bouton
    this.textContent = 'LOADING...';
    this.disabled = true;
    
    setTimeout(() => {
        this.textContent = 'LOAD MORE';
        this.disabled = false;
    }, 2000);
});

// Animation au scroll (Intersection Observer)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Appliquer l'animation aux sections
document.querySelectorAll('.section-films, .section-categories, .section-live').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// Lazy loading des images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[loading="lazy"]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Marquer le lien de navigation actif en fonction du scroll
const sections = document.querySelectorAll('section[id]');
const liensNav = document.querySelectorAll('.lien-nav');

function activerLienNav() {
    let index = sections.length;
    
    while(--index && window.scrollY + 200 < sections[index].offsetTop) {}
    
    liensNav.forEach(lien => lien.classList.remove('actif'));
    
    if (sections[index]) {
        const lienActif = document.querySelector(`.lien-nav[href="#${sections[index].id}"]`);
        lienActif?.classList.add('actif');
    }
}

window.addEventListener('scroll', activerLienNav);
activerLienNav(); // Appel initial

// Gestion du clavier pour l'accessibilité
document.addEventListener('keydown', (e) => {
    // Fermer le menu mobile avec Escape
    if (e.key === 'Escape' && menuMobile.classList.contains('actif')) {
        menuMobile.classList.remove('actif');
        document.body.style.overflow = '';
    }
});

// Performance: Réduire le taux de rafraîchissement du scroll
let ticking = false;

function optimiserScroll(callback) {
    return function() {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                callback.apply(this, arguments);
                ticking = false;
            });
            ticking = true;
        }
    };
}

// Appliquer l'optimisation
window.addEventListener('scroll', optimiserScroll(activerLienNav));

console.log('🎬 CineFlix chargé avec succès!');
