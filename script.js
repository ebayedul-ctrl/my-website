// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    
    // ==================== LOADING ANIMATION ====================
    window.addEventListener('load', function() {
        const loader = document.querySelector('.loader-wrapper');
        setTimeout(() => {
            loader.classList.add('fade-out');
        }, 1500);
    });

    // ==================== PARTICLES BACKGROUND ====================
    if (document.getElementById('particles-js')) {
        particlesJS('particles-js', {
            particles: {
                number: { value: 80, density: { enable: true, value_area: 800 } },
                color: { value: '#d4af37' },
                shape: { type: 'circle' },
                opacity: { value: 0.5, random: false },
                size: { value: 3, random: true },
                line_linked: { enable: true, distance: 150, color: '#d4af37', opacity: 0.4, width: 1 },
                move: { enable: true, speed: 6, direction: 'none', random: false, straight: false, out_mode: 'out', bounce: false }
            },
            interactivity: {
                detect_on: 'canvas',
                events: { onhover: { enable: true, mode: 'repulse' }, onclick: { enable: true, mode: 'push' }, resize: true },
                modes: { repulse: { distance: 100, duration: 0.4 }, push: { particles_nb: 4 } }
            },
            retina_detect: true
        });
    }

    // ==================== MOBILE MENU ====================
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    
    menuToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        menuToggle.classList.toggle('active');
    });

    // Close menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });

    // ==================== SMOOTH SCROLL ====================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // ==================== ACTIVE NAVIGATION ON SCROLL ====================
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= sectionTop && scrollY <= sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // ==================== ANIMATED COUNTERS ====================
    const counters = document.querySelectorAll('.stat-number');
    let counted = false;
    
    function startCounters() {
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            let count = 0;
            const updateCounter = setInterval(() => {
                const increment = target / 50;
                count += increment;
                if (count >= target) {
                    counter.innerText = target;
                    clearInterval(updateCounter);
                } else {
                    counter.innerText = Math.ceil(count);
                }
            }, 30);
        });
    }
    
    // Trigger counters when they come into view
    window.addEventListener('scroll', () => {
        const heroStats = document.querySelector('.hero-stats');
        if (heroStats && !counted) {
            const rect = heroStats.getBoundingClientRect();
            if (rect.top <= window.innerHeight && rect.bottom >= 0) {
                startCounters();
                counted = true;
            }
        }
    });

    // ==================== BACK TO TOP BUTTON ====================
    const backToTop = document.getElementById('backToTop');
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });
    
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ==================== THEME TOGGLE ====================
    const themeToggle = document.getElementById('themeToggle');
    const icon = themeToggle.querySelector('i');
    
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        if (document.body.classList.contains('light-mode')) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    });

    // ==================== DYNAMIC PRODUCT GRID ====================
    const products = [
        { name: 'Premium Rice', price: '$345/MT', region: 'asia', change: '+2.3%' },
        { name: 'Crude Oil', price: '$82/bbl', region: 'asia', change: '-0.8%' },
        { name: 'Wheat', price: '$295/MT', region: 'europe', change: '+1.5%' },
        { name: 'Coffee Beans', price: '$195/lb', region: 'africa', change: '+3.2%' },
        { name: 'Soybeans', price: '$425/MT', region: 'americas', change: '-1.1%' },
        { name: 'Steel', price: '$680/MT', region: 'asia', change: '+0.5%' }
    ];
    
    const productGrid = document.getElementById('productGrid');
    
    function displayProducts(region = 'all') {
        if (!productGrid) return;
        
        const filtered = region === 'all' 
            ? products 
            : products.filter(p => p.region === region);
        
        productGrid.innerHTML = filtered.map(product => `
            <div class="product-card">
                <h4>${product.name}</h4>
                <p class="price">${product.price}</p>
                <span class="${product.change.includes('+') ? 'up' : 'down'}">${product.change}</span>
            </div>
        `).join('');
    }
    
    displayProducts();
    
    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const region = this.getAttribute('data-region');
            displayProducts(region);
        });
    });

    // ==================== CURRENCY CONVERTER ====================
    const amount = document.getElementById('amount');
    const fromCurrency = document.getElementById('fromCurrency');
    const toCurrency = document.getElementById('toCurrency');
    const result = document.getElementById('conversionResult');
    
    // Simple exchange rates (in real app, fetch from API)
    const rates = {
        USD: 1,
        EUR: 0.92,
        GBP: 0.79,
        CNY: 7.23,
        SGD: 1.35
    };
    
    function convert() {
        const amt = parseFloat(amount.value) || 0;
        const from = fromCurrency.value;
        const to = toCurrency.value;
        
        // Convert to USD first then to target
        const inUSD = amt / rates[from];
        const converted = inUSD * rates[to];
        
        result.textContent = converted.toFixed(2) + ' ' + to;
    }
    
    amount.addEventListener('input', convert);
    fromCurrency.addEventListener('change', convert);
    toCurrency.addEventListener('change', convert);
    
    // Initial conversion
    convert();

    // ==================== NEWSLETTER FORM ====================
    const newsletterForm = document.getElementById('newsletterForm');
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = this.querySelector('input[type="email"]').value;
        alert(`Thank you for subscribing with: ${email}`);
        this.reset();
    });

    // ==================== CONTACT FORM ====================
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Thank you for your message. Our team will contact you within 24 hours.');
        this.reset();
    });

    // ==================== DYNAMIC COPYRIGHT YEAR ====================
    document.getElementById('year').textContent = new Date().getFullYear();

    // ==================== RIPPLE EFFECT ON BUTTONS ====================
    document.querySelectorAll('.btn-primary, .btn-secondary, .nav-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            ripple.classList.add('ripple-effect');
            this.appendChild(ripple);
            
            const x = e.clientX - e.target.offsetLeft;
            const y = e.clientY - e.target.offsetTop;
            
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // ==================== SCROLL REVEAL ANIMATION ====================
    const revealElements = document.querySelectorAll('.service-card, .feature, .testimonial-card, .product-card');
    
    function checkReveal() {
        revealElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight - 100) {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            } else {
                el.style.opacity = '0';
                el.style.transform = 'translateY(50px)';
            }
        });
    }
    
    // Set initial styles
    revealElements.forEach(el => {
        el.style.transition = 'opacity 0.6s, transform 0.6s';
        el.style.opacity = '0';
        el.style.transform = 'translateY(50px)';
    });
    
    window.addEventListener('scroll', checkReveal);
    checkReveal(); // Check on load

    // ==================== PARALLAX EFFECT ====================
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.3}px)`;
        }
    });

    // ==================== TYPING EFFECT (Optional) ====================
    // Uncomment if you want a typing effect on the hero headline
    /*
    const lines = document.querySelectorAll('.hero-text h1 .line');
    if (lines.length > 0) {
        lines.forEach((line, index) => {
            const text = line.textContent;
            line.textContent = '';
            let i = 0;
            function typeWriter() {
                if (i < text.length) {
                    line.textContent += text.charAt(i);
                    i++;
                    setTimeout(typeWriter, 100);
                }
            }
            setTimeout(typeWriter, index * 500);
        });
    }
    */
});