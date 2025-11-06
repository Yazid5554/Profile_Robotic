  // Mobile menu toggle - IDENTIK DENGAN ARDUINO.html
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');

  hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
  });

  // Mobile dropdown toggle - IDENTIK DENGAN ARDUINO.html
  document.querySelectorAll('.nav-link-with-dropdown').forEach(link => {
      link.addEventListener('click', (e) => {
          if (window.innerWidth <= 1350) {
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

  // Close mobile menu when clicking on dropdown link - IDENTIK DENGAN ARDUINO.html
  document.querySelectorAll('.dropdown a, .mobile-dropdown a').forEach(link => {
      link.addEventListener('click', () => {
          hamburger.classList.remove('active');
          navMenu.classList.remove('active');
          document.querySelectorAll('.nav-item').forEach(item => {
              item.classList.remove('mobile-expanded');
          });
      });
  });

  // Close mobile menu when clicking on regular nav links - IDENTIK DENGAN ARDUINO.html
  document.querySelectorAll('.nav-link').forEach(link => {
      if (!link.classList.contains('nav-link-with-dropdown')) {
          link.addEventListener('click', () => {
              hamburger.classList.remove('active');
              navMenu.classList.remove('active');
          });
      }
  });

  // Scroll progress indicator - IDENTIK DENGAN ARDUINO.html (PELANGI)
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
      const scrollTop = window.pageYOffset;
      const docHeight = document.body.offsetHeight - window.innerHeight;
      const scrollPercent = (scrollTop / docHeight) * 100;
      progressBar.style.width = scrollPercent + '%';
  });

  // Gallery filter functionality
  const filterButtons = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterButtons.forEach(button => {
      button.addEventListener('click', () => {
          filterButtons.forEach(btn => btn.classList.remove('active'));
          button.classList.add('active');

          const filter = button.getAttribute('data-filter');

          galleryItems.forEach((item, index) => {
              const category = item.getAttribute('data-category');
              
              if (filter === 'all' || category === filter) {
                  item.classList.remove('hidden');
                  item.style.animation = 'none';
                  setTimeout(() => {
                      item.style.animation = `zoomIn 0.6s ease-out ${index * 0.1}s forwards`;
                  }, 10);
              } else {
                  item.classList.add('hidden');
              }
          });
      });
  });

  // Lightbox functionality
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightbox-image');
  const lightboxInfo = document.getElementById('lightbox-info');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  let currentImageIndex = 0;
  let currentImages = [];

  function updateCurrentImages() {
      currentImages = Array.from(galleryItems).filter(item => {
          return !item.classList.contains('hidden');
      });
  }

  galleryItems.forEach((item, index) => {
      item.addEventListener('click', () => {
          updateCurrentImages();
          currentImageIndex = currentImages.indexOf(item);
          openLightbox(item);
      });
  });

  function openLightbox(item) {
      const img = item.querySelector('.gallery-image');
      const title = item.querySelector('.gallery-title').textContent;
      const category = item.querySelector('.gallery-category').textContent;

      lightboxImage.src = img.src;
      lightboxImage.alt = img.alt;
      lightboxInfo.innerHTML = `<strong>${title}</strong> - ${category}`;
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
      lightbox.classList.remove('active');
      document.body.style.overflow = 'auto';
  }

  lightboxClose.addEventListener('click', closeLightbox);

  lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
          closeLightbox();
      }
  });

  lightboxPrev.addEventListener('click', (e) => {
      e.stopPropagation();
      currentImageIndex = (currentImageIndex - 1 + currentImages.length) % currentImages.length;
      openLightbox(currentImages[currentImageIndex]);
  });

  lightboxNext.addEventListener('click', (e) => {
      e.stopPropagation();
      currentImageIndex = (currentImageIndex + 1) % currentImages.length;
      openLightbox(currentImages[currentImageIndex]);
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('active')) return;

      if (e.key === 'Escape') {
          closeLightbox();
      } else if (e.key === 'ArrowLeft') {
          currentImageIndex = (currentImageIndex - 1 + currentImages.length) % currentImages.length;
          openLightbox(currentImages[currentImageIndex]);
      } else if (e.key === 'ArrowRight') {
          currentImageIndex = (currentImageIndex + 1) % currentImages.length;
          openLightbox(currentImages[currentImageIndex]);
      }
  });

  // Touch swipe for mobile lightbox
  let touchStartX = 0;
  let touchEndX = 0;

  lightbox.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
  });

  lightbox.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
  });

  function handleSwipe() {
      if (touchEndX < touchStartX - 50) {
          currentImageIndex = (currentImageIndex + 1) % currentImages.length;
          openLightbox(currentImages[currentImageIndex]);
      }
      if (touchEndX > touchStartX + 50) {
          currentImageIndex = (currentImageIndex - 1 + currentImages.length) % currentImages.length;
          openLightbox(currentImages[currentImageIndex]);
      }
  }