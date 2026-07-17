import { useEffect, useContext } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { getProducts, getProductSalesMap } from '../utils/dataStore';
import { toINR } from '../utils/currency';
import { useProtectedAddToCart } from './useProtectedAddToCart';

export const useHomeLogic = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { addToCart } = useProtectedAddToCart();

  useEffect(() => {
    if (location.pathname !== '/') return;

    // We create a global function for inline onclick handlers inside innerHTML string
    window.handleAddToCart = (id) => {
      addToCart(id, 1);
    };

    window.handleProductClick = (e, id) => {
      e.preventDefault();
      navigate(`/product-details?id=${id}`);
    };

    // ===== HERO SLIDER =====
    const slides = document.querySelectorAll('.slide');
    const dotsWrap = document.getElementById('sliderDots');
    const btnNext = document.getElementById('sliderNext');
    const btnPrev = document.getElementById('sliderPrev');
    const counterEl = document.getElementById('slideCounter');
    
    let current = 0;
    let sliderTimer = null;
    const total = slides.length;

    const startAuto = () => { sliderTimer = setInterval(() => goTo(current + 1), 4000); };
    const resetAuto = () => { clearInterval(sliderTimer); startAuto(); };

    const goTo = (n) => {
      if (!slides.length) return;
      slides[current].classList.remove('active');
      current = (n + total) % total;
      slides[current].classList.add('active');
      document.querySelectorAll('.dot').forEach((d, i) =>
        d.classList.toggle('active', i === current)
      );
      updateCounter(current);
    };

    const updateCounter = (n) => {
      if (!counterEl) return;
      const pad = v => String(v + 1).padStart(2, '0');
      counterEl.textContent = pad(n) + ' / ' + pad(total - 1);
    };

    if (total && dotsWrap) {
      dotsWrap.innerHTML = '';
      slides.forEach((_, i) => {
        const d = document.createElement('div');
        d.className = 'dot' + (i === 0 ? ' active' : '');
        d.addEventListener('click', () => { goTo(i); resetAuto(); });
        dotsWrap.appendChild(d);
      });

      if (btnNext) {
        // Remove old listener to avoid duplicates on re-render
        const nextClone = btnNext.cloneNode(true);
        btnNext.parentNode.replaceChild(nextClone, btnNext);
        nextClone.addEventListener('click', () => { goTo(current + 1); resetAuto(); });
      }
      
      if (btnPrev) {
        const prevClone = btnPrev.cloneNode(true);
        btnPrev.parentNode.replaceChild(prevClone, btnPrev);
        prevClone.addEventListener('click', () => { goTo(current - 1); resetAuto(); });
      }

      updateCounter(0);
      startAuto();
    }

    // ===== ACCORDION GALLERY =====
    const accordionGallery = document.getElementById('accordionGallery');
    const accordionPanels = document.querySelectorAll('.accordion-panel');
    let accordionTimer = null;
    let currentPanel = 0;

    const activatePanel = (index) => {
      accordionPanels.forEach(p => p.classList.remove('active'));
      if(accordionPanels[index]) accordionPanels[index].classList.add('active');
      currentPanel = index;
    };

    const startAccordionAuto = () => {
      if(!accordionPanels.length) return;
      accordionTimer = setInterval(() => {
        let next = (currentPanel + 1) % accordionPanels.length;
        activatePanel(next);
      }, 2000);
    };
    
    const stopAccordionAuto = () => clearInterval(accordionTimer);

    if (accordionPanels.length > 0) {
      accordionPanels.forEach((panel, i) => {
        panel.onmouseenter = () => {
          stopAccordionAuto();
          activatePanel(i);
        };
      });

      if (accordionGallery) {
        accordionGallery.onmouseleave = startAccordionAuto;
      }
      startAccordionAuto();
    }

    // ===== DYNAMIC SURFACES SECTION =====
    const surfacesBg = document.getElementById('surfacesBg');
    const surfaceThumbs = document.querySelectorAll('.surface-thumb');
    const surfacesTitle = document.querySelector('.surfaces-title');
    const surfacesDesc = document.querySelector('.surfaces-desc');

    if (surfacesBg && surfaceThumbs.length > 0) {
      surfaceThumbs.forEach(thumb => {
        thumb.onmouseenter = () => {
          const bgUrl = thumb.getAttribute('data-bg');
          if (bgUrl) surfacesBg.style.backgroundImage = `url('${bgUrl}')`;
          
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
          
          surfaceThumbs.forEach(t => t.classList.remove('active'));
          thumb.classList.add('active');
        };
      });
    }

    // ===== PRODUCT CAROUSEL =====
    const track = document.getElementById('carouselTrack');
    const carNext = document.getElementById('carNext');
    const carPrev = document.getElementById('carPrev');

    if (track) {
      const cardW = () => (track.querySelector('.carousel-card')?.offsetWidth || 340) + 20;
      if (carNext) carNext.onclick = () => track.scrollBy({ left:  cardW(), behavior: 'smooth' });
      if (carPrev) carPrev.onclick = () => track.scrollBy({ left: -cardW(), behavior: 'smooth' });

      let isDown = false, startX, scrollLeft;
      track.onmousedown = (e) => { isDown = true; startX = e.pageX - track.offsetLeft; scrollLeft = track.scrollLeft; };
      track.onmouseleave = () => isDown = false;
      track.onmouseup = () => isDown = false;
      track.onmousemove = (e) => {
        if (!isDown) return;
        e.preventDefault();
        track.scrollLeft = scrollLeft - (e.pageX - track.offsetLeft - startX);
      };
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
    const INITIAL_LIMIT = 8;

    const createProductHTML = (p, badgeHTML = '') => {
      const imagesList = p.images || [p.image];
      const imagesJson = JSON.stringify(imagesList).replace(/"/g, '&quot;');
      return `
        <div class="product-card" data-category="${p.category}" onmouseenter="window.startHoverFlip(this, '${imagesJson}')" onmouseleave="window.stopHoverFlip(this, '${imagesJson}')">
          <a href="#" onclick="window.handleProductClick(event, ${p.id})" class="product-img-link" style="display:block; position:relative;">
            ${badgeHTML}
            <div class="product-img" style="background-image: url('${imagesList[0].startsWith('data:image') ? imagesList[0] : imagesList[0] + '?auto=compress&cs=tinysrgb&w=600'}'); transition: background-image 0.4s ease-in-out;"></div>
          </a>
          <div class="product-info">
            <span class="product-tag">${p.category}</span>
            <a href="#" onclick="window.handleProductClick(event, ${p.id})" class="product-title-link">
              <h3>${p.name}</h3>
            </a>
            <div class="product-price-row">
              <span class="product-price">${toINR(p.price)}</span>
            </div>
          </div>
        </div>
      `;
    };



    const renderProducts = () => {
      if (!productsGrid) return;
      
      let sortedProducts = [...getProducts()];
      
      const salesMap = getProductSalesMap();
      const topSellingIds = new Set([...sortedProducts].sort((a, b) => (salesMap[b.id] || 0) - (salesMap[a.id] || 0)).slice(0, 4).map(p => p.id));
      const newestIds = new Set([...sortedProducts].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)).slice(0, 4).map(p => p.id));
      
      if (currentSort === 'az') {
        sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
      } else if (currentSort === 'za') {
        sortedProducts.sort((a, b) => b.name.localeCompare(a.name));
      } else {
        // Priority 1: Newest items (within last 7 days) come first
        const SEVEN_DAYS = 7 * 24 * 60 * 60 * 1000;
        const now = Date.now();
        
        sortedProducts.sort((a, b) => {
          const aIsNew = (now - (a.createdAt || 0)) < SEVEN_DAYS;
          const bIsNew = (now - (b.createdAt || 0)) < SEVEN_DAYS;
          
          if (aIsNew && !bIsNew) return -1;
          if (!aIsNew && bIsNew) return 1;
          
          // Priority 2: If both are new (or both are old), sort by Sales
          const salesDiff = (salesMap[b.id] || 0) - (salesMap[a.id] || 0);
          if (salesDiff !== 0) return salesDiff;
          
          // Priority 3: Tie-breaker by newest
          return (b.createdAt || 0) - (a.createdAt || 0);
        });
      }

      const matchingProducts = sortedProducts.filter(p => {
        const matchesCategory = currentCategory === 'all' || currentCategory === p.category;
        const matchesSearch = p.name.toLowerCase().includes(currentSearch.toLowerCase());
        return matchesCategory && matchesSearch;
      });

      const limit = INITIAL_LIMIT;
      const visibleProducts = matchingProducts.slice(0, limit);

      productsGrid.innerHTML = visibleProducts.map(p => {
        let badgeHTML = '';
        if (topSellingIds.has(p.id) && (salesMap[p.id] || 0) > 0) {
          badgeHTML = '<div class="badge best-seller-badge">MOST SOLD</div>';
        } else if (newestIds.has(p.id)) {
          badgeHTML = '<div class="badge new-badge">NEW</div>';
        }
        return createProductHTML(p, badgeHTML);
      }).join('');

      if (viewMoreBtn) {
        viewMoreBtn.style.display = matchingProducts.length > visibleProducts.length ? 'inline-block' : 'none';
      }
    };

    window.startHoverFlip = (card, imagesStr) => {
      const images = JSON.parse(imagesStr.replace(/&quot;/g, '"'));
      if (images.length <= 1) return;
      let idx = 0;
      const imgEl = card.querySelector('.product-img');
      const interval = setInterval(() => {
        idx = (idx + 1) % images.length;
        imgEl.style.backgroundImage = `url('${images[idx].startsWith('data:image') ? images[idx] : images[idx] + '?auto=compress&cs=tinysrgb&w=600'}')`;
      }, 1500);
      card.dataset.flipInterval = interval;
    };

    window.stopHoverFlip = (card, imagesStr) => {
      if (card.dataset.flipInterval) {
        clearInterval(card.dataset.flipInterval);
        delete card.dataset.flipInterval;
      }
      const images = JSON.parse(imagesStr.replace(/&quot;/g, '"'));
      const imgEl = card.querySelector('.product-img');
      if (imgEl) {
        imgEl.style.backgroundImage = `url('${images[0].startsWith('data:image') ? images[0] : images[0] + '?auto=compress&cs=tinysrgb&w=600'}')`;
      }
    };

    if (productsGrid) {
      renderProducts();
      if (categorySort) categorySort.onchange = (e) => { currentCategory = e.target.value; renderProducts(); };
      if (nameSort) nameSort.onchange = (e) => { currentSort = e.target.value; renderProducts(); };
      if (productSearch) productSearch.oninput = (e) => { currentSearch = e.target.value; renderProducts(); };
      if (viewMoreBtn) viewMoreBtn.onclick = () => { navigate('/products'); window.scrollTo(0, 0); };
    }

    return () => {
      clearInterval(sliderTimer);
      clearInterval(accordionTimer);
      // Clean up window handlers
      delete window.handleAddToCart;
      delete window.handleProductClick;
      delete window.startHoverFlip;
      delete window.stopHoverFlip;
    };

  }, [location.pathname, addToCart, navigate]);
};
