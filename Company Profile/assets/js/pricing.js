// ===== SCRIPT LENGKAP UNTUK pricing.html =====
// Letakkan sebelum </body>

// Mobile menu toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Mobile dropdown toggle
document.querySelectorAll('.nav-link-with-dropdown').forEach(link => {
    link.addEventListener('click', (e) => {
        if (window.innerWidth <= 1090) {
            e.preventDefault();
            const parentItem = link.parentElement;
            
            document.querySelectorAll('.nav-item').forEach(item => {
                if (item !== parentItem) {
                    item.classList.remove('mobile-expanded');
                }
            });
            
            parentItem.classList.toggle('mobile-expanded');
        }
    });
});

// Close mobile menu
document.querySelectorAll('.dropdown a, .mobile-dropdown a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('mobile-expanded');
        });
    });
});

document.querySelectorAll('.nav-link').forEach(link => {
    if (!link.classList.contains('nav-link-with-dropdown')) {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    }
});


        // Progress bar pelangi
        const progressBar = document.createElement('div');
progressBar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 0%;
    height: 3px;
    background: linear-gradient(90deg, #00979d, #00b4d8, #0077b6, #06d6a0, #f77f00, #9d4edd);
    z-index: 9999;
    transition: width 0.3s ease;
    box-shadow: 0 0 10px rgba(0,180,216,0.5);
`;
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight; // Total height of the document
    const windowHeight = window.innerHeight; // Height of the visible viewport
    const scrollPercent = (scrollTop / (docHeight - windowHeight)) * 100;
    console.log(`ScrollTop: ${scrollTop}, DocHeight: ${docHeight}, WindowHeight: ${windowHeight}, ScrollPercent: ${scrollPercent}`);
    progressBar.style.width = `${Math.min(scrollPercent, 100)}%`;
});

// 3D Tilt Effect on Mouse Move
document.querySelectorAll('.pricing-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        card.style.transform = `translateY(-20px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) rotateX(0) rotateY(0) scale(1)';
    });
});

// Pricing button interaction dengan parameter ke kontak.html
document.querySelectorAll('.pricing-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const card = btn.closest('.pricing-card');
        const program = card.dataset.program;
        
        // Mapping program name ke subject
        const programNames = {
            'mozaik': 'Mozaik',
            'wedo': 'WeDo',
            'mechanic': 'Basic Mechanic',
            'robot': 'Robot',
            'arduino': 'Arduino',
            'scratch': 'Scratch'
        };
        
        // Mapping program ke budget dengan harga exact
        const programBudgets = {
            'mozaik': 'Rp 345.000',
            'wedo': 'Rp 370.000',
            'mechanic': 'Rp 450.000',
            'robot': 'Rp 450.000',
            'arduino': 'Rp 650.000',
            'scratch': 'Rp 550.000'
        };
        
        const subject = programNames[program] || program;
        const budget = programBudgets[program] || '';
        
        // Redirect ke kontak dengan parameter
        window.location.href = `kontak.html?subject=${encodeURIComponent(subject)}&budget=${encodeURIComponent(budget)}`;
    });
});

// CTA Button - ke kontak tanpa parameter
document.querySelector('.cta-btn').addEventListener('click', (e) => {
    e.preventDefault();
    window.location.href = 'kontak.html';
});