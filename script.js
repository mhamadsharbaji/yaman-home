
  
  (function() {
    // ========== BLACK NAVBAR WITH SCROLL BLUR ==========
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 20) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
    
    // ========== 3D PARALLAX TILT EFFECT ==========
    const logoContainer = document.getElementById('logo3dContainer');
    // const subtitle = document.getElementById('heroSubtitle');
    
    let isMobileDevice = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    let tiltActive = !isMobileDevice && window.innerWidth > 768;
    
    const MAX_ROTATION = 6;
    const MAX_SHIFT = 10;
    const SUBTITLE_MAX_SHIFT = 4;
    
    function handleMouseMove(e) {
      if (!tiltActive) return;
      const mouseX = e.clientX;
      const mouseY = e.clientY;
      const windowWidth = window.innerWidth;
      const windowHeight = window.innerHeight;
      
      const normX = (mouseX / windowWidth) * 2 - 1;
      const normY = (mouseY / windowHeight) * 2 - 1;
      
      const rotateY = normX * MAX_ROTATION;
      const rotateX = normY * MAX_ROTATION;
      const translateX = normX * MAX_SHIFT;
      const translateY = normY * MAX_SHIFT;
      
      logoContainer.style.transform = `translate(-50%, -50%) translate3d(${translateX}px, ${translateY}px, 0) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      
      const subTranslateX = normX * SUBTITLE_MAX_SHIFT;
      const subTranslateY = normY * SUBTITLE_MAX_SHIFT;
    //   subtitle.style.transform = `translateX(calc(-50% + ${subTranslateX}px)) translateY(${subTranslateY}px)`;
    }
    
    function handleMouseLeave() {
      if (!tiltActive) return;
      logoContainer.style.transform = `translate(-50%, -50%) translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg)`;
    //   subtitle.style.transform = `translateX(-50%) translateY(0)`;
    }
    
    function updateTiltStatus() {
      const wasActive = tiltActive;
      tiltActive = !isMobileDevice && window.innerWidth > 768;
      if (wasActive && !tiltActive) {
        logoContainer.style.transform = `translate(-50%, -50%) translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg)`;
        // subtitle.style.transform = `translateX(-50%) translateY(0)`;
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseleave', handleMouseLeave);
      } else if (!wasActive && tiltActive) {
        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseleave', handleMouseLeave);
      }
    }
    
    if (tiltActive) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseleave', handleMouseLeave);
    }
    
    // ========== FLAG DROPDOWN ==========
    const flagSelector = document.getElementById('flagSelector');
    const flagDropdownPanel = document.getElementById('flagDropdownPanel');
    const chevronIcon = document.getElementById('chevronIcon');
    const selectedFlagEmoji = document.getElementById('selectedFlagEmoji');
    const selectedCountryCodeSpan = document.getElementById('selectedCountryCode');
    
    function closeFlagDropdown() {
      if (flagDropdownPanel) {
        flagDropdownPanel.classList.remove('show');
        if (chevronIcon) chevronIcon.style.transform = 'rotate(0deg)';
      }
    }
    
    function openFlagDropdown() {
      if (flagDropdownPanel) {
        flagDropdownPanel.classList.add('show');
        if (chevronIcon) chevronIcon.style.transform = 'rotate(180deg)';
      }
    }
    
    function toggleFlagDropdown(e) {
      e.stopPropagation();
      if (flagDropdownPanel && flagDropdownPanel.classList.contains('show')) {
        closeFlagDropdown();
      } else {
        openFlagDropdown();
      }
    }
    
    if (flagSelector) {
      flagSelector.addEventListener('click', toggleFlagDropdown);
    }
    
    function selectCountry(flagEmoji, countryCode) {
      if (selectedFlagEmoji) selectedFlagEmoji.textContent = flagEmoji;
      if (selectedCountryCodeSpan) selectedCountryCodeSpan.textContent = countryCode.toUpperCase();
      document.querySelectorAll('.flag-option').forEach(opt => {
        const optCode = opt.getAttribute('data-code');
        if (optCode === countryCode) opt.classList.add('active-flag');
        else opt.classList.remove('active-flag');
      });
      closeFlagDropdown();
    }
    
    const flagOptions = document.querySelectorAll('.flag-option');
    flagOptions.forEach(option => {
      option.addEventListener('click', (e) => {
        e.stopPropagation();
        const flag = option.getAttribute('data-flag');
        const code = option.getAttribute('data-code');
        selectCountry(flag, code);
      });
    });
    
    document.addEventListener('click', function(event) {
      if (flagSelector && !flagSelector.contains(event.target)) closeFlagDropdown();
    });
    
    const locale = navigator.language || navigator.userLanguage;
    const detectedCountry = locale.split('-')[1];
    const countryMap = { 'US': '🇺🇸', 'JP': '🇯🇵', 'KR': '🇰🇷', 'FR': '🇫🇷', 'GB': '🇬🇧', 'DE': '🇩🇪', 'IT': '🇮🇹' };
    if (detectedCountry && countryMap[detectedCountry]) selectCountry(countryMap[detectedCountry], detectedCountry);
    else selectCountry('🇺🇸', 'US');
    
    // ========== MOBILE MENU ==========
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileNavOverlay = document.getElementById('mobileNavOverlay');
    const closeMobileBtn = document.getElementById('closeMobileBtn');
    
    function openMobileMenu() {
      if (mobileNavOverlay) {
        mobileNavOverlay.classList.add('open');
        document.body.style.overflow = 'hidden';
        closeFlagDropdown();
      }
    }
    
    function closeMobileMenu() {
      if (mobileNavOverlay) {
        mobileNavOverlay.classList.remove('open');
        document.body.style.overflow = '';
      }
    }
    
    if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', openMobileMenu);
    if (closeMobileBtn) closeMobileBtn.addEventListener('click', closeMobileMenu);
    
    document.querySelectorAll('.mobile-nav-item, .mobile-features-grid span').forEach(el => {
      el.addEventListener('click', () => closeMobileMenu());
    });
    
    const mobileFlagHint = document.getElementById('mobileFlagSelector');
    if (mobileFlagHint) {
      mobileFlagHint.addEventListener('click', () => {
        closeMobileMenu();
        alert('🌎 Tap the flag icon in the top bar to change region');
      });
    }
    
    window.addEventListener('resize', () => {
      closeFlagDropdown();
      updateTiltStatus();
      if (window.innerWidth > 900 && mobileNavOverlay && mobileNavOverlay.classList.contains('open')) closeMobileMenu();
      if (isMobileDevice || window.innerWidth <= 768) {
        logoContainer.style.transform = `translate(-50%, -50%)`;
      }
    });
    
    if (isMobileDevice || window.innerWidth <= 768) {
      logoContainer.style.transform = `translate(-50%, -50%)`;
    }
  })();
const blogCards = document.querySelectorAll('.blog-card');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('show');
      }, index * 200); // smoother stagger
    }
  });
}, { threshold: 0.25 });

blogCards.forEach(card => observer.observe(card));

  const cards = document.querySelectorAll('.product-3d-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `translateY(-8px) rotateX(${y * 6}deg) rotateY(${x * 6}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0) rotateX(0deg) rotateY(0deg)';
    });
  });

  // Buy buttons
  document.querySelectorAll('.product-3d-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const prod = btn.getAttribute('data-prod') || 'item';
      alert(`✨ ${prod} added to cart — YA-MAN luxury experience.`);
    });
  });

  

