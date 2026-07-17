// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 30);
  });
}

// ===== HAMBURGER =====
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
}

// ===== NAVBAR SEARCH =====
const navSearchToggle = document.getElementById('navSearchToggle');
const navSearchBar    = document.getElementById('navSearchBar');
const navSearchInput  = document.getElementById('navSearchInput');
const navSearchClose  = document.getElementById('navSearchClose');
const navSearchSubmit = document.getElementById('navSearchSubmit');

function openNavSearch() {
  if (!navSearchBar) return;
  navSearchBar.classList.add('open');
  setTimeout(() => navSearchInput && navSearchInput.focus(), 50);
}

function closeNavSearch() {
  if (!navSearchBar) return;
  navSearchBar.classList.remove('open');
  if (navSearchInput) navSearchInput.value = '';
}

function doNavSearch() {
  if (!navSearchInput) return;
  const q = navSearchInput.value.trim();

  // If productSearch toolbar exists on this page (index.html), filter inline
  const toolbarSearch = document.getElementById('productSearch');
  if (toolbarSearch) {
    toolbarSearch.value = q;
    currentSearch = q;
    productsShowingAll = false;
    renderProducts();
    closeNavSearch();
    const grid = document.getElementById('products-grid-section');
    if (grid) grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } else {
    // On other pages, redirect to index.html
    if (q) {
      window.location.href = 'index.html?search=' + encodeURIComponent(q);
    } else {
      window.location.href = 'index.html';
    }
  }
}

if (navSearchToggle) navSearchToggle.addEventListener('click', (e) => {
  e.stopPropagation();
  if (navSearchBar && navSearchBar.classList.contains('open')) {
    doNavSearch();
  } else {
    openNavSearch();
  }
});

if (navSearchClose) navSearchClose.addEventListener('click', (e) => {
  e.stopPropagation();
  closeNavSearch();
});

if (navSearchSubmit) navSearchSubmit.addEventListener('click', (e) => {
  e.stopPropagation();
  doNavSearch();
});

if (navSearchInput) {
  navSearchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') doNavSearch();
    if (e.key === 'Escape') closeNavSearch();
  });
  navSearchInput.addEventListener('click', (e) => e.stopPropagation());
}

// Close search when clicking outside
document.addEventListener('click', (e) => {
  if (navSearchBar && navSearchBar.classList.contains('open')) {
    const wrapper = document.getElementById('navSearchWrapper');
    if (wrapper && !wrapper.contains(e.target)) closeNavSearch();
  }
});


// ===== HERO SLIDER =====
const slides    = document.querySelectorAll('.slide');
let current     = 0;
let sliderTimer = null;
const total     = slides.length;

if (total) {
  function goTo(n) {
    slides[current].classList.remove('active');
    current = (n + total) % total;
    slides[current].classList.add('active');
  }

  function startAuto() { sliderTimer = setInterval(() => goTo(current + 1), 4000); }
  function resetAuto()  { clearInterval(sliderTimer); startAuto(); }

  // Swipe support
  let touchStartX = 0;
  const sliderEl = document.getElementById('heroSlider');
  if (sliderEl) {
    sliderEl.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
    sliderEl.addEventListener('touchend', e => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) { goTo(diff > 0 ? current + 1 : current - 1); resetAuto(); }
    });
  }

  startAuto();
}

// ===== SCROLL REVEAL =====
const animEls = document.querySelectorAll('[data-animate]');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = parseInt(entry.target.dataset.delay || 0);
      setTimeout(() => entry.target.classList.add('visible'), delay);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
animEls.forEach(el => observer.observe(el));

// ===== COUNTER ANIMATION =====
const counters = document.querySelectorAll('.counter');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el     = entry.target;
    const target = parseInt(el.dataset.target);
    const step   = Math.ceil(target / 60);
    let val      = 0;
    const tick   = setInterval(() => {
      val = Math.min(val + step, target);
      el.textContent = val >= 1000 ? (val / 1000).toFixed(0) + 'K+' : val + '+';
      if (val >= target) clearInterval(tick);
    }, 25);
    counterObserver.unobserve(el);
  });
}, { threshold: 0.5 });
counters.forEach(c => counterObserver.observe(c));

// ===== PRODUCT CAROUSEL =====
const track   = document.getElementById('carouselTrack');
const carNext = document.getElementById('carNext');
const carPrev = document.getElementById('carPrev');

if (track) {
  const cardW = () => (track.querySelector('.carousel-card')?.offsetWidth || 340) + 20;
  if (carNext) carNext.addEventListener('click', () => track.scrollBy({ left:  cardW(), behavior: 'smooth' }));
  if (carPrev) carPrev.addEventListener('click', () => track.scrollBy({ left: -cardW(), behavior: 'smooth' }));

  let isDown = false, startX, scrollLeft;
  track.addEventListener('mousedown',  e => { isDown = true; startX = e.pageX - track.offsetLeft; scrollLeft = track.scrollLeft; });
  track.addEventListener('mouseleave', () => isDown = false);
  track.addEventListener('mouseup',    () => isDown = false);
  track.addEventListener('mousemove',  e => {
    if (!isDown) return;
    e.preventDefault();
    track.scrollLeft = scrollLeft - (e.pageX - track.offsetLeft - startX);
  });
}

