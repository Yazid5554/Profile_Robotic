// Mobile menu toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Mobile dropdown toggle functionality
document.querySelectorAll('.mobile-dropdown-toggle').forEach(toggle => {
    toggle.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = toggle.getAttribute('data-target');
        const targetDropdown = document.getElementById(targetId);
        
        // Close all other dropdowns
        document.querySelectorAll('.mobile-dropdown-content').forEach(dropdown => {
            if (dropdown.id !== targetId) {
                dropdown.classList.remove('show');
            }
        });
        
        // Toggle current dropdown
        targetDropdown.classList.toggle('show');
    });
});

// Close mobile menu when clicking on a regular link (not dropdown toggle)
document.querySelectorAll('.nav-link:not(.mobile-dropdown-toggle), .mobile-dropdown-content a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        // Close all dropdowns
        document.querySelectorAll('.mobile-dropdown-content').forEach(dropdown => {
            dropdown.classList.remove('show');
        });
    });
});

// Scroll Reveal Animation
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -20px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            // Ensure transform doesn't get overridden
            entry.target.style.position = 'relative';
            entry.target.style.zIndex = 'auto';
        }
    });
}, observerOptions);

// Observe all scroll reveal elements
document.querySelectorAll('.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right').forEach(el => {
    observer.observe(el);
});

// Parallax effect for hero section only
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const heroHeight = hero ? hero.offsetHeight : 0;
    
    // Only apply parallax when we're still in the hero section
    if (hero && scrolled < heroHeight) {
        hero.style.transform = `translateY(${scrolled * 0.3}px)`;
    } else if (hero) {
        hero.style.transform = 'translateY(0)';
    }
});

// Add loading animation to page
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease-in-out';
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const navbarHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = target.offsetTop - navbarHeight - 20;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Add scroll progress indicator
const createScrollProgress = () => {
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, #2d5aa0, #e53e3e);
        z-index: 9999;
        transition: width 0.3s ease;
    `;
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset;
        const docHeight = document.body.offsetHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });
};

createScrollProgress();

// Auto detect active page for navbar
const setActiveNavLink = () => {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link:not(.mobile-dropdown-toggle)');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        // Check if this is home page and link is home
        if ((href === '#top' || href === 'index.html') && 
            (currentPage === 'index.html' || currentPage === '' || window.location.hash === '#top')) {
            link.classList.add('active');
        } else if (href === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
};

// Set active nav on page load
setActiveNavLink();

// Mouse cursor magic effect (exclude more button and logo)
const createCursorMagic = () => {
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    const animateCursor = () => {
        cursorX += (mouseX - cursorX) * 0.1;
        cursorY += (mouseY - cursorY) * 0.1;
        
        // Add magnetic effect to interactive elements (except more button and logo)
        document.querySelectorAll('.magnetic:not(#more-btn):not(.hero-logo)').forEach(el => {
            const rect = el.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            const distance = Math.sqrt((mouseX - centerX) ** 2 + (mouseY - centerY) ** 2);
            
            if (distance < 100) {
                const strength = (100 - distance) / 100;
                const deltaX = (mouseX - centerX) * strength * 0.2;
                const deltaY = (mouseY - centerY) * strength * 0.2;
                el.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
            } else {
                el.style.transform = 'translate(0px, 0px)';
            }
        });
        
        requestAnimationFrame(animateCursor);
    };
    
    animateCursor();
};

createCursorMagic();

// Enhanced parallax effect
let ticking = false;

const updateParallax = () => {
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;
    
    document.querySelectorAll('.hero').forEach(hero => {
        hero.style.transform = `translateY(${rate}px)`;
    });
    
    // Parallax particles
    document.querySelectorAll('.particle').forEach((particle, index) => {
        const speed = (index + 1) * 0.3;
        particle.style.transform = `translateY(${scrolled * speed}px)`;
    });
    
    ticking = false;
};

const requestTick = () => {
    if (!ticking) {
        requestAnimationFrame(updateParallax);
        ticking = true;
    }
};

window.addEventListener('scroll', requestTick);

// Add entrance animation for cards
const addCardAnimations = () => {
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        card.addEventListener('mouseenter', () => {
            card.style.animationDelay = '0s';
            card.style.animation = 'shake 0.5s ease-in-out';
        });
        
        card.addEventListener('mouseleave', () => {
            setTimeout(() => {
                card.style.animation = '';
            }, 500);
        });
    });
};

addCardAnimations();

// Fix typewriter animation - no glitch version
window.addEventListener('load', () => {
    const heroTitle = document.getElementById('hero-title');
    
    if (heroTitle) {
        // Mulai animasi typewriter
        setTimeout(() => {
            heroTitle.classList.add('typing');
        }, 1000);
        
        // Selesaikan animasi dengan smooth transition
        setTimeout(() => {
            heroTitle.classList.remove('typing');
            heroTitle.classList.add('typing-done');
            
            // Force cleanup untuk prevent glitch
            requestAnimationFrame(() => {
                heroTitle.style.animation = 'none';
                heroTitle.style.borderRight = 'none';
                heroTitle.style.overflow = 'visible';
                heroTitle.style.whiteSpace = 'normal';
                heroTitle.style.width = '100%';
                heroTitle.style.display = 'block';
            });
        }, 4000); // 1000ms delay + 3000ms animation
    }
});

// Enhanced More button effects (replace magnetic effect for this button)
const createMoreButtonEffects = () => {
    const moreBtn = document.getElementById('more-btn');
    if (!moreBtn) return;

    // Remove magnetic class to prevent conflicts
    moreBtn.classList.remove('magnetic');
    
    let mouseX = 0, mouseY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        const rect = moreBtn.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const distance = Math.sqrt((mouseX - centerX) ** 2 + (mouseY - centerY) ** 2);
        
        // Different effects based on distance
        if (distance < 80) {
            // Close hover - full effect
            moreBtn.classList.remove('nearby');
            moreBtn.style.transform = 'translateY(-5px) scale(1.08)';
        } else if (distance < 150) {
            // Proximity effect
            moreBtn.classList.add('nearby');
            moreBtn.style.transform = 'translateY(-2px) scale(1.02)';
        } else {
            // Normal state
            moreBtn.classList.remove('nearby');
            moreBtn.style.transform = 'translateY(0px) scale(1)';
        }
    });
    
    // Ensure button stays visible with proper hover states
    moreBtn.addEventListener('mouseenter', () => {
        moreBtn.style.opacity = '1';
        moreBtn.style.visibility = 'visible';
    });
    
    moreBtn.addEventListener('mouseleave', () => {
        moreBtn.style.transform = 'translateY(0px) scale(1)';
        moreBtn.classList.remove('nearby');
    });
};

// Initialize enhanced effects after button appears
setTimeout(() => {
    createMoreButtonEffects();
}, 5000); // After button appears

// Update active state on scroll for single page
let scrollTimer = null;
window.addEventListener('scroll', () => {
    if (scrollTimer) {
        clearTimeout(scrollTimer);
    }
    
    scrollTimer = setTimeout(() => {
        setActiveNavLink();
    }, 100);
});