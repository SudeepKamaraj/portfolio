/*===== MENU SHOW =====*/
const showMenu = (toggleId, navId) => {
    const toggle = document.getElementById(toggleId),
        nav = document.getElementById(navId)

    if (toggle && nav) {
        toggle.addEventListener('click', () => {
            nav.classList.toggle('show')
        })
    }
}
showMenu('nav-toggle', 'nav-menu')

/*==================== REMOVE MENU MOBILE ====================*/
const navLink = document.querySelectorAll('.nav__link')

function linkAction() {
    const navMenu = document.getElementById('nav-menu')
    navMenu.classList.remove('show')
}
navLink.forEach(n => n.addEventListener('click', linkAction))

/*==================== SCROLL SECTIONS ACTIVE LINK ====================*/
const sections = document.querySelectorAll('section[id]')

const scrollActive = () => {
    const scrollDown = window.scrollY

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight,
            sectionTop = current.offsetTop - 58,
            sectionId = current.getAttribute('id'),
            sectionsClass = document.querySelector('.nav__menu a[href*=' + sectionId + ']')

        if (scrollDown > sectionTop && scrollDown <= sectionTop + sectionHeight) {
            sectionsClass.classList.add('active-link')
        } else {
            sectionsClass.classList.remove('active-link')
        }
    })
}
window.addEventListener('scroll', scrollActive)

/*===== SCROLL REVEAL ANIMATION =====*/
const sr = ScrollReveal({
    origin: 'top',
    distance: '60px',
    duration: 2000,
    delay: 200,
});

sr.reveal('.home__data, .about__img, .skills__subtitle, .skills__text', {});
sr.reveal('.home__img, .about__subtitle, .about__text, .skills__img', { delay: 400 });
sr.reveal('.home__social-icon', { interval: 200 });
sr.reveal('.skills__data, .work__img, .contact__input', { interval: 200 });

/*===== LOADING ANIMATION =====*/
window.addEventListener('load', () => {
    const loadingOverlay = document.querySelector('.loading-overlay');
    setTimeout(() => {
        loadingOverlay.classList.add('hidden');
    }, 1000);
});