// ===== FAQ ACCORDION =====
document.querySelectorAll('.accordion-header').forEach(header => {
  header.addEventListener('click', () => {
    const body   = header.nextElementSibling;
    const isOpen = body.style.maxHeight;
    document.querySelectorAll('.accordion-body').forEach(b => b.style.maxHeight = null);
    if (!isOpen) body.style.maxHeight = body.scrollHeight + 'px';
  });
});

// ===== ACCORDION GALLERY =====
const accordionGallery = document.getElementById('accordionGallery');
const accordionPanels = document.querySelectorAll('.accordion-panel');
let accordionTimer = null;
let currentPanel = 0;

if (accordionPanels.length > 0) {
  function activatePanel(index) {
    accordionPanels.forEach(p => p.classList.remove('active'));
    accordionPanels[index].classList.add('active');
    currentPanel = index;
  }

  function startAccordionAuto() {
    accordionTimer = setInterval(() => {
      let next = (currentPanel + 1) % accordionPanels.length;
      activatePanel(next);
    }, 2000); // 2 second interval as requested
  }
  
  function stopAccordionAuto() {
    clearInterval(accordionTimer);
  }

  // Hover to expand instantly and stop auto-play
  accordionPanels.forEach((panel, i) => {
    panel.addEventListener('mouseenter', () => {
      stopAccordionAuto();
      activatePanel(i);
    });
  });

  // Resume auto-play when mouse leaves the entire gallery area
  if (accordionGallery) {
    accordionGallery.addEventListener('mouseleave', () => {
      startAccordionAuto();
    });
  }

  // Start auto play initially
  startAccordionAuto();
}

// ===== DYNAMIC SURFACES SECTION =====
const surfacesBg = document.getElementById('surfacesBg');
const surfaceThumbs = document.querySelectorAll('.surface-thumb');
const surfacesTitle = document.querySelector('.surfaces-title');
const surfacesDesc = document.querySelector('.surfaces-desc');

if (surfacesBg && surfaceThumbs.length > 0) {
  surfaceThumbs.forEach(thumb => {
    thumb.addEventListener('mouseenter', () => {
      // Get the high-res background URL
      const bgUrl = thumb.getAttribute('data-bg');
      
      // Update background image
      if (bgUrl) {
        surfacesBg.style.backgroundImage = `url('${bgUrl}')`;
      }
      
      // Update text with a fade effect
      const newTitle = thumb.getAttribute('data-title');
      const newDesc = thumb.getAttribute('data-desc');
      
      if (newTitle && surfacesTitle) {
        surfacesTitle.style.opacity = '0';
        setTimeout(() => {
          surfacesTitle.innerHTML = newTitle;
          surfacesTitle.style.opacity = '1';
        }, 200);
      }
      
      if (newDesc && surfacesDesc) {
        surfacesDesc.style.opacity = '0';
        setTimeout(() => {
          surfacesDesc.innerHTML = newDesc;
          surfacesDesc.style.opacity = '1';
        }, 200);
      }
      
      // Update active state on thumbnails
      surfaceThumbs.forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
    });
  });
}

// ===== PRODUCTS FILTER & SORTING & LOAD MORE =====
const categorySort = document.getElementById('categorySort');
const nameSort = document.getElementById('nameSort');
const productSearch = document.getElementById('productSearch');
const productsGrid = document.getElementById('productsGrid');
const viewMoreBtn = document.getElementById('viewMoreBtn');

let currentCategory = 'all';
let currentSearch = '';
let currentSort = 'default';
let productsShowingAll = false;
const INITIAL_LIMIT = 8;

