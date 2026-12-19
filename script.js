/* ============================================================
   CONFIG
   ============================================================ */
const FORMSPREE_URL = 'https://formspree.io/f/maqaplaa';
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ============================================================
   1. DYNAMIC TAB TITLE
   ============================================================ */
const originalTitle = document.title;
window.addEventListener('blur', () => {
    const messages = [
        "Don't forget me! 👀",
        "Hire Jhaymes! 🚀",
        "Wait, come back! ✨"
    ];
    document.title = messages[Math.floor(Math.random() * messages.length)];
});
window.addEventListener('focus', () => {
    document.title = originalTitle;
});

/* ============================================================
   2. HAMBURGER MENU
   ============================================================ */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

if (hamburger && mobileMenu) {
    const setMenu = (open) => {
        hamburger.classList.toggle('active', open);
        mobileMenu.classList.toggle('active', open);
        hamburger.setAttribute('aria-expanded', String(open));
    };
    hamburger.addEventListener('click', () => {
        setMenu(!mobileMenu.classList.contains('active'));
    });
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => setMenu(false));
    });
}

/* ============================================================
   3. PROJECT DATA
   (the key must match the card's <h3 class="project-name"> in CAPS)
   ============================================================ */
const projectData = {
    "AGELESS CARE": {
        isCaseStudy: true,
        tagline: "Android Emergency & Family-Monitoring App for Senior Citizens",
        mockupImages: [
            "ageless-app1.jpg",
            "ageless-app2.jpg",
            "ageless-app3.jpg",
            "ageless-app4.jpg",
            "ageless-app5.jpg",
            "ageless-app6.jpg",
            "ageless-app7.jpg",
            "ageless-app8.jpg"
        ],
        problem: "Senior citizens need a fast, simple way to ask for help in an emergency, and their families need a way to stay informed without a complicated app.",
        solution: "A role-based Android app (Senior, Family and LGU Staff modes) built in Android Studio with Java and Firebase. Holding the SAKLOLO button or shaking the phone starts a 3-step alert: siren, GPS location and SMS to up to 3 contacts, plus a front-camera photo and an automated call to the primary contact.",
        features: ["SAKLOLO Emergency Button", "Shake Gesture Trigger", "Role-Based Access", "Approval-Based Pairing", "Digital Literacy Hub", "Hospital Directory & Map", "Kamustahan Chat"],
        challenge: "Making emergency triggers reliable but hard to set off by accident, which led to the hold-to-activate design, the countdown and the Cancel option."
    },
    "INTELLIFIT": {
        isCaseStudy: true,
        tagline: "AI-Powered Home Workout Recommendation System",
        mockupImages: [
            "intellifit1.jpg",
            "intellifit2.jpg",
            "intellifit3.jpg",
            "intellifit4.jpg",
            "intellifit5.jpg"
        ],
        problem: "Varsity players struggle to maintain condition without sport-specific guidance.",
        solution: "A mobile-responsive system using a stochastic recommendation engine.",
        features: ["AI Personalization", "Discipline Tracking", "BMI Analysis", "Flask/Firebase"],
        challenge: "Engineered entirely on Android via Termux."
    },
    "AG BOXING GYM": {
        isCaseStudy: true,
        tagline: "Real-time Inventory Management for Modern Gyms",
        mockupImages: ["agMockup.jpg", "agMockup2.jpg"],
        problem: "Manual tracking of gym equipment often leads to lost items.",
        solution: "A cloud-based inventory system using Firebase for real-time updates.",
        features: ["Real-time Sync", "Inventory CRUD", "Equipment Stock Management"],
        challenge: "Integrating Firebase required handling real-time data listeners."
    },
    "LONGBU": {
        isCaseStudy: true,
        tagline: "Immersive 3D Horror Environment in Unity",
        mockupImages: ["longbuMockup.jpg", "longbuMockup2.jpg"],
        problem: "Creating high-tension atmosphere in a mobile-optimized 3D environment.",
        solution: "Collaborative 3D horror game developed in Unity with optimized lighting.",
        features: ["3D Environment", "C# Scripting", "Unity Engine"],
        challenge: "Balancing high-quality lighting with mobile performance."
    },
    "KAFFEIVIN": {
        desc: "A management system built with PHP and MySQL to handle daily coffee shop operations.",
        features: ["Order Logging", "Inventory Tracking", "Admin Dashboard"]
    },
    "PET CARE": {
        desc: "A responsive website dedicated to pet services and e-commerce presentation.",
        features: ["Responsive Design", "Product Gallery", "Modern UI"]
    },
    "SMART TO-DO": {
        desc: "A web app that saves your tasks locally in the browser using JavaScript and LocalStorage.",
        features: ["Local Storage", "Task Toggle", "Mobile Optimized"]
    },
    "COMMAND CENTER": {
        isCaseStudy: true,
        tagline: "Strategic Productivity Dashboard for OJT & Capstone",
        mockupImages: [
            "https://images.unsplash.com/photo-1510511459019-5dee667ff58b?w=600"
        ],
        problem: "Balancing OJT hours and a Native Android Capstone can be overwhelming without a structured timeline.",
        solution: "A web-based Command Center with a real-time OJT departure countdown and Firebase-synced daily objectives.",
        features: [
            "OJT Departure Countdown",
            "Firebase Real-time Sync",
            "Multi-device Persistence",
            "Night Protocol Management"
        ],
        challenge: "Synchronizing data across mobile and desktop environments to maintain a consistent Battle Plan."
    }
};

