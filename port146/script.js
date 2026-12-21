document.addEventListener('DOMContentLoaded', () => {
    const loadingSpinner = document.getElementById('loading-spinner');
    const errorMessage = document.getElementById('error-message');
    
    // Create AI floating particles
    createAIParticles();
    
    // Initialize wave background
    initWaveBackground();
    
    fetch('data.json')
        .then(response => {
            if (!response.ok) throw new Error('Failed to fetch data');
            return response.json();
        })
        .then(data => {
            loadingSpinner.style.display = 'none';
            buildPortfolio(data);
            initInteractivity();
            initParallax();
            initAdvancedScrollAnimations();
            initScrollProgress();
        })
        .catch(error => {
            console.error('Error loading portfolio data:', error);
            loadingSpinner.style.display = 'none';
            errorMessage.style.display = 'block';
        });
});

// Create AI-inspired floating particles
function createAIParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;
    
    const particleCount = 60; // Increased for AI effect
    const colors = [
        'rgba(0, 240, 255, 0.8)',      // Cyan
        'rgba(182, 33, 254, 0.8)',     // Violet
        'rgba(255, 0, 255, 0.8)',      // Magenta
        'rgba(59, 130, 246, 0.8)'      // Blue
    ];
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random size with more variety
        const size = Math.random() * 8 + 2;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        // Random position
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        
        // Random animation duration
        const duration = Math.random() * 12 + 8;
        particle.style.animationDuration = `${duration}s`;
        
        // Random animation delay
        const delay = Math.random() * 5;
        particle.style.animationDelay = `${delay}s`;
        
        // Assign random color
        const color = colors[i % colors.length];
        particle.style.background = `radial-gradient(circle, ${color} 0%, transparent 70%)`;
        
        // Add glow effect to some particles
        if (i % 2 === 0) {
            particle.style.boxShadow = `0 0 ${size * 2}px ${color}`;
        }
        
        particlesContainer.appendChild(particle);
    }
}

// Initialize AI wave background
function initWaveBackground() {
    const canvas = document.getElementById('wave-bg');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    let time = 0;
    
    function drawWave() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Multiple wave layers
        drawWaveLayer(time, 0.5, 'rgba(0, 240, 255, 0.1)', 100);
        drawWaveLayer(time * 0.8, 0.3, 'rgba(182, 33, 254, 0.08)', 150);
        drawWaveLayer(time * 1.2, 0.4, 'rgba(255, 0, 255, 0.06)', 200);
        
        time += 0.01;
        requestAnimationFrame(drawWave);
    }
    
    function drawWaveLayer(t, amplitude, color, yOffset) {
        ctx.beginPath();
        ctx.moveTo(0, canvas.height / 2 + yOffset);
        
        for (let x = 0; x < canvas.width; x++) {
            const y = canvas.height / 2 + yOffset +
                     Math.sin(x * 0.01 + t) * amplitude * 50 +
                     Math.sin(x * 0.02 + t * 0.5) * amplitude * 30;
            ctx.lineTo(x, y);
        }
        
        ctx.lineTo(canvas.width, canvas.height);
        ctx.lineTo(0, canvas.height);
        ctx.closePath();
        
        ctx.fillStyle = color;
        ctx.fill();
    }
    
    drawWave();
    
    // Resize handler
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