/*===== SCROLL PROGRESS BAR =====*/
window.addEventListener('scroll', () => {
    const scrollProgress = document.querySelector('.scroll-progress');
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPercent = (scrollTop / scrollHeight) * 100;
    scrollProgress.style.width = scrollPercent + '%';

    // Add scrolled class to header
    const header = document.querySelector('.l-header');
    if (scrollTop > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

/*===== DARK MODE TOGGLE =====*/
const themeToggle = document.querySelector('.theme-toggle');
const themeIcon = themeToggle.querySelector('i');

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem('theme') || 'light';
if (currentTheme === 'dark') {
    document.body.classList.add('dark-mode');
    themeIcon.classList.replace('bx-moon', 'bx-sun');
}

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');

    if (document.body.classList.contains('dark-mode')) {
        themeIcon.classList.replace('bx-moon', 'bx-sun');
        localStorage.setItem('theme', 'dark');
    } else {
        themeIcon.classList.replace('bx-sun', 'bx-moon');
        localStorage.setItem('theme', 'light');
    }
});

/*===== PARTICLE ANIMATION =====*/
const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particlesArray = [];

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
        this.opacity = Math.random() * 0.5 + 0.2;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > canvas.width || this.x < 0) {
            this.speedX = -this.speedX;
        }
        if (this.y > canvas.height || this.y < 0) {
            this.speedY = -this.speedY;
        }
    }

    draw() {
        ctx.fillStyle = `rgba(102, 126, 234, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function initParticles() {
    particlesArray = [];
    const numberOfParticles = (canvas.width * canvas.height) / 15000;
    for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();

        // Connect nearby particles
        for (let j = i; j < particlesArray.length; j++) {
            const dx = particlesArray[i].x - particlesArray[j].x;
            const dy = particlesArray[i].y - particlesArray[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 100) {
                ctx.strokeStyle = `rgba(102, 126, 234, ${0.2 - distance / 500})`;
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(particlesArray[i].x, particlesArray[i].y);
                ctx.lineTo(particlesArray[j].x, particlesArray[j].y);
                ctx.stroke();
            }
        }
    }
    requestAnimationFrame(animateParticles);
}

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initParticles();
});

initParticles();
animateParticles();

/*===== SCROLL DOWN BUTTON =====*/
const scrollDownBtn = document.querySelector('.scroll-down');

if (scrollDownBtn) {
    scrollDownBtn.addEventListener('click', () => {
        const aboutSection = document.querySelector('#about');
        if (aboutSection) {
            aboutSection.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });

    // Hide scroll down button when user scrolls past home section
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 100) {
            scrollDownBtn.style.opacity = '0';
            scrollDownBtn.style.pointerEvents = 'none';
        } else {
            scrollDownBtn.style.opacity = '1';
            scrollDownBtn.style.pointerEvents = 'auto';
        }
    });
}

/*===== SCROLL TO TOP BUTTON =====*/
const scrollTopBtn = document.querySelector('.scroll-top');

if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/*===== CUSTOM CURSOR =====*/
const cursor = document.querySelector('.custom-cursor');

if (cursor) {
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    document.addEventListener('mousedown', () => {
        cursor.classList.add('active');
    });

    document.addEventListener('mouseup', () => {
        cursor.classList.remove('active');
    });

    // Add hover effect to interactive elements
    const interactiveElements = document.querySelectorAll('a, button, input, textarea');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('active'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('active'));
    });
}

/*===== SECTION REVEAL ON SCROLL =====*/
const revealSections = () => {
    const allSections = document.querySelectorAll('.section');

    allSections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (sectionTop < windowHeight * 0.75) {
            section.classList.add('visible');
        }
    });
};

window.addEventListener('scroll', revealSections);
window.addEventListener('load', revealSections);

/*===== ANIMATED COUNTER FOR HOME STATS =====*/
const animateCounter = (element) => {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;

    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    };

    updateCounter();
};

// Trigger counter animation when home section is visible
const observeCounters = () => {
    const counters = document.querySelectorAll('.stat-number');
    const homeSection = document.getElementById('home');

    if (!homeSection) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                counters.forEach(counter => {
                    if (!counter.classList.contains('animated')) {
                        animateCounter(counter);
                        counter.classList.add('animated');
                    }
                });
            }
        });
    }, { threshold: 0.5 });

    observer.observe(homeSection);
};

observeCounters();

/*===== TYPING EFFECT ENHANCEMENT =====*/
const typingTexts = ['Full Stack Developer', 'MERN Stack Expert', 'UI/UX Enthusiast', 'Problem Solver'];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingElement = document.querySelector('.typing-text');

if (typingElement) {
    const typeText = () => {
        const currentText = typingTexts[textIndex];

        if (isDeleting) {
            typingElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? 50 : 100;

        if (!isDeleting && charIndex === currentText.length) {
            typeSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % typingTexts.length;
            typeSpeed = 500;
        }

        setTimeout(typeText, typeSpeed);
    };

    setTimeout(typeText, 1000);
}

/*===== CONTACT FORM VALIDATION & SUBMISSION =====*/
const contactForm = document.getElementById('contactForm');
const API_URL = 'http://localhost:5000/api';

if (contactForm) {
    const nameInput = document.getElementById('contactName');
    const emailInput = document.getElementById('contactEmail');
    const messageInput = document.getElementById('contactMessage');

    // Real-time validation
    const validateInput = (input, validationFn) => {
        input.addEventListener('blur', () => {
            const errorSpan = input.parentElement.querySelector('.input-error');
            if (!validationFn(input.value)) {
                input.classList.add('invalid');
                input.classList.remove('valid');
                errorSpan.classList.add('show');
            } else {
                input.classList.add('valid');
                input.classList.remove('invalid');
                errorSpan.classList.remove('show');
            }
        });

        input.addEventListener('input', () => {
            if (input.classList.contains('invalid') && validationFn(input.value)) {
                input.classList.add('valid');
                input.classList.remove('invalid');
                input.parentElement.querySelector('.input-error').classList.remove('show');
            }
        });
    };

    validateInput(nameInput, (value) => value.trim().length >= 2);
    validateInput(emailInput, (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value));
    validateInput(messageInput, (value) => value.trim().length >= 10);

    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = {
            name: nameInput.value.trim(),
            email: emailInput.value.trim(),
            message: messageInput.value.trim()
        };

        // Validation
        if (!formData.name || formData.name.length < 2) {
            showNotification('Please enter a valid name (at least 2 characters)', 'error');
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }

        if (!formData.message || formData.message.length < 10) {
            showNotification('Please enter a message (at least 10 characters)', 'error');
            return;
        }

        const submitButton = contactForm.querySelector('.contact__button');
        const buttonText = submitButton.querySelector('.button-text');
        const buttonLoader = submitButton.querySelector('.button-loader');

        // Show loading state
        submitButton.disabled = true;
        buttonText.style.display = 'none';
        buttonLoader.style.display = 'inline-block';

        try {
            const response = await fetch(`${API_URL}/contact/submit`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (response.ok && data.success) {
                showNotification(data.message || 'Message sent successfully! I will get back to you soon.', 'success');

                // Reset form
                nameInput.value = '';
                emailInput.value = '';
                messageInput.value = '';
                nameInput.classList.remove('valid', 'invalid');
                emailInput.classList.remove('valid', 'invalid');
                messageInput.classList.remove('valid', 'invalid');

                // Add success animation
                submitButton.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    submitButton.style.transform = 'scale(1)';
                }, 200);
            } else {
                showNotification(data.message || 'Failed to send message. Please try again.', 'error');
            }
        } catch (error) {
            console.error('Contact form error:', error);
            showNotification('Network error. Please check your connection and try again.', 'error');
        } finally {
            submitButton.disabled = false;
            buttonText.style.display = 'inline';
            buttonLoader.style.display = 'none';
        }
    });
}

// Show notification function
function showNotification(message, type = 'info') {
    const existingNotification = document.querySelector('.custom-notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    const notification = document.createElement('div');
    notification.className = `custom-notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">${type === 'success' ? '✓' : '✕'}</span>
            <span class="notification-message">${message}</span>
        </div>
    `;

    document.body.appendChild(notification);

    setTimeout(() => notification.classList.add('show'), 100);

    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

/*===== TYPING EFFECT FOR TITLE =====*/
const typingText = document.querySelector('.home__title-color');
if (typingText) {
    const originalText = typingText.textContent;
    typingText.textContent = '';
    let i = 0;

    const typeWriter = () => {
        if (i < originalText.length) {
            typingText.textContent += originalText.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    };

    setTimeout(typeWriter, 500);
}

/*===== SKILL BARS ANIMATION =====*/
const animateSkillBars = () => {
    const skillsData = document.querySelectorAll('.skills__data');

    skillsData.forEach((skillData, index) => {
        const skillDataTop = skillData.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (skillDataTop < windowHeight * 0.85) {
            // Add animated class to trigger bar animation
            setTimeout(() => {
                skillData.classList.add('animated');
            }, index * 100);
        }
    });

    // Animate tech categories
    const techCategories = document.querySelectorAll('.tech-category');
    techCategories.forEach((category, index) => {
        const categoryTop = category.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (categoryTop < windowHeight * 0.85) {
            setTimeout(() => {
                category.style.opacity = '1';
                category.style.transform = 'scale(1)';
            }, index * 150);
        }
    });

    // Animate tech items on hover
    const techItems = document.querySelectorAll('.tech-item');
    techItems.forEach((item, index) => {
        const itemTop = item.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (itemTop < windowHeight * 0.85) {
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }, index * 50);
        }
    });
};

window.addEventListener('scroll', animateSkillBars);
window.addEventListener('load', animateSkillBars);

/*===== SMOOTH SCROLL FOR ALL LINKS =====*/
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

/*===== CERTIFICATION & TOOLS ANIMATION ON SCROLL =====*/
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
};

const animateOnScroll = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-visible');

            // Add stagger animation to children
            if (entry.target.classList.contains('certification-card')) {
                const certItems = entry.target.querySelectorAll('.cert-item');
                certItems.forEach((item, index) => {
                    setTimeout(() => {
                        item.style.animation = `slideInCert 0.6s ease forwards`;
                    }, index * 200);
                });
            }

            if (entry.target.classList.contains('tools-card')) {
                const skillCategories = entry.target.querySelectorAll('.skill-category');
                skillCategories.forEach((category, index) => {
                    setTimeout(() => {
                        category.style.animation = `fadeInUp 0.6s ease forwards`;
                    }, index * 200);
                });

                const toolBadges = entry.target.querySelectorAll('.tool-badge');
                toolBadges.forEach((badge, index) => {
                    setTimeout(() => {
                        badge.style.animation = `popIn 0.5s ease forwards`;
                    }, 700 + (index * 100));
                });
            }
        }
    });
}, observerOptions);

// Observe certification and tools cards
document.addEventListener('DOMContentLoaded', () => {
    const certCard = document.querySelector('.certification-card');
    const toolsCard = document.querySelector('.tools-card');
    const interestCard = document.querySelector('.interest-card');
    const projectCards = document.querySelectorAll('.project-card');

    if (certCard) {
        animateOnScroll.observe(certCard);
    }

    if (toolsCard) {
        animateOnScroll.observe(toolsCard);
    }

    if (interestCard) {
        animateOnScroll.observe(interestCard);
    }

    // Observe project cards
    projectCards.forEach(card => {
        animateOnScroll.observe(card);
    });

    // Add hover effect to tool badges
    const toolBadges = document.querySelectorAll('.tool-badge');
    toolBadges.forEach(badge => {
        badge.addEventListener('mouseenter', () => {
            badge.style.transform = 'scale(1.15) rotate(5deg)';
        });

        badge.addEventListener('mouseleave', () => {
            badge.style.transform = 'scale(1) rotate(0deg)';
        });
    });

    // Add click effect to certification items
    const certItems = document.querySelectorAll('.cert-item');
    certItems.forEach(item => {
        item.addEventListener('click', () => {
            item.style.animation = 'none';
            setTimeout(() => {
                item.style.animation = 'slideInCert 0.6s ease forwards, checkPulse 2s ease-in-out infinite';
            }, 10);
        });
    });

    // Add interactive effects to interest items
    const interestItems = document.querySelectorAll('.interest-item');
    interestItems.forEach((item, index) => {
        // Add click effect
        item.addEventListener('click', () => {
            item.style.animation = 'none';
            setTimeout(() => {
                item.style.animation = `slideInInterest 0.6s ease forwards ${0.3 + (index * 0.2)}s`;
            }, 10);
        });

        // Add subtle tilt effect on mouse move
        item.addEventListener('mousemove', (e) => {
            const rect = item.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;

            item.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });

        item.addEventListener('mouseleave', () => {
            item.style.transform = '';
        });
    });
});

// Add click-to-copy functionality for contact info
const contactCards = document.querySelectorAll('.contact-info-card');
contactCards.forEach(card => {
    card.addEventListener('click', (e) => {
        // Don't trigger if clicking the link itself
        if (e.target.tagName === 'A') return;

        const contactValue = card.querySelector('.contact-value');
        const textToCopy = contactValue.textContent;

        // Copy to clipboard
        navigator.clipboard.writeText(textToCopy).then(() => {
            // Visual feedback
            const originalBg = card.style.background;
            card.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
            card.style.color = 'white';

            const label = card.querySelector('.contact-label');
            const value = card.querySelector('.contact-value');
            const originalLabelText = label.textContent;

            label.textContent = '✓ Copied!';
            label.style.color = 'white';
            value.style.color = 'white';

            setTimeout(() => {
                card.style.background = originalBg;
                card.style.color = '';
                label.textContent = originalLabelText;
                label.style.color = '';
                value.style.color = '';
            }, 1500);
        }).catch(err => {
            console.log('Failed to copy:', err);
        });
    });

    // Add hover cursor pointer
    card.style.cursor = 'pointer';
    card.title = 'Click to copy';
});

console.log('%c🚀 Portfolio Loaded Successfully!', 'color: #667eea; font-size: 20px; font-weight: bold;');
console.log('%c✨ Enhanced with Advanced UI Features', 'color: #764ba2; font-size: 14px;');
console.log('%c🎨 Certification & Tools Animations Ready!', 'color: #f093fb; font-size: 14px;');
console.log('%c📧 Contact Cards with Click-to-Copy!', 'color: #4facfe; font-size: 14px;');
console.log('%c💡 Area of Interest with 3D Effects!', 'color: #23d5ab; font-size: 14px;');

/*===== SKILL CARDS ANIMATION =====*/
document.addEventListener('DOMContentLoaded', () => {
    const skillBoxes = document.querySelectorAll('.skill-box');

    // Intersection Observer for triggering animations on scroll
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    };

    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                skillObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all skill boxes
    skillBoxes.forEach(box => {
    });
});

/*===== ENHANCED SKILLS ANIMATIONS =====*/
document.addEventListener('DOMContentLoaded', () => {
    // Animate skill bars when they come into view
    const skillCards = document.querySelectorAll('.skill-card');

    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');

                // Animate the skill bar
                const skillBar = entry.target.querySelector('.skill-bar');
                if (skillBar) {
                    const level = skillBar.getAttribute('data-level');
                    setTimeout(() => {
                        skillBar.style.width = level + '%';
                    }, 200);
                }

                skillObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.3,
        rootMargin: '0px 0px -50px 0px'
    });

    skillCards.forEach(card => {
        skillObserver.observe(card);
    });

    // Add hover effects to tool badges
    const toolBadges = document.querySelectorAll('.tool-badge');
    toolBadges.forEach(badge => {
        badge.addEventListener('mouseenter', () => {
            badge.style.transform = 'translateY(-5px) scale(1.05) rotate(2deg)';
        });

        badge.addEventListener('mouseleave', () => {
            badge.style.transform = 'translateY(0) scale(1) rotate(0deg)';
        });
    });

    // Add click effect to certification cards
    const certCards = document.querySelectorAll('.cert-card');
    certCards.forEach(card => {
        card.addEventListener('click', () => {
            const checkIcon = card.querySelector('.cert-check');
            checkIcon.style.animation = 'none';
            setTimeout(() => {
                checkIcon.style.animation = 'checkBounce 0.5s ease';
            }, 10);
        });
    });

    // Add parallax effect to soft skill cards
    const softSkillCards = document.querySelectorAll('.soft-skill-card');
    softSkillCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateX(10px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateX(0)';
        });
    });

    // Animate category headers on scroll
    const categoryHeaders = document.querySelectorAll('.category-header');
    const headerObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const icon = entry.target.querySelector('i');
                if (icon) {
                    icon.style.animation = 'iconPulse 2s ease-in-out infinite, bounce 1s ease';
                }
                headerObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.5
    });

    categoryHeaders.forEach(header => {
        headerObserver.observe(header);
    });
});

console.log('%c✨ Enhanced Skills Section Loaded!', 'color: #667eea; font-size: 16px; font-weight: bold;');
console.log('%c🎯 Skill Bars with Animated Progress', 'color: #764ba2; font-size: 12px;');
console.log('%c🛠️ Interactive Tool Badges', 'color: #f093fb; font-size: 12px;');
console.log('%c🎓 Certification Cards with Animations', 'color: #4ade80; font-size: 12px;');