/* Buttons shown at the bottom of a project's modal */
const projectLinks = {
    "LONGBU":         { url: "https://setty-69.itch.io/longboo",       label: "Play on Itch.io →",    external: true },
    "AG BOXING GYM":  { url: "AG-Boxing-Gym/index.html",               label: "Open Gym App →" },
    "COMMAND CENTER": { url: "JHB-Command-Center/index.html",          label: "Execute Dashboard →" }
    // "SMART TO-DO": { url: "SmartToDo/index.html", label: "Try the App →" }  // enable once the app is built
};

/* ============================================================
   4. MODAL LOGIC
   ============================================================ */
const modal = document.getElementById('projectModal');
const modalLeft = document.getElementById('modalLeft');
const modalRight = document.getElementById('modalRight');
const modalCloseBtn = document.getElementById('modalClose');
let lastFocused = null;

function listHTML(items) {
    return items.map(f => `<li>${f}</li>`).join('');
}

function openProject(card) {
    const title = card.querySelector('.project-name').textContent.toUpperCase().trim();
    const projectTag = card.querySelector('.project-tag').textContent.trim();
    const data = projectData[title];
    if (!data) return;

    /* ---- LEFT SIDE: IMAGES ---- */
    if (data.mockupImages && data.mockupImages.length > 0) {
        const thumbsHTML = data.mockupImages.map((src, i) => `
            <div class="modal-thumb ${i === 0 ? 'active' : ''}" data-index="${i}">
                <img src="${src}" alt="Mockup ${i + 1}" loading="lazy">
            </div>
        `).join('');

        modalLeft.innerHTML = `
            <img src="${data.mockupImages[0]}" class="modal-main-image"
                 id="modalMainImg" alt="${title} screenshot">
            ${data.mockupImages.length > 1
                ? `<div class="modal-thumbnails">${thumbsHTML}</div>`
                : ''}
        `;

        modalLeft.querySelectorAll('.modal-thumb').forEach(thumb => {
            thumb.addEventListener('click', () => {
                const idx = parseInt(thumb.getAttribute('data-index'), 10);
                document.getElementById('modalMainImg').src = data.mockupImages[idx];
                modalLeft.querySelectorAll('.modal-thumb')
                    .forEach(t => t.classList.remove('active'));
                thumb.classList.add('active');
            });
        });
    } else {
        modalLeft.innerHTML = `
            <div class="modal-no-image">
                <span>NO<br>PREVIEW<br>AVAILABLE</span>
            </div>
        `;
    }

    /* ---- RIGHT SIDE: DETAILS ---- */
    if (data.isCaseStudy) {
        const challengeHTML = data.challenge ? `
            <div class="modal-case-item">
                <h4>Engineering Challenge</h4>
                <p>${data.challenge}</p>
            </div>
        ` : '';

        const link = projectLinks[title];
        const actionBtn = link
            ? `<a href="${link.url}" class="modal-action-btn"
                  ${link.external ? 'target="_blank" rel="noopener noreferrer"' : ''}>${link.label}</a>`
            : '';

        modalRight.innerHTML = `
            <div class="modal-header">
                <span class="modal-tag">${projectTag}</span>
                <h2 class="modal-title">${title}</h2>
                <p class="modal-tagline">${data.tagline}</p>
            </div>
            <div class="modal-case-block">
                <div class="modal-case-item">
                    <h4>The Problem</h4>
                    <p>${data.problem}</p>
                </div>
                <div class="modal-case-item">
                    <h4>The Solution</h4>
                    <p>${data.solution}</p>
                </div>
                ${challengeHTML}
            </div>
            <div>
                <p class="modal-features-title">Key Features</p>
                <ul class="modal-features-list">${listHTML(data.features)}</ul>
            </div>
            ${actionBtn}
        `;
    } else {
        modalRight.innerHTML = `
            <div class="modal-header">
                <span class="modal-tag">${projectTag}</span>
                <h2 class="modal-title">${title}</h2>
            </div>
            <p class="modal-simple-desc">${data.desc}</p>
            <div>
                <p class="modal-features-title">Key Features</p>
                <ul class="modal-features-list">${listHTML(data.features)}</ul>
            </div>
        `;
    }

    modalRight.scrollTop = 0;
    lastFocused = document.activeElement;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    if (modalCloseBtn) modalCloseBtn.focus();
}

