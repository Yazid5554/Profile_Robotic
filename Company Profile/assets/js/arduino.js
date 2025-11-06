 // Mark current page in navbar
 const currentPage = window.location.pathname.split('/').pop() || 'index.html';

 // Check if we're on arduino page
 if (currentPage === 'arduino.html') {
     // Add active to Coding parent menu
     const navLinks = document.querySelectorAll('.nav-link');
     navLinks.forEach(link => {
         if (link.textContent.includes('Coding')) {
             link.classList.add('active');
             // Add indicator text
             const indicator = document.createElement('span');
             indicator.style.fontSize = '0.8rem';
             indicator.style.opacity = '0.8';
             link.appendChild(indicator);
         }
     });
     
     // Also highlight Arduino in dropdown
     document.querySelectorAll('.dropdown a').forEach(dropLink => {
         if (dropLink.textContent === 'Arduino') {
             dropLink.style.background = '#e8f4f8';
             dropLink.style.fontWeight = 'bold';
             dropLink.style.color = '#0077b6';
         }
     });
 }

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
             
             // Close other dropdowns
             document.querySelectorAll('.nav-item').forEach(item => {
                 if (item !== parentItem) {
                     item.classList.remove('mobile-expanded');
                 }
             });
             
             // Toggle current dropdown
             parentItem.classList.toggle('mobile-expanded');
         }
     });
 });

 // Mobile dropdown toggle
 document.querySelectorAll('.nav-item').forEach(item => {
     const link = item.querySelector('.nav-link');
     const dropdown = item.querySelector('.dropdown');
     
     if (dropdown) {
         link.addEventListener('click', (e) => {
             if (window.innerWidth <= 768) {
                 e.preventDefault();
                 item.classList.toggle('active');
             }
         });
     }
 });

 // Close mobile menu when clicking on a dropdown link
 document.querySelectorAll('.dropdown a').forEach(link => {
     link.addEventListener('click', () => {
         hamburger.classList.remove('active');
         navMenu.classList.remove('active');
         document.querySelectorAll('.nav-item').forEach(item => {
             item.classList.remove('active');
         });
     });
 });

 // Close mobile menu when clicking on regular nav links (not dropdown parents)
 document.querySelectorAll('.nav-link').forEach(link => {
     if (!link.parentElement.querySelector('.dropdown')) {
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

 // Scroll Reveal Animation
 const observerOptions = {
     threshold: 0.1,
     rootMargin: '0px 0px -50px 0px'
 };

 const observer = new IntersectionObserver((entries) => {
     entries.forEach(entry => {
         if (entry.isIntersecting) {
             entry.target.classList.add('revealed');
             
             // Animate list items
             const listItems = entry.target.querySelectorAll('.list li');
             listItems.forEach((item, i) => {
                 setTimeout(() => {
                     item.classList.add('revealed');
                 }, i * 100);
             });
             
             // Animate arduino visuals
             const arduinoVisuals = entry.target.querySelectorAll('.arduino-visual');
             arduinoVisuals.forEach((visual, i) => {
                 setTimeout(() => {
                     visual.classList.add('revealed');
                 }, i * 200);
             });
         }
     });
 }, observerOptions);

 // Observe all scroll reveal elements
 document.querySelectorAll('.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right').forEach(el => {
     observer.observe(el);
 });

 // Observe cards
 const cardObserver = new IntersectionObserver((entries) => {
     entries.forEach(entry => {
         if (entry.isIntersecting) {
             const cards = entry.target.querySelectorAll('.card');
             cards.forEach((card, index) => {
                 setTimeout(() => {
                     card.classList.add('revealed');
                 }, index * 100);
             });
         }
     });
 }, observerOptions);

 document.querySelectorAll('.cards').forEach(container => {
     cardObserver.observe(container);
 });

 // Observe gallery cards
 const galleryObserver = new IntersectionObserver((entries) => {
     entries.forEach(entry => {
         if (entry.isIntersecting) {
             const galleryCards = entry.target.querySelectorAll('.gallery-card');
             galleryCards.forEach((card, index) => {
                 setTimeout(() => {
                     card.classList.add('revealed');
                 }, index * 150);
             });
         }
     });
 }, observerOptions);

 document.querySelectorAll('.arduino-gallery').forEach(gallery => {
     galleryObserver.observe(gallery);
 });

 // Observe footer
 const footerObserver = new IntersectionObserver((entries) => {
     entries.forEach(entry => {
         if (entry.isIntersecting) {
             entry.target.classList.add('revealed');
         }
     });
 }, { threshold: 0.1 });

 document.querySelectorAll('.footer').forEach(footer => {
     footerObserver.observe(footer);
 });

 // Parallax effect for floating code icons
 window.addEventListener('scroll', () => {
     const scrolled = window.pageYOffset;
     const parallax = document.querySelectorAll('.floating-code');
     
     parallax.forEach((element, index) => {
         const speed = 0.3 + (index * 0.1);
         const yPos = -(scrolled * speed);
         element.style.transform = `translateY(${yPos}px)`;
     });
 });

 // Smooth scrolling for anchor links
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

 // Easter egg - Click showcase icons in sequence (coding theme)
 let clickSequence = [];
 const targetSequence = ['teal', 'cyan', 'blue', 'green', 'orange'];

 document.querySelectorAll('.showcase-icon').forEach(icon => {
     icon.addEventListener('click', () => {
         const colorClass = Array.from(icon.classList).find(cls => cls.startsWith('color-'));
         const color = colorClass.replace('color-', '');
         clickSequence.push(color);
         
         if (clickSequence.length > targetSequence.length) {
             clickSequence.shift();
         }
         
         if (JSON.stringify(clickSequence) === JSON.stringify(targetSequence)) {
             triggerCodeAnimation();
             clickSequence = [];
         }
     });
 });

 function triggerCodeAnimation() {
     // Create falling code symbols effect
     const codeSymbols = ['<', '>', '{', '}', '(', ')', ';', '=', '+', '-', '*', '/', '0', '1'];
     for (let i = 0; i < 40; i++) {
         setTimeout(() => {
             const code = document.createElement('div');
             code.textContent = codeSymbols[Math.floor(Math.random() * codeSymbols.length)];
             code.style.cssText = `
                 position: fixed;
                 font-size: ${20 + Math.random() * 30}px;
                 font-weight: bold;
                 color: ${['#00979d', '#00b4d8', '#0077b6', '#06d6a0', '#f77f00', '#9d4edd'][Math.floor(Math.random() * 6)]};
                 left: ${Math.random() * window.innerWidth}px;
                 top: -50px;
                 z-index: 9999;
                 pointer-events: none;
                 font-family: 'Courier New', monospace;
             `;
             
             const style = document.createElement('style');
             const animName = 'codeFall' + i;
             style.textContent = `
                 @keyframes ${animName} {
                     to {
                         transform: translateY(${window.innerHeight + 100}px) rotate(${Math.random() * 360}deg);
                         opacity: 0;
                     }
                 }
             `;
             document.head.appendChild(style);
             code.style.animation = `${animName} ${2 + Math.random() * 2}s linear forwards`;
             
             document.body.appendChild(code);
             setTimeout(() => {
                 code.remove();
                 style.remove();
             }, 4000);
         }, i * 40);
     }
     
     // Show success message
     const message = document.createElement('div');
     message.innerHTML = '<i class="fas fa-code"></i> Amazing! Kamu Menemukan Kode Rahasia! <i class="fas fa-terminal"></i>';
     message.style.cssText = `
         position: fixed;
         top: 50%;
         left: 50%;
         transform: translate(-50%, -50%) scale(0);
         background: linear-gradient(135deg, #0077b6 0%, #00979d 100%);
         color: white;
         padding: 2rem 3rem;
         border-radius: 20px;
         font-size: 1.5rem;
         font-weight: bold;
         z-index: 10000;
         box-shadow: 0 20px 60px rgba(0,0,0,0.5);
         animation: popIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
         text-align: center;
         border: 3px solid #06d6a0;
     `;
     
     if (!document.getElementById('popup-style')) {
         const style = document.createElement('style');
         style.id = 'popup-style';
         style.textContent = `
             @keyframes popIn {
                 to {
                     transform: translate(-50%, -50%) scale(1);
                 }
             }
         `;
         document.head.appendChild(style);
     }
     
     document.body.appendChild(message);
     setTimeout(() => message.remove(), 3000);
 }

 console.log('💻 Coba klik ikon di hero secara berurutan: Code (Teal) → Chip (Cyan) → Terminal (Blue) → Bolt (Green) → Laptop (Orange) untuk kejutan coding! ⚡');