function renderProducts() {
  if (!productsGrid || typeof productsDB === 'undefined') return;
  
  let sortedProducts = [...productsDB];
  
  if (currentSort === 'az') {
    sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
  } else if (currentSort === 'za') {
    sortedProducts.sort((a, b) => b.name.localeCompare(a.name));
  }

  // Filter products
  const matchingProducts = sortedProducts.filter(p => {
    const matchesCategory = currentCategory === 'all' || currentCategory === p.category;
    const matchesSearch = p.name.toLowerCase().includes(currentSearch.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Limit products
  const limit = productsShowingAll ? matchingProducts.length : INITIAL_LIMIT;
  const visibleProducts = matchingProducts.slice(0, limit);

  // Generate HTML
  productsGrid.innerHTML = visibleProducts.map(p => {
    // Escape the images array for data attribute
    const imagesJson = JSON.stringify(p.images).replace(/'/g, "&#39;");
    return `
    <div class="product-card" data-category="${p.category}">
      <a href="product-details.html?id=${p.id}" class="product-img-link" style="display:block">
        <div class="product-img" style="background-image: url('${p.images[0]}?auto=compress&cs=tinysrgb&w=600'); transition: background-image 0.4s ease-in-out;" data-images='${imagesJson}' data-current-index="0"></div>
      </a>
      <div class="product-info">
        <span class="product-tag">${p.category}</span>
        <a href="product-details.html?id=${p.id}" class="product-title-link">
          <h3>${p.name}</h3>
        </a>
        <div class="product-price-row">
          <span class="product-price">$${p.price}</span>
          <button class="add-to-cart-btn" onclick="addToCart(${p.id})">Add to Cart</button>
        </div>
      </div>
    </div>
  `}).join('');

  // Setup hover image cycle
  const productImgs = productsGrid.querySelectorAll('.product-img');
  productImgs.forEach(img => {
    let hoverInterval;
    img.addEventListener('mouseenter', () => {
      let images = JSON.parse(img.getAttribute('data-images') || '[]');
      if (images.length <= 1) return;
      let currentIndex = parseInt(img.getAttribute('data-current-index') || '0');
      
      hoverInterval = setInterval(() => {
        currentIndex = (currentIndex + 1) % images.length;
        img.style.backgroundImage = \`url('\${images[currentIndex]}?auto=compress&cs=tinysrgb&w=600')\`;
        img.setAttribute('data-current-index', currentIndex);
      }, 800); // cycle every 800ms
    });
    
    img.addEventListener('mouseleave', () => {
      clearInterval(hoverInterval);
      let images = JSON.parse(img.getAttribute('data-images') || '[]');
      if (images.length > 0) {
        img.style.backgroundImage = \`url('\${images[0]}?auto=compress&cs=tinysrgb&w=600')\`;
        img.setAttribute('data-current-index', 0);
      }
    });
  });

  // Show 'no results' message when nothing matches
  if (visibleProducts.length === 0) {
    productsGrid.innerHTML = `
      <div style="grid-column:1/-1;text-align:center;padding:4rem 1rem;color:#888;">
        <svg viewBox="0 0 24 24" width="48" height="48" stroke="#d4af37" stroke-width="1.5" fill="none" style="margin-bottom:1rem;display:block;margin-left:auto;margin-right:auto;"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
        <p style="font-size:1.1rem;font-weight:600;color:#444;margin-bottom:0.5rem;">No products found</p>
        <p style="font-size:0.9rem;">Try a different keyword or browse all categories.</p>
      </div>`;
  }

  if (viewMoreBtn) {
    if (matchingProducts.length > visibleProducts.length) {
      viewMoreBtn.style.display = 'inline-block';
    } else {
      viewMoreBtn.style.display = 'none';
    }
  }
}

// Initial setup
if (productsGrid) {
  renderProducts();

  if (categorySort) {
    categorySort.addEventListener('change', (e) => {
      currentCategory = e.target.value;
      productsShowingAll = false;
      renderProducts();
    });
  }
  
  if (nameSort) {
    nameSort.addEventListener('change', (e) => {
      currentSort = e.target.value;
      renderProducts();
    });
  }
  
  if (productSearch) {
    productSearch.addEventListener('input', (e) => {
      currentSearch = e.target.value;
      productsShowingAll = false;
      renderProducts();
    });
  }
  
  if (viewMoreBtn) {
    viewMoreBtn.addEventListener('click', () => {
      productsShowingAll = true;
      renderProducts();
    });
  }
}

// ===== SEARCH FROM URL PARAM (runs after all setup) =====
(function() {
  const params = new URLSearchParams(window.location.search);
  const q = params.get('search');
  if (!q) return;
  const toolbarSearch = document.getElementById('productSearch');
  if (!toolbarSearch) return;
  toolbarSearch.value = q;
  currentSearch = q;
  renderProducts();
  // Scroll to the products section after a short delay
  const grid = document.getElementById('products-grid-section');
  if (grid) setTimeout(() => grid.scrollIntoView({ behavior: 'smooth', block: 'start' }), 300);
})();

// ===== LOGIN STATE UI =====
document.addEventListener('DOMContentLoaded', () => {
  // Clear legacy localStorage if it exists
  if (localStorage.getItem('rb_user')) {
    localStorage.removeItem('rb_user');
  }
  const userJson = sessionStorage.getItem('rb_user');
  if (userJson) {
    try {
      const user = JSON.parse(userJson);
      const loginBtns = document.querySelectorAll('#loginBtn');
      loginBtns.forEach(btn => {
        btn.innerHTML = '&#10003; ' + (user.name || 'USER').toUpperCase() + ' (LOGOUT)';
        btn.style.color = '#22a55a';
        btn.style.borderColor = '#22a55a';
        btn.onclick = (e) => {
          e.preventDefault();
          sessionStorage.removeItem('rb_user');
          window.location.reload();
        };
      });
    } catch (e) {}
  }
});