function closeModal() {
    if (!modal) return;
    modal.classList.remove('active');
    document.body.style.overflow = '';
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
}

if (modal) {
    // Click anywhere on a project card to open it
    document.addEventListener('click', (e) => {
        const card = e.target.closest('.project-card');
        if (card) openProject(card);
    });

    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);

    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
    });
}

/* ============================================================
   5. FILTER SYSTEM (projects.html)
   ============================================================ */
document.querySelectorAll('.filter-btn').forEach(button => {
    button.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const filterValue = button.getAttribute('data-filter');

        document.querySelectorAll('.project-card').forEach(card => {
            const category = card.getAttribute('data-category');
            const show = filterValue === 'all' || category === filterValue;

            clearTimeout(card._filterTimer);

            if (show) {
                card.style.display = 'block';
                card._filterTimer = setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateX(0)';
                }, 50);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateX(-10px)';
                card._filterTimer = setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    });
});

/* ============================================================
   6. SMOOTH SCROLL
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (!targetId || targetId.length < 2) return;
        const target = document.querySelector(targetId);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        }
    });
});

/* ============================================================
   7. AOS INIT
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            once: true,
            offset: 100,
            disable: prefersReducedMotion
        });
    }
});

/* ============================================================
   8. CAROUSEL — INTERN SPOTLIGHT
   ============================================================ */
