// ============================================
// LANGUAGE SWITCHER
// ============================================

let currentLanguage = 'fr';

document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const lang = this.getAttribute('data-lang');
        changeLanguage(lang);
    });
});

function changeLanguage(lang) {
    currentLanguage = lang;

    // Update active button
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-lang="${lang}"]`).classList.add('active');

    // Update all elements with data-fr and data-en attributes
    document.querySelectorAll('[data-fr][data-en]').forEach(element => {
        const text = element.getAttribute(`data-${lang}`);
        if (text) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = text;
            } else if (element.tagName === 'TITLE') {
                document.title = text;
            } else {
                element.textContent = text;
            }
        }
    });

    // Save preference
    localStorage.setItem('language', lang);
}

// Load saved language preference
window.addEventListener('DOMContentLoaded', function() {
    const savedLanguage = localStorage.getItem('language') || 'fr';
    changeLanguage(savedLanguage);
});
// ==========================================
/// gallery
///===========================================
 const fruits = [
            { 
                name: 'Papaye Premium', 
                type: 'Maroc', 
                image: '../images/Papaye_Premium.jpg',
                color: '#F97316'
            },
            { 
                name: 'Pitaya Blanc', 
                type: 'Dragon Fruit', 
                image: '../images/blan-dragron-fruit.jpg',
                color: '#EC4899'
            },
            { 
                name: 'Papaye Mûre', 
                type: 'Extra Quality', 
                image: '../images/papye-mure.jpg',
                color: '#F97316'
            },
            { 
                name: 'Pitaya Rose and White & yellow', 
                type: 'Dragon Fruit', 
                image: '../images/pitaya3type.png',
                color: '#EC4899'
            },
            { 
                name: 'Papaye Pitaya', 
                type: 'Extra Quality', 
                image: '../images/Pitaya-papaya.jpg',
                color: '#F97316'
            },
            { 
                name: 'Pitaya', 
                type: 'Rare Variety', 
                image: '../images/pitaya-yellowwebp.webp',
                color: '#FBBF24'
            },
         
            { 
                name: 'Papay', 
                type: 'Assortiment', 
                image: '../images/papay.jpg',
                color: '#10B981'
            }
        ];

        // Variables globales
        let currentPosition = 0;
        const cardWidth = 220; // 200px + 20px gap
        const visibleCards = window.innerWidth < 768 ? 2 : 4;

        // Initialiser la galerie
        function initGallery() {
            const imageBelt = document.getElementById('imageBelt');
            const indicatorsContainer = document.getElementById('indicators');

            // Créer les cartes d'images
            fruits.forEach((fruit, index) => {
                const card = document.createElement('div');
                card.className = 'image-card';
                card.innerHTML = `
                    <img src="${fruit.image}" alt="${fruit.name}" loading="lazy">
                    <div class="image-overlay">
                        <div class="fruit-name">${fruit.name}</div>
                        <div class="fruit-type">${fruit.type}</div>
                    </div>
                `;
                
                // Ajouter un clic pour afficher en grand (optionnel)
                card.addEventListener('click', () => {
                    alert(`${fruit.name} - ${fruit.type}`);
                    // Vous pouvez remplacer par une lightbox ou modal
                });

                imageBelt.appendChild(card);
            });

            // Créer les indicateurs
            const totalPages = Math.ceil(fruits.length / visibleCards);
            for (let i = 0; i < totalPages; i++) {
                const indicator = document.createElement('div');
                indicator.className = 'indicator';
                if (i === 0) indicator.classList.add('active');
                indicator.addEventListener('click', () => goToPage(i));
                indicatorsContainer.appendChild(indicator);
            }
        }

        // Faire défiler la ceinture
        function scrollBelt(direction) {
            const imageBelt = document.getElementById('imageBelt');
            const maxPosition = -(fruits.length - visibleCards) * cardWidth;

            if (direction === 'next') {
                currentPosition -= cardWidth;
                if (currentPosition < maxPosition) {
                    currentPosition = maxPosition;
                }
            } else {
                currentPosition += cardWidth;
                if (currentPosition > 0) {
                    currentPosition = 0;
                }
            }

            imageBelt.style.transform = `translateX(${currentPosition}px)`;
            updateIndicators();
        }

        // Aller à une page spécifique
        function goToPage(pageIndex) {
            const imageBelt = document.getElementById('imageBelt');
            currentPosition = -(pageIndex * visibleCards * cardWidth);
            const maxPosition = -(fruits.length - visibleCards) * cardWidth;
            
            if (currentPosition < maxPosition) {
                currentPosition = maxPosition;
            }

            imageBelt.style.transform = `translateX(${currentPosition}px)`;
            updateIndicators();
        }

        // Mettre à jour les indicateurs
        function updateIndicators() {
            const indicators = document.querySelectorAll('.indicator');
            const currentPage = Math.abs(Math.round(currentPosition / (cardWidth * visibleCards)));
            
            indicators.forEach((indicator, index) => {
                indicator.classList.toggle('active', index === currentPage);
            });
        }

        // Support du swipe mobile
        let touchStartX = 0;
        let touchEndX = 0;

        document.querySelector('.image-belt-wrapper').addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        });

        document.querySelector('.image-belt-wrapper').addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        });

        function handleSwipe() {
            if (touchEndX < touchStartX - 50) {
                scrollBelt('next');
            }
            if (touchEndX > touchStartX + 50) {
                scrollBelt('prev');
            }
        }

        // Navigation au clavier
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                scrollBelt('prev');
            } else if (e.key === 'ArrowRight') {
                scrollBelt('next');
            }
        });

        // Auto-scroll (optionnel - décommenter pour activer)
        
        // setInterval(() => {
        //     scrollBelt('next');
        //     // Revenir au début si on est à la fin
        //     if (currentPosition <= -(fruits.length - visibleCards) * cardWidth) {
        //         setTimeout(() => {
        //             currentPosition = 0;
        //             document.getElementById('imageBelt').style.transition = 'none';
        //             document.getElementById('imageBelt').style.transform = `translateX(0)`;
        //             setTimeout(() => {
        //                 document.getElementById('imageBelt').style.transition = 'transform 0.3s ease';
        //             }, 50);
        //         }, 500);
        //     }
        // }, 3000);
        

        // Initialiser au chargement
        window.addEventListener('load', initGallery);

        // Réinitialiser en cas de redimensionnement
        window.addEventListener('resize', () => {
            currentPosition = 0;
            document.getElementById('imageBelt').style.transform = 'translateX(0)';
            updateIndicators();
        });
// ============================================
// SMOOTH SCROLLING
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ============================================
// CONTACT FORM
// ============================================

const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const company = document.getElementById('company').value;
        const message = document.getElementById('message').value;

        // Simple validation
        if (!name || !email || !message) {
            alert(currentLanguage === 'fr' ? 'Veuillez remplir tous les champs obligatoires' : 'Please fill in all required fields');
            return;
        }

        // Create mailto link
        const subject = encodeURIComponent('Demande de contact JI FRUITS');
        const body = encodeURIComponent(
            `Nom: ${name}\nEmail: ${email}\nEntreprise: ${company}\n\nMessage:\n${message}`
        );
        const mailtoLink = `mailto:contact@jifruits.com?subject=${subject}&body=${body}`;

        // Open email client
        window.location.href = mailtoLink;

        // Reset form
        contactForm.reset();
    });
}

// ============================================
// LAZY LOADING IMAGES
// ============================================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ============================================
// ACTIVE NAV LINK
// ============================================

window.addEventListener('scroll', function() {
    let current = '';
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

console.log('JI FRUITS Website Loaded Successfully! 🍊');
