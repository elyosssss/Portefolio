document.addEventListener('DOMContentLoaded', () => {
    console.log("Portfolio JS chargé avec succès !");

    /* ==========================================
       1. GESTION DU MENU BURGER MOBILE
       ========================================== */
    const burger = document.getElementById('burger');
    const navLinks = document.getElementById('nav-links');

    if (burger && navLinks) {
        burger.addEventListener('click', () => {
            navLinks.classList.toggle('nav-active');
            
            // Petite animation optionnelle sur le bouton burger lui-même
            burger.classList.toggle('toggle-burger');
        });
    }

    /* ==========================================
       2. ANIMATIONS AU DEFILEMENT (SCROLL)
       ========================================== */
    // Sélectionne toutes les cartes et éléments à animer
    const elementsToAnimate = document.querySelectorAll('.card, .timeline-card, .cert-card, .project-card, .service-card, .fade-in, .reveal');
    
    // Configuration de l'observateur (déclenche quand 10% de l'élément est visible)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Révèle l'élément
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
                // Arrête d'observer une fois affiché pour éviter que ça clignote
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Initialisation des éléments (seulement si le JS est actif)
    elementsToAnimate.forEach(el => {
        el.style.opacity = "0";
        el.style.transform = "translateY(20px)";
        el.style.transition = "all 0.6s ease-out";
        observer.observe(el);
    });

    /* ==========================================
       3. TABLEAU DE BORD INTERACTIF (ACCUEIL)
       ========================================== */
    const expertiseData = {
        web: {
            title: "Développement Web",
            desc: "Je conçois des interfaces utilisateur modernes et je développe l'architecture technique en arrière-plan pour garantir des applications performantes et réactives.",
            list: ["Front-end (HTML, CSS, JS)", "Back-end (PHP, Frameworks)", "Intégration d'API"]
        },
        app: {
            title: "Applications Métiers",
            desc: "Je réponds aux cahiers des charges des clients en développant des solutions logicielles sur mesure (applications lourdes ou mobiles) adaptées à leurs processus métiers.",
            list: ["Programmation Orientée Objet", "Gestion de versions (Git)", "Tests et débogage"]
        },
        bdd: {
            title: "Bases de Données",
            desc: "Je modélise l'information et j'assure la persistance des données tout en garantissant leur sécurité et leur intégrité au sein du système d'information.",
            list: ["Modélisation (MCD, MLD)", "Requêtes SQL complexes", "Sécurisation (Injections)"]
        }
    };

    const cards = document.querySelectorAll('.service-card');
    const detailTitle = document.getElementById('detail-title');
    const detailDesc = document.getElementById('detail-desc');
    const detailList = document.getElementById('detail-list');
    const detailsPanel = document.getElementById('details-panel');

    // On vérifie qu'on est bien sur la page d'accueil avec le tableau de bord
    if (cards.length > 0 && detailsPanel) {
        cards.forEach(card => {
            card.addEventListener('click', () => {
                // Retire la classe 'active' de toutes les cartes
                cards.forEach(c => c.classList.remove('active'));
                // Ajoute 'active' à la carte cliquée
                card.classList.add('active');

                // Récupère la clé
                const targetKey = card.getAttribute('data-target');
                const data = expertiseData[targetKey];

                // Animation de fondu
                detailsPanel.style.opacity = 0;
                
                setTimeout(() => {
                    // Change le texte
                    detailTitle.textContent = data.title;
                    detailDesc.textContent = data.desc;
                    
                    // Met à jour la liste des puces
                    detailList.innerHTML = '';
                    data.list.forEach(item => {
                        const li = document.createElement('li');
                        li.textContent = item;
                        detailList.appendChild(li);
                    });

                    // Fait réapparaître le panneau
                    detailsPanel.style.opacity = 1;
                }, 200);
            });
        });
    }

    /* ==========================================
       4. ANIMATION ACCORDÉON (PAGE VEILLE)
       ========================================== */
    const accordions = document.querySelectorAll('.method-card.accordion');

    accordions.forEach(acc => {
        acc.addEventListener('click', () => {
            // Optionnel : ferme les autres cartes quand on en ouvre une
            accordions.forEach(other => {
                if (other !== acc) other.classList.remove('active');
            });

            // Alterne la classe 'active' sur la carte cliquée
            acc.classList.toggle('active');
        });
    });

});