function buildPortfolio(data) {
    // 1. Navigation
    document.getElementById('logo').textContent = data.settings.name.split(' ')[0]; // Uses first name for logo
    const navLinks = document.getElementById('nav-links');
    data.navigation.items.forEach(item => {
        const li = document.createElement('li');
        li.innerHTML = `<a href="${item.url}">${item.name}</a>`;
        navLinks.appendChild(li);
    });

    // 2. Hero Section
    // Add profile image if provided
    if (data.settings.profileImage) {
        const imgContainer = document.getElementById('profile-image-container');
        const profileDiv = document.createElement('div');
        profileDiv.className = 'profile-image';
        profileDiv.style.backgroundImage = `url('${data.settings.profileImage}')`;
        profileDiv.setAttribute('role', 'img');
        profileDiv.setAttribute('aria-label', `${data.settings.name} - Profile Picture`);
        
        // Fallback if image fails to load
        const testImg = new Image();
        testImg.onerror = () => {
            imgContainer.style.display = 'none';
        };
        testImg.src = data.settings.profileImage;
        
        imgContainer.appendChild(profileDiv);
    }
    
    document.getElementById('hero-name').textContent = data.settings.name;
    document.getElementById('hero-title').textContent = data.settings.title;
    document.getElementById('hero-location').textContent = `📍 ${data.settings.location}`;
    
    const btnGroup = document.getElementById('hero-buttons');
    data.sections.hero.ctaButtons.forEach((btn, index) => {
        const a = document.createElement('a');
        a.href = btn.url;
        a.textContent = btn.text;
        a.className = index === 0 ? 'btn btn-primary' : 'btn btn-secondary';
        if(btn.url.startsWith('http') || btn.text === "View Resume") {
            a.target = "_blank";
            a.rel = "noopener noreferrer"; // Security best practice
        }
        btnGroup.appendChild(a);
    });

    // 3. About & Skills
    const aboutSummary = document.getElementById('about-summary');
    aboutSummary.textContent = data.settings.summary;
    aboutSummary.classList.add('slide-in-text');
    
    const skillsTitle = document.getElementById('skills-title');
    skillsTitle.textContent = data.sections.about.skills.title;
    
    const skillsList = document.getElementById('skills-list');
    data.sections.about.skills.items.forEach((skill, index) => {
        const span = document.createElement('span');
        span.className = 'skill-tag';
        span.textContent = skill;
        span.style.animationDelay = `${index * 0.05}s`;
        skillsList.appendChild(span);
    });

    // 4. Experience
    document.getElementById('experience-title').textContent = data.sections.experience.title;
    const expList = document.getElementById('experience-list');
    data.sections.experience.items.forEach((job, index) => {
        const div = document.createElement('div');
        div.className = 'card';
        div.style.animationDelay = `${index * 0.15}s`;
        div.innerHTML = `
            <h3 class="animate-text">${job.position}</h3>
            <div class="meta">${job.company} | ${job.period}</div>
            <p class="slide-in-paragraph">${job.description}</p>
        `;
        expList.appendChild(div);
    });

    // 5. Projects
    document.getElementById('projects-title').textContent = data.sections.projects.title;
    const projList = document.getElementById('projects-list');
    data.sections.projects.items.forEach((project, index) => {
        const tagsHTML = project.tags.map(tag => `<span class="skill-tag" style="font-size:0.8rem; padding:0.2rem 0.6rem;">${tag}</span>`).join('');
        const div = document.createElement('div');
        div.className = 'card';
        div.style.animationDelay = `${index * 0.15}s`;
        div.innerHTML = `
            <h3 class="animate-text">${project.title}</h3>
            <p class="slide-in-paragraph" style="margin-bottom: 1rem;">${project.description}</p>
            <div style="margin-bottom: 1rem;">${tagsHTML}</div>
            <a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" style="color: var(--primary-color); text-decoration: none; font-weight: bold;">View Repository &rarr;</a>
        `;
        projList.appendChild(div);
    });

    // 6. Education
    document.getElementById('education-title').textContent = data.sections.education.title;
    const eduList = document.getElementById('education-list');
    data.sections.education.items.forEach((edu, index) => {
        const div = document.createElement('div');
        div.className = 'card';
        div.style.animationDelay = `${index * 0.15}s`;
        div.innerHTML = `
            <h3 class="animate-text">${edu.degree}</h3>
            <div class="meta">${edu.institution} | ${edu.period}</div>
        `;
        eduList.appendChild(div);
    });

    // 6.5. Achievements
    if (data.sections.achievements && data.sections.achievements.enabled) {
        document.getElementById('achievements-title').textContent = data.sections.achievements.title;
        const achList = document.getElementById('achievements-list');
        data.sections.achievements.items.forEach((ach, index) => {
            const div = document.createElement('div');
            div.className = 'card';
            div.style.animationDelay = `${index * 0.15}s`;
            div.innerHTML = `
                <h3 class="animate-text">${ach.title}</h3>
                <p class="slide-in-paragraph">${ach.description}</p>
            `;
            achList.appendChild(div);
        });
    } else {
        // Hide achievements section if not enabled
        document.getElementById('achievements').style.display = 'none';
    }

    // 7. Contact & Footer
    document.getElementById('contact-title').textContent = data.sections.contact.title;
    document.getElementById('contact-email').textContent = data.sections.contact.email;
    document.getElementById('contact-phone').textContent = data.sections.contact.phone;
    document.getElementById('contact-location').textContent = data.sections.contact.location;

    const socialList = document.getElementById('social-links');
    data.sections.social.items.forEach(social => {
        const a = document.createElement('a');
        a.href = social.url;
        a.textContent = social.platform.charAt(0).toUpperCase() + social.platform.slice(1);
        a.target = "_blank";
        a.rel = "noopener noreferrer"; // Security best practice
        socialList.appendChild(a);
    });

    document.getElementById('footer-text').textContent = data.footer.copyright;
}