const carousel3D = document.querySelector('.carousel-3d');
const items3D = document.querySelectorAll('.carousel-3d-item');
const leftArrow3D = document.querySelector('.left-arrow');
const rightArrow3D = document.querySelector('.right-arrow');

const itemCount = items3D.length;
const rotateYDeg = 360 / itemCount;
let currentIndex = 0;

function update3DCarousel() {
  items3D.forEach((item, i) => {
    const angle = rotateYDeg * (i - currentIndex);
    const rad = angle * (Math.PI / 180);
    const radius = 400; // distance from center
    const x = Math.sin(rad) * radius;
    const z = Math.cos(rad) * radius;
    
    item.style.transform = `translateX(${x}px) translateZ(${z}px) rotateY(${angle}deg)`;
    // Center product bigger & visible
    if(i === currentIndex){
      item.style.opacity = 1;
      item.style.transform += ' scale(1.2)';
      item.style.zIndex = 10;
    } else {
      item.style.opacity = 0.2;
      item.style.zIndex = 1;
    }
  });
}

// Arrows
leftArrow3D.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + itemCount) % itemCount;
  update3DCarousel();
});

rightArrow3D.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % itemCount;
  update3DCarousel();
});

// Click to center
items3D.forEach((item, index) => {
  item.addEventListener('click', () => {
    currentIndex = index;
    update3DCarousel();
  });
});

// Init
update3DCarousel();

// Product info
const products = [
  { name: 'Product 1', price: '$49.99', description: 'High-quality luxury item.' },
  { name: 'Product 2', price: '$29.99', description: 'Perfect for daily use.' },
  { name: 'Product 3', price: '$59.99', description: 'Elegant and stylish design.' },
  { name: 'Product 4', price: '$79.99', description: 'Premium material finish.' },
  { name: 'Product 5', price: '$99.99', description: 'Limited edition product.' },
  { name: 'Product 6', price: '$39.99', description: 'Best seller of the season.' }
];

document.querySelectorAll('.carousel-3d-item').forEach((item, index) => {
  const detailsDiv = document.createElement('div');
  detailsDiv.classList.add('product-details');
  detailsDiv.innerHTML = `
    <h3>${products[index].name}</h3>
    <span class="product-price">${products[index].price}</span>
    <p>${products[index].description}</p>
    <button>
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#333" viewBox="0 0 24 24">
        <path d="M7 4h-2l-3 7v2h2l3-7zm0 0l1 2h10.293l2.707-2.707-1.414-1.414-1.879 1.879-1.414-1.414-2.707 2.707h-6.586zm0 10c-1.105 0-2 .895-2 2s.895 2 2 2 2-.895 2-2-.895-2-2-2zm10 0c-1.105 0-2 .895-2 2s.895 2 2 2 2-.895 2-2-.895-2-2-2z"/>
      </svg>
    </button>
  `;
  item.appendChild(detailsDiv);
});

const carouselItems = document.querySelectorAll('.carousel-3d-item');

function setFocusedProduct(centerIndex) {
  carouselItems.forEach((item, index) => {
    if (index === centerIndex) {
      item.classList.add('focused');
    } else {
      item.classList.remove('focused');
    }
  });
}

// Example: when rotating carousel manually, call this function
// Suppose your rotation logic calculates `centerIndex` correctly
// setFocusedProduct(centerIndex);

// Initial focus on the first product
setFocusedProduct(0);



document.addEventListener("DOMContentLoaded", function () {
  const footer = document.querySelector('.premium-footer');

  if (!footer) return; // safety check

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        footer.classList.add('active');
      }
    });
  }, { threshold: 0.1 });

  observer.observe(footer);
});