(function () {
    const slides = document.querySelectorAll('.center-slide');
    if (!slides.length) return;

    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.getElementById('carouselPrev');
    const nextBtn = document.getElementById('carouselNext');
    const ghostLeftImg = document.getElementById('ghostLeftImg');
    const ghostRightImg = document.getElementById('ghostRightImg');
    const carousel = document.querySelector('.spotlight-carousel');

    let currentIndex = 0;
    let autoTimer = null;

    function getSlideImage(index) {
        const img = slides[index].querySelector('.carousel-real-img');
        return img ? img.getAttribute('src') : '';
    }

    function updateGhostPreviews(index) {
        if (!ghostLeftImg || !ghostRightImg) return;

        const total = slides.length;
        const prevIndex = (index - 1 + total) % total;
        const nextIndex = (index + 1) % total;

        const leftBox = ghostLeftImg.closest('.ghost-img');
        const rightBox = ghostRightImg.closest('.ghost-img');

        if (leftBox) leftBox.classList.remove('preview-changing');
        if (rightBox) rightBox.classList.remove('preview-changing');
        void ghostLeftImg.offsetWidth; // restart animation

        ghostLeftImg.src = getSlideImage(prevIndex);
        ghostLeftImg.alt = `Intern Photo ${prevIndex + 1}`;
        ghostRightImg.src = getSlideImage(nextIndex);
        ghostRightImg.alt = `Intern Photo ${nextIndex + 1}`;

        if (leftBox) leftBox.classList.add('preview-changing');
        if (rightBox) rightBox.classList.add('preview-changing');
    }

    function goToSlide(index) {
        if (index < 0) index = slides.length - 1;
        if (index >= slides.length) index = 0;

        slides.forEach(s => s.classList.remove('active'));
        dots.forEach(d => d.classList.remove('active'));

        slides[index].classList.add('active');
        if (dots[index]) dots[index].classList.add('active');

        currentIndex = index;
        updateGhostPreviews(currentIndex);
    }

    function stopAuto() {
        clearInterval(autoTimer);
        autoTimer = null;
    }

    function startAuto() {
        if (prefersReducedMotion) return;
        stopAuto();
        autoTimer = setInterval(() => goToSlide(currentIndex + 1), 5000);
    }

    if (prevBtn) prevBtn.addEventListener('click', () => { goToSlide(currentIndex - 1); startAuto(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { goToSlide(currentIndex + 1); startAuto(); });
    dots.forEach((dot, i) => dot.addEventListener('click', () => { goToSlide(i); startAuto(); }));

    if (carousel) {
        // Pause while hovering
        carousel.addEventListener('mouseenter', stopAuto);
        carousel.addEventListener('mouseleave', startAuto);

        // Swipe on touch screens
        let touchX = null;
        carousel.addEventListener('touchstart', (e) => {
            touchX = e.touches[0].clientX;
            stopAuto();
        }, { passive: true });
        carousel.addEventListener('touchend', (e) => {
            if (touchX !== null) {
                const dx = e.changedTouches[0].clientX - touchX;
                if (Math.abs(dx) > 40) goToSlide(currentIndex + (dx < 0 ? 1 : -1));
            }
            touchX = null;
            startAuto();
        });
    }

    // Don't run the timer in a hidden tab
    document.addEventListener('visibilitychange', () => {
        document.hidden ? stopAuto() : startAuto();
    });

    goToSlide(0);
    startAuto();
})();

/* ============================================================
   9. CONTACT FORM — AJAX SUBMIT (Formspree)
   ============================================================ */
(function () {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;

    const formSuccess = document.getElementById('formSuccess');
    const successBack = document.getElementById('successBack');
    const submitBtn = document.getElementById('submitBtn');
    const formError = document.getElementById('formError');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoading = submitBtn.querySelector('.btn-loading');

    function setLoading(isLoading) {
        btnText.style.display = isLoading ? 'none' : '';
        btnLoading.style.display = isLoading ? 'flex' : 'none';
        submitBtn.classList.toggle('loading', isLoading);
        submitBtn.disabled = isLoading;
    }

    function showError(message) {
        formError.textContent = message;
        formError.classList.add('show');
    }

    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        formError.classList.remove('show');
        setLoading(true);

        try {
            const response = await fetch(FORMSPREE_URL, {
                method: 'POST',
                body: new FormData(contactForm),
                headers: { 'Accept': 'application/json' }
            });

            if (!response.ok) throw new Error('Failed to send');

            contactForm.reset();
            contactForm.style.display = 'none';
            formSuccess.classList.add('show');
        } catch (err) {
            showError('Something went wrong. Please try again in a moment.');
        } finally {
            setLoading(false); // always restore the button
        }
    });

    if (successBack) {
        successBack.addEventListener('click', () => {
            formSuccess.classList.remove('show');
            contactForm.style.display = 'flex';
        });
    }
})();