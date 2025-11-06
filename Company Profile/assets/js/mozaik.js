window.addEventListener('load', () => {
    // Pastikan body dapat discroll setelah semua animasi awal selesai
    document.body.style.overflowY = 'auto';
    document.body.style.overflowX = 'hidden';
    
    // Kadang fokus awal bukan di body
    setTimeout(() => {
      document.body.focus();
      window.scrollTo(0, 0);
    }, 500);
  });
  
          // Mark current page in navbar
          const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  
          // Check if we're on mozaik page
          if (currentPage === 'mozaik.html') {
              // Add active to Robotica parent menu
              const navLinks = document.querySelectorAll('.nav-link');
              navLinks.forEach(link => {
                  if (link.textContent.includes('Robotica')) {
                      link.classList.add('active');
                      // Add indicator text
                      const indicator = document.createElement('span');
                      indicator.style.fontSize = '0.8rem';
                      indicator.style.opacity = '0.8';
                      link.appendChild(indicator);
                  }
              });
              
              // Also highlight Mozaik in dropdown
              document.querySelectorAll('.dropdown a').forEach(dropLink => {
                  if (dropLink.textContent === 'Mozaik') {
                      dropLink.style.background = '#e8f4f8';
                      dropLink.style.fontWeight = 'bold';
                      dropLink.style.color = '#2d5aa0';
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
  
          // Close mobile menu when clicking on a dropdown link
          document.querySelectorAll('.dropdown a, .mobile-dropdown a').forEach(link => {
              link.addEventListener('click', () => {
                  hamburger.classList.remove('active');
                  navMenu.classList.remove('active');
              });
          });
  
          // Close mobile menu when clicking on regular nav links
          document.querySelectorAll('.nav-link').forEach(link => {
              if (!link.parentElement.querySelector('.dropdown')) {
                  link.addEventListener('click', () => {
                      hamburger.classList.remove('active');
                      navMenu.classList.remove('active');
                  });
              }
          });
  
         // Progress bar pelangi (disabled on mobile for smooth scrolling)
  const isMobile = window.innerWidth <= 768 || 'ontouchstart' in window;
  
  if (!isMobile) {
      const progressBar = document.createElement('div');
      progressBar.style.cssText = `
          position: fixed;
          top: 0;
          left: 0;
          width: 0%;
          height: 3px;
          background: linear-gradient(90deg, #00979d, #00b4d8, #0077b6, #06d6a0, #f77f00, #9d4edd);
          z-index: 9999;
          transition: width 0.1s ease;
          box-shadow: 0 0 10px rgba(0,180,216,0.5);
          pointer-events: none;
      `;
      document.body.appendChild(progressBar);
  
      // Progress bar update for desktop only
      window.addEventListener('scroll', () => {
          const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
          const docHeight = document.documentElement.scrollHeight;
          const windowHeight = window.innerHeight;
          const scrollPercent = (scrollTop / (docHeight - windowHeight)) * 100;
          progressBar.style.width = `${Math.min(Math.max(scrollPercent, 0), 100)}%`;
      }, { passive: true });
  }
  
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
                      
                      // Animate lego visuals
                      const legoVisuals = entry.target.querySelectorAll('.lego-visual');
                      legoVisuals.forEach((visual, i) => {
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
  
          document.querySelectorAll('.lego-gallery').forEach(gallery => {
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
  
          // Parallax effect for floating LEGO bricks (desktop only)
          if (!isMobile) {
              let parallaxElements = document.querySelectorAll('.floating-lego');
              let ticking = false;
  
              window.addEventListener('scroll', () => {
                  if (!ticking) {
                      requestAnimationFrame(() => {
                          const scrolled = window.pageYOffset;
                          parallaxElements.forEach((element, index) => {
                              const speed = 0.3 + (index * 0.1);
                              const yPos = -(scrolled * speed);
                              element.style.transform = `translateY(${yPos}px)`;
                          });
                          ticking = false;
                      });
                      ticking = true;
                  }
              }, { passive: true });
          }
  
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
  
          // Easter egg - Click showcase bricks in sequence (color order)
          let clickSequence = [];
          const targetSequence = ['red', 'blue', 'green', 'yellow', 'orange'];
  
          document.querySelectorAll('.showcase-brick').forEach(brick => {
              brick.addEventListener('click', () => {
                  const colorClass = brick.className.split(' ').find(cls => cls.startsWith('lego-'));
                  const color = colorClass.replace('lego-', '');
                  clickSequence.push(color);
                  
                  if (clickSequence.length > targetSequence.length) {
                      clickSequence.shift();
                  }
                  
                  if (JSON.stringify(clickSequence) === JSON.stringify(targetSequence)) {
                      triggerBrickRain();
                      clickSequence = [];
                  }
              });
          });
  
          function triggerBrickRain() {
              // Create falling LEGO bricks effect
              const colors = ['#e53e3e', '#4299e1', '#48bb78', '#ecc94b', '#ed8936', '#9f7aea'];
              
              for (let i = 0; i < 40; i++) {
                  setTimeout(() => {
                      const brick = document.createElement('div');
                      brick.innerHTML = '<i class="fas fa-cube"></i>';
                      brick.style.cssText = ` ndom() * 30}px;
                          color: ${colors[Math.floor(Math.random() * colors.length)]};
                          left: ${Math.random() * window.innerWidth}px;
                          top: -50px;
                          z-index: 9999;
                          pointer-events: none;
                          animation: brickFall ${2 + Math.random() * 2}s linear forwards;
                      `;
                      
                      if (!document.getElementById('brick-style')) {
                          const style = document.createElement('style');
                          style.id = 'brick-style';
                          style.textContent = `
                              @keyframes brickFall {
                                  to {
                                      transform: translateY(${window.innerHeight + 100}px) rotate(${Math.random() * 720}deg);
                                      opacity: 0;
                                  }
                              }
                          `;
                          document.head.appendChild(style);
                      }
                      
                      document.body.appendChild(brick);
                      setTimeout(() => brick.remove(), 4500);
                  }, i * 50);
              }
              
              // Show success message
              const message = document.createElement('div');
              message.innerHTML = '<i class="fas fa-cubes"></i> Luar Biasa! Kamu Menemukan Rahasia LEGO! <i class="fas fa-star"></i>';
              message.style.cssText = `
                  position: fixed;
                  top: 50%;
                  left: 50%;
                  transform: translate(-50%, -50%) scale(0);
                  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                  color: white;
                  padding: 2rem 3rem;
                  border-radius: 20px;
                  font-size: 1.5rem;
                  font-weight: bold;
                  z-index: 10000;
                  box-shadow: 0 20px 60px rgba(0,0,0,0.5);
                  animation: popIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
                  text-align: center;
                  border: 3px solid #48bb78;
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
              setTimeout(() => message.remove(), 3500);
          }
  
          console.log('🧱 Coba klik brick LEGO di hero secara berurutan: Merah → Biru → Hijau → Kuning → Orange untuk kejutan spesial! ✨');