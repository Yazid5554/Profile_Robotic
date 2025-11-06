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

    // Auto-fill budget based on subject selection
    const subjectToBudgetMap = {
        'Mozaik': 'Rp 345.000',
        'WeDo': 'Rp 370.000',
        'Basic Mechanic': 'Rp 450.000',
        'Robot': 'Rp 450.000',
        'Arduino': 'Belum tersedia',
        'Scratch': 'Belum tersedia',
    };

    // Auto-fill form from URL parameters
    window.addEventListener('DOMContentLoaded', () => {
        const urlParams = new URLSearchParams(window.location.search);
        const subject = urlParams.get('subject');
        const budget = urlParams.get('budget');

        if (subject) {
            const subjectSelect = document.getElementById('subject');
            for (let i = 0; i < subjectSelect.options.length; i++) {
                if (subjectSelect.options[i].value === subject) {
                    subjectSelect.selectedIndex = i;
                    // Trigger auto-fill budget
                    const budgetValue = subjectToBudgetMap[subject] || budget;
                    if (budgetValue) {
                        document.getElementById('budget').value = budgetValue;
                    }
                    break;
                }
            }
        }
    });

    // Auto-fill budget when subject changes (Manual Selection)
    document.getElementById('subject').addEventListener('change', function() {
        const selectedSubject = this.value;
        const budgetInput = document.getElementById('budget');
        
        if (subjectToBudgetMap[selectedSubject]) {
            const budgetValue = subjectToBudgetMap[selectedSubject];
            budgetInput.value = budgetValue;
            
            // Add animation effect
            budgetInput.style.transition = 'all 0.4s ease';
            budgetInput.style.transform = 'scale(1.05)';
            budgetInput.style.borderColor = '#06d6a0';
            budgetInput.style.boxShadow = '0 0 20px rgba(6, 214, 160, 0.5)';
            budgetInput.style.background = '#e6fff9';
            budgetInput.style.color = '#06d6a0';
            budgetInput.style.fontWeight = 'bold';
            
            setTimeout(() => {
                budgetInput.style.transform = 'scale(1)';
                budgetInput.style.borderColor = '#06d6a0';
                budgetInput.style.background = '#f0fff9';
            }, 500);
            
        } else {
            // Reset if subject is not in map (like "Informasi Umum")
            budgetInput.value = '';
            budgetInput.style.background = '#f0f4f8';
            budgetInput.style.color = '#999';
            budgetInput.style.borderColor = '#e2e8f0';
            budgetInput.style.fontWeight = 'normal';
        }
    });

    // Scroll progress indicator dengan gradient pelangi
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 4px;
        background: linear-gradient(90deg, #00979d, #00b4d8, #0077b6, #06d6a0, #f77f00, #9d4edd, #e63946);
        z-index: 9999;
        transition: width 0.3s ease;
        box-shadow: 0 0 20px rgba(0,180,216,0.8), 0 0 40px rgba(157,78,221,0.6);
    `;
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset;
        const docHeight = document.body.offsetHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });

    // Form validation & submission
    const contactForm = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Validasi form
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value.trim();

        if (!name || !email || !phone || !subject || !message) {
            alert('Mohon lengkapi semua field yang wajib diisi (*)');
            return;
        }

        // Show success message
        successMessage.classList.add('show');

        // Submit form after 1.5 seconds
        setTimeout(() => {
            contactForm.submit();
        }, 1500);
    });

    // Reset form
    contactForm.addEventListener('reset', () => {
        successMessage.classList.remove('show');
        setTimeout(() => {
            if (window.location.search) {
                window.history.replaceState({}, document.title, window.location.pathname);
            }
        }, 100);
    });

    // Parallax effect on scroll
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });

    // Add ripple effect to buttons
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.5);
                left: ${x}px;
                top: ${y}px;
                pointer-events: none;
                animation: ripple 0.6s ease-out;
            `;
            
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });