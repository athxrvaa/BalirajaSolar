document.addEventListener('DOMContentLoaded', () => {
    // --- Sticky Header ---
    const siteHeader = document.getElementById('site-header');
    if (siteHeader) {
        const stickyPoint = siteHeader.offsetTop + 100;
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > stickyPoint) siteHeader.classList.add('scrolled');
            else siteHeader.classList.remove('scrolled');
        });
    }

    // --- Mobile Menu Toggle ---
    const menuToggle = document.querySelector('.menu-toggle');
    const primaryMenu = document.getElementById('primary-menu');
    if (menuToggle && primaryMenu) {
        menuToggle.addEventListener('click', () => {
            const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true' || false;
            menuToggle.setAttribute('aria-expanded', !isExpanded);
            primaryMenu.classList.toggle('active');
        });
        primaryMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', (e) => {
                if (link.parentElement.classList.contains('menu-item-has-children') && window.innerWidth <= 991) {
                    const subMenu = link.nextElementSibling;
                    if (subMenu && subMenu.classList.contains('sub-menu')) {
                        e.preventDefault();
                        link.parentElement.classList.toggle('open');
                    }
                } else if (primaryMenu.classList.contains('active')) {
                    menuToggle.setAttribute('aria-expanded', 'false');
                    primaryMenu.classList.remove('active');
                }
            });
        });
    }
    
    // --- Smooth Scrolling ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href.length > 1 && href.startsWith('#') && document.querySelector(href)) {
                e.preventDefault();
                const targetElement = document.querySelector(href);
                if (targetElement) {
                    const headerHeight = siteHeader ? siteHeader.offsetHeight : 0;
                    const elementPosition = targetElement.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerHeight;
                    window.scrollTo({ top: offsetPosition, behavior: "smooth" });
                }
            }
        });
    });

    // --- Dynamic Year in Footer ---
    const currentYearElement = document.getElementById('currentYear');
    if (currentYearElement) currentYearElement.textContent = new Date().getFullYear();

    // --- Intersection Observer for Animations ---
    const animatedElements = document.querySelectorAll('.highlight-item, .about-image-column, .about-content-column, .solution-item, .expertise-card, .project-card');
    const observerOptions = { root: null, rootMargin: '0px', threshold: 0.1 };
    const animationObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out 0.2s';
        animationObserver.observe(el);
    });

    // --- Form Conditional Fields ---
    const quoteReceiveMethodRadios = document.querySelectorAll('input[name="quoteReceiveMethod"]');
    const quoteEmailFieldContainer = document.getElementById('quoteEmailFieldContainer');
    const quotePhoneFieldContainer = document.getElementById('quotePhoneFieldContainer');
    const quoteEmailInput = document.getElementById('quoteEmail');
    const quoteDeliveryPhoneInput = document.getElementById('quoteDeliveryPhone');
    function toggleQuoteFields() {
        if (document.querySelector('input[name="quoteReceiveMethod"]:checked').value === 'email') {
            quoteEmailFieldContainer.style.display = 'block'; quoteEmailInput.required = true;
            quotePhoneFieldContainer.style.display = 'none'; quoteDeliveryPhoneInput.required = false; quoteDeliveryPhoneInput.value = '';
        } else {
            quoteEmailFieldContainer.style.display = 'none'; quoteEmailInput.required = false; quoteEmailInput.value = '';
            quotePhoneFieldContainer.style.display = 'block'; quoteDeliveryPhoneInput.required = true; 
        }
    }
    if (quoteReceiveMethodRadios.length > 0) {
        quoteReceiveMethodRadios.forEach(radio => radio.addEventListener('change', toggleQuoteFields));
        toggleQuoteFields();
    }
    
    // --- Parallax & Gradient Scroll Effects ---
    const dynamicGradientSections = document.querySelectorAll('.dynamic-gradient-section');
    const parallaxImages = document.querySelectorAll('[data-parallax-speed]');

    function handleScrollEffects() {
        const scrollY = window.pageYOffset;

        dynamicGradientSections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const viewportHeight = window.innerHeight;

            if (scrollY + viewportHeight > sectionTop && scrollY < sectionTop + sectionHeight) {
                const scrollPercentInSection = Math.max(0, Math.min(1, (scrollY + viewportHeight - sectionTop) / (sectionHeight + viewportHeight)));
                const angle = 135 + (scrollPercentInSection * 90); 
                const colorStop1 = Math.min(100, scrollPercentInSection * 70); 
                const colorStop2 = Math.max(30, 100 - (scrollPercentInSection * 70));

                section.style.backgroundImage = `linear-gradient(${angle}deg, var(--baliraja-green-darker) ${colorStop1}%, var(--baliraja-green-medium) ${colorStop2}%)`;
            }
        });
        
        parallaxImages.forEach(img => {
            const speed = parseFloat(img.dataset.parallaxSpeed) || 0.1;
            const imgTop = img.getBoundingClientRect().top;
            const movement = -(imgTop * speed);
            img.style.transform = `translateY(${movement}px)`;
        });
    }

    window.addEventListener('scroll', handleScrollEffects);
    handleScrollEffects(); 
    
    // --- Phone Number Input Restriction ---
    const phoneInput = document.getElementById('quoteContactPhone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            e.target.value = e.target.value.replace(/[^0-9]/g, '');
        });
    }
});