// Gestion du menu mobile
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const mobileMenuClose = document.getElementById('mobile-menu-close');
const mobileNavLinks = document.querySelectorAll('.mobile-nav a');

// Ouvrir le menu mobile
menuToggle.addEventListener('click', () => {
    mobileMenu.classList.add('active');
    document.body.style.overflow = 'hidden'; // Empêche le défilement lorsque le menu est ouvert
});

// Fermer le menu mobile
mobileMenuClose.addEventListener('click', () => {
    mobileMenu.classList.remove('active');
    document.body.style.overflow = ''; // Réactive le défilement
});

// Fermer le menu mobile en cliquant sur un lien
mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// Fermer le menu mobile en cliquant à l'extérieur
document.addEventListener('click', (event) => {
    if (mobileMenu.classList.contains('active') && 
        !mobileMenu.contains(event.target) && 
        !menuToggle.contains(event.target)) {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Défilement fluide pour les ancres
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Changement d'apparence de l'en-tête lors du défilement
const header = document.querySelector('.header');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // Ajoute une ombre lorsque l'utilisateur fait défiler la page
    if (scrollTop > 10) {
        header.style.boxShadow = 'var(--shadow)';
    } else {
        header.style.boxShadow = 'none';
    }
    
    lastScrollTop = scrollTop;
});

// Animation lors du défilement
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.section');
    
    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementPosition < windowHeight * 0.8) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
};

// Initialisation des animations
document.addEventListener('DOMContentLoaded', () => {
    // Définit les styles initiaux pour les animations
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    // Vérifie les animations au chargement de la page
    animateOnScroll();
    
    // Ajoute un écouteur d'événements pour le défilement
    window.addEventListener('scroll', animateOnScroll);
});

// Validation du formulaire de la newsletter
const newsletterForm = document.querySelector('.newsletter-form');
const emailInput = document.querySelector('.newsletter-input');

if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = emailInput.value.trim();
        
        if (!email) {
            alert('Veuillez entrer votre adresse email.');
            return;
        }
        
        if (!isValidEmail(email)) {
            alert('Veuillez entrer une adresse email valide.');
            return;
        }
        
        // Ici, vous enverriez normalement les données au serveur
        alert('Merci de vous être inscrit à notre newsletter !');
        emailInput.value = '';
    });
}

// Fonction de validation de l'email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Gestion des boutons d'achat de billets
const ticketButtons = document.querySelectorAll('.ticket-card .btn');

ticketButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Ici, vous redirigeriez normalement vers la page de paiement
        alert('Redirection vers la page de paiement...');
    });
});

// Effet de survol sur les cartes des artistes
const artistCards = document.querySelectorAll('.artist-card');

artistCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        const image = card.querySelector('img');
        image.style.transform = 'scale(1.05)';
    });
    
    card.addEventListener('mouseleave', () => {
        const image = card.querySelector('img');
        image.style.transform = 'scale(1)';
    });
});

// JS pour le formulaire Mobile Money

function selectProvider(el, provider) {
    document.querySelectorAll('.mmp-provider').forEach(item => item.classList.remove('selected'));
    el.classList.add('selected');
    document.getElementById('selected-provider').value = provider;
    document.getElementById('provider-error').style.display = 'none';
}

function showError(id) {
    document.getElementById(id).style.display = 'block';
}

function hideError(id) {
    document.getElementById(id).style.display = 'none';
}

function resetForm() {
    document.getElementById('mmp-interface').style.display = 'block';
    document.getElementById('mmp-success').style.display = 'none';
    document.getElementById('mmp-form').reset();
    document.getElementById('selected-provider').value = '';
    document.querySelectorAll('.mmp-provider').forEach(p => p.classList.remove('selected'));
    document.querySelectorAll('.mmp-error').forEach(e => e.style.display = 'none');
}

// Gestion de la soumission du formulaire

document.getElementById('mmp-form').addEventListener('submit', function (e) {
    e.preventDefault();
    let isValid = true;

    const provider = document.getElementById('selected-provider').value;
    const name = document.getElementById('client-name').value.trim();
    const phone = document.getElementById('client-phone').value.trim();
    const amount = parseInt(document.getElementById('payment-amount').value);

    if (!provider) {
        showError('provider-error');
        isValid = false;
    }

    if (name.length < 3) {
        showError('client-name-error');
        isValid = false;
    } else {
        hideError('client-name-error');
    }

    const phoneRegex = /^0[0-9]{8}$/;
    if (!phoneRegex.test(phone)) {
        showError('client-phone-error');
        isValid = false;
    } else {
        hideError('client-phone-error');
    }

    if (isNaN(amount) || amount < 100) {
        showError('payment-amount-error');
        isValid = false;
    } else {
        hideError('payment-amount-error');
    }

    if (isValid) {
        document.getElementById('mmp-interface').style.display = 'none';
        document.getElementById('mmp-success').style.display = 'block';
    }
});