// Interactive features
function initInteractivity() {
    // Mobile menu toggle
    const menuToggle = document.getElementById('mobile-menu-toggle');
    const navLinks = document.getElementById('nav-links');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });

        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                menuToggle.classList.remove('active');
            });
        });
    }

    // Back to top button
    const backToTopBtn = document.getElementById('back-to-top');
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }

        // Parallax effect on scroll
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
            hero.style.opacity = 1 - (scrolled / 600);
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Add entrance animations on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all cards, sections, and animated text elements
    document.querySelectorAll('.card, .section, .slide-in-paragraph, .animate-text').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(el);
    });

    // Add special animation for sliding paragraphs
    document.querySelectorAll('.slide-in-paragraph').forEach((p, index) => {
        p.style.opacity = '0';
        p.style.transform = 'translateX(-50px)';
        p.style.transition = `opacity 1s ease ${index * 0.1}s, transform 1s ease ${index * 0.1}s`;
    });

    // Add text glow animation to headings
    document.querySelectorAll('.animate-text').forEach((text, index) => {
        text.style.opacity = '0';
        text.style.transform = 'translateX(50px)';
        text.style.transition = `opacity 0.8s ease ${index * 0.1}s, transform 0.8s ease ${index * 0.1}s`;
    });

    // Add stagger animation to skill tags
    document.querySelectorAll('.skill-tag').forEach((tag, index) => {
        tag.style.animationDelay = `${index * 0.05}s`;
    });

    // Magnetic effect on buttons
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            btn.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px) scale(1.05)`;
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translate(0, 0) scale(1)';
        });
    });

    // Add typing effect to hero title (optional)
    const heroName = document.getElementById('hero-name');
    if (heroName && heroName.textContent) {
        const text = heroName.textContent;
        heroName.textContent = '';
        heroName.style.opacity = '1';
        
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                heroName.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        };
        
        setTimeout(typeWriter, 500);
    }
}


// Initialize AI wave background
function initWaveBackground() {
    const canvas = document.getElementById('wave-bg');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    let time = 0;
    
    function drawWave() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Multiple wave layers with AI colors
        drawWaveLayer(time, 0.5, 'rgba(0, 240, 255, 0.08)', 100);
        drawWaveLayer(time * 0.8, 0.3, 'rgba(182, 33, 254, 0.06)', 150);
        drawWaveLayer(time * 1.2, 0.4, 'rgba(255, 0, 255, 0.04)', 200);
        
        time += 0.01;
        requestAnimationFrame(drawWave);
    }
    
    function drawWaveLayer(t, amplitude, color, yOffset) {
        ctx.beginPath();
        ctx.moveTo(0, canvas.height / 2 + yOffset);
        
        for (let x = 0; x < canvas.width; x++) {
            const y = canvas.height / 2 + yOffset +
                     Math.sin(x * 0.01 + t) * amplitude * 50 +
                     Math.sin(x * 0.02 + t * 0.5) * amplitude * 30;
            ctx.lineTo(x, y);
        }
        
        ctx.lineTo(canvas.width, canvas.height);
        ctx.lineTo(0, canvas.height);
        ctx.closePath();
        
        ctx.fillStyle = color;
        ctx.fill();
    }
    
    drawWave();
    
    // Resize handler
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// Initialize parallax scrolling for AI effect
function initParallax() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        
        // Parallax on hero
        const hero = document.querySelector('.hero');
        if (hero && scrolled < window.innerHeight) {
            hero.style.transform = `translateY(${scrolled * 0.4}px)`;
            hero.style.opacity = 1 - (scrolled / 800);
        }
        
        // Subtle parallax on cards
        document.querySelectorAll('.card').forEach((card, index) => {
            const rect = card.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                const speed = 0.03 * (index % 3 + 1);
                const yPos = -(window.pageYOffset - card.offsetTop) * speed;
                card.style.transform = `translateY(${yPos}px)`;
            }
        });
    });
}

// Enhanced createAIParticles function
function createAIParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;
    
    const particleCount = 60;
    const colors = [
        'rgba(0, 240, 255, 0.8)',
        'rgba(182, 33, 254, 0.8)',
        'rgba(255, 0, 255, 0.8)',
        'rgba(59, 130, 246, 0.8)'
    ];
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const size = Math.random() * 8 + 2;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        
        const duration = Math.random() * 12 + 8;
        particle.style.animationDuration = `${duration}s`;
        
        const delay = Math.random() * 5;
        particle.style.animationDelay = `${delay}s`;
        
        const color = colors[i % colors.length];
        particle.style.background = `radial-gradient(circle, ${color} 0%, transparent 70%)`;
        
        if (i % 2 === 0) {
            particle.style.boxShadow = `0 0 ${size * 3}px ${color}`;
        }
        
        particlesContainer.appendChild(particle);
    }
}


// Advanced Scroll Animations - Modern Website Style
function initAdvancedScrollAnimations() {
    // Add scroll reveal classes to elements
    const sections = document.querySelectorAll('.section');
    sections.forEach((section, index) => {
        section.classList.add('scroll-reveal');
        if (index % 2 === 0) {
            section.classList.add('scroll-fade-left');
        } else {
            section.classList.add('scroll-fade-right');
        }
    });

    // Add animations to cards with stagger
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        card.classList.add('scroll-scale-in');
        card.classList.add(`stagger-${(index % 6) + 1}`);
    });

    // Add animations to skill tags
    const skills = document.querySelectorAll('.skill-tag');
    skills.forEach((skill, index) => {
        skill.classList.add('scroll-blur-in');
        skill.classList.add(`stagger-${(index % 6) + 1}`);
    });

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                
                // Add extra animations for specific elements
                if (entry.target.classList.contains('card')) {
                    entry.target.style.animation = 'cardReveal 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards';
                }
            }
        });
    }, observerOptions);

    // Observe all animated elements
    document.querySelectorAll('.scroll-reveal, .scroll-fade-left, .scroll-fade-right, .scroll-scale-in, .scroll-blur-in').forEach(el => {
        scrollObserver.observe(el);
    });

    // Advanced parallax with scroll velocity
    let lastScrollTop = 0;
    let scrollVelocity = 0;
    
    window.addEventListener('scroll', () => {
        const st = window.pageYOffset;
        scrollVelocity = st - lastScrollTop;
        lastScrollTop = st;

        // Parallax effect on cards based on scroll velocity
        cards.forEach((card, index) => {
            if (card.classList.contains('revealed')) {
                const rect = card.getBoundingClientRect();
                const scrollPercent = (window.innerHeight - rect.top) / window.innerHeight;
                
                if (scrollPercent > 0 && scrollPercent < 1) {
                    const speed = 0.05 * (index % 3 + 1);
                    const yPos = scrollVelocity * speed;
                    const scale = 1 + (scrollPercent * 0.02);
                    
                    card.style.transform = `translateY(${yPos}px) scale(${scale})`;
                }
            }
        });

        // Parallax on section titles
        document.querySelectorAll('h2').forEach((title, index) => {
            const rect = title.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                const scrollPercent = (window.innerHeight - rect.top) / window.innerHeight;
                const xPos = (scrollPercent - 0.5) * 50;
                title.style.transform = `translateX(${xPos}px)`;
            }
        });
    });
}

// Scroll Progress Indicator
function initScrollProgress() {
    const progressBar = document.getElementById('scroll-progress');
    
    window.addEventListener('scroll', () => {
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight - windowHeight;
        const scrolled = window.pageYOffset;
        const progress = (scrolled / documentHeight) * 100;
        
        progressBar.style.width = `${progress}%`;
    });
}

// Smooth scroll to anchors with easing
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        e.preventDefault();
        const target = document.querySelector(href);
        
        if (target) {
            const targetPosition = target.offsetTop - 100;
            const startPosition = window.pageYOffset;
            const distance = targetPosition - startPosition;
            const duration = 1200;
            let start = null;
            
            function animation(currentTime) {
                if (start === null) start = currentTime;
                const timeElapsed = currentTime - start;
                const run = easeInOutCubic(timeElapsed, startPosition, distance, duration);
                window.scrollTo(0, run);
                if (timeElapsed < duration) requestAnimationFrame(animation);
            }
            
            function easeInOutCubic(t, b, c, d) {
                t /= d / 2;
                if (t < 1) return c / 2 * t * t * t + b;
                t -= 2;
                return c / 2 * (t * t * t + 2) + b;
            }
            
            requestAnimationFrame(animation);
        }
    });
});

// Add scroll-based blur effect on navigation
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    const scrolled = window.pageYOffset;
    
    if (scrolled > 50) {
        nav.style.backdropFilter = 'blur(40px) saturate(180%)';
        nav.style.background = 'rgba(10, 1, 24, 0.85)';
    } else {
        nav.style.backdropFilter = 'blur(30px) saturate(150%)';
        nav.style.background = 'rgba(10, 1, 24, 0.7)';
    }
});

// Scroll-triggered section highlights
function initSectionHighlights() {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Initialize section highlights
setTimeout(initSectionHighlights, 1000);

// Add momentum scroll effect (smooth inertia)
let isScrolling = false;
let scrollTimeout;

window.addEventListener('scroll', () => {
    isScrolling = true;
    document.body.classList.add('is-scrolling');
    
    clearTimeout(scrollTimeout);
    
    scrollTimeout = setTimeout(() => {
        isScrolling = false;
        document.body.classList.remove('is-scrolling');
    }, 100);
}, { passive: true });
