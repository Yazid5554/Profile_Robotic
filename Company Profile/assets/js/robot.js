const currentPage = window.location.pathname.split('/').pop() || 'index.html';

if (currentPage === 'robot.html') {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        if (link.textContent.includes('Robotica')) {
            link.classList.add('active');
            // Tambahkan teks indikator
            const indicator = document.createElement('span');
            indicator.style.fontSize = '0.8rem';
            indicator.style.opacity = '0.8';
            link.appendChild(indicator);
        }
    });
    
    // Highlight Robot di dropdown
    document.querySelectorAll('.dropdown a').forEach(dropLink => {
        if (dropLink.textContent === 'Robot') {
            dropLink.style.background = '#e8f4f8';
            dropLink.style.fontWeight = 'bold';
            dropLink.style.color = '#2d5aa0';
        }
    });
}

const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

document.querySelectorAll('.nav-link-with-dropdown').forEach(link => {
    link.addEventListener('click', (e) => {
        if (window.innerWidth <= 1090) {
            e.preventDefault();
            const parentItem = link.parentElement;
            document.querySelectorAll('.nav-item').forEach(item => {
                if (item !== parentItem) item.classList.remove('mobile-expanded');
            });
            parentItem.classList.toggle('mobile-expanded');
        }
    });
});

document.querySelectorAll('.nav-link:not(.nav-link-with-dropdown), .mobile-dropdown a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('mobile-expanded');
        });
    });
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

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            entry.target.querySelectorAll('.list li').forEach((item, i) => {
                setTimeout(() => item.classList.add('revealed'), i * 100);
            });
            entry.target.querySelectorAll('.robot-visual').forEach((visual, i) => {
                setTimeout(() => visual.classList.add('revealed'), i * 200);
            });
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right').forEach(el => observer.observe(el));

const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.querySelectorAll('.card').forEach((card, i) => {
                setTimeout(() => card.classList.add('revealed'), i * 100);
            });
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.cards').forEach(c => cardObserver.observe(c));

const toolObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.querySelectorAll('.tool-card').forEach((card, i) => {
                setTimeout(() => card.classList.add('revealed'), i * 100);
            });
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.tools-grid').forEach(g => toolObserver.observe(g));

const footerObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('revealed');
    });
}, { threshold: 0.1 });

document.querySelectorAll('.footer').forEach(f => footerObserver.observe(f));