// ============================================
// PREMIUM REAL ESTATE WEBSITE - MAIN JS
// ============================================

document.addEventListener('DOMContentLoaded', function() {
  initializeNavigation();
  initializeScrollAnimations();
  initializeFormValidation();
  initializePropertyCards();
});

// ============================================
// NAVIGATION FUNCTIONALITY
// ============================================

function initializeNavigation() {
  const navLinks = document.querySelectorAll('nav a');
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }

    link.addEventListener('click', function(e) {
      navLinks.forEach(l => l.classList.remove('active'));
      this.classList.add('active');
    });
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

// ============================================
// SCROLL ANIMATIONS
// ============================================

function initializeScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.animation = getAnimationForElement(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all elements with animation classes
  document.querySelectorAll('.property-card, .about-image, .about-content, section').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
  });
}

function getAnimationForElement(element) {
  if (element.classList.contains('property-card')) {
    return 'slideInUp 0.6s ease-out forwards';
  } else if (element.classList.contains('about-image')) {
    return 'slideInLeft 0.8s ease-out forwards';
  } else if (element.classList.contains('about-content')) {
    return 'slideInRight 0.8s ease-out forwards';
  }
  return 'fadeIn 0.8s ease-out forwards';
}

// ============================================
// FORM VALIDATION
// ============================================

function initializeFormValidation() {
  // Legacy .contact-form class handler (kept for compatibility)
  const forms = document.querySelectorAll('.contact-form');
  forms.forEach(form => {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      showSuccessPopup('contact');
      this.reset();
    });
  });
}

function validateForm(data) {
  if (!data.name || !data.email || !data.message) return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(data.email)) return false;
  return true;
}

// Contact page form submit
function handleContactSubmit(event) {
  event.preventDefault();
  const form = event.target;
  showSuccessPopup('contact');
  form.reset();
}

// Modal enquiry form submit
function handleModalContactSubmit(event) {
  event.preventDefault();
  const form = event.target;
  showSuccessPopup('contact');
  form.reset();
}

// ============================================
// SUCCESS POPUP
// ============================================
function showSuccessPopup(type) {
  const existing = document.getElementById('successPopup');
  if (existing) existing.remove();

  const isBooking = type === 'booking';
  const title    = isBooking ? '✅ Thank You for Booking!' : '✅ Thank You!';
  const message  = isBooking
    ? 'Your booking has been received. We will get back to you soon to confirm your slot.'
    : 'We have received your message. We will get back to you soon!';

  const popup = document.createElement('div');
  popup.id = 'successPopup';
  popup.innerHTML = `
    <div class="success-popup-overlay" onclick="closeSuccessPopup()">
      <div class="success-popup-box" onclick="event.stopPropagation()">
        <div class="success-popup-icon"></div>
        <h3 class="success-popup-title">${title}</h3>
        <p class="success-popup-msg">${message}</p>
        <button class="success-popup-btn" onclick="closeSuccessPopup()">Close</button>
      </div>
    </div>
  `;
  document.body.appendChild(popup);
}

function closeSuccessPopup() {
  const popup = document.getElementById('successPopup');
  if (popup) {
    popup.querySelector('.success-popup-overlay').style.opacity = '0';
    setTimeout(() => popup.remove(), 250);
  }
}

function showNotification(message, type) {
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 1rem 1.5rem;
    background-color: ${type === 'success' ? '#0D7377' : '#d32f2f'};
    color: white;
    border-radius: 6px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    z-index: 10000;
    animation: slideInRight 0.4s ease-out;
    font-weight: 500;
  `;

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.animation = 'slideInLeft 0.4s ease-out reverse';
    setTimeout(() => notification.remove(), 400);
  }, 3000);
}

// ============================================
// PROPERTY CARD INTERACTIONS
// ============================================

function initializePropertyCards() {
  const cards = document.querySelectorAll('.property-card');

  cards.forEach(card => {
    const viewBtn = card.querySelector('.view-details-btn');
    if (viewBtn) {
      viewBtn.addEventListener('click', function() {
        openPropertyModal(card);
      });
    }

    // Add hover effect for image
    const image = card.querySelector('.property-image');
    if (image) {
      card.addEventListener('mouseenter', function() {
        image.style.transform = 'scale(1.08)';
      });

      card.addEventListener('mouseleave', function() {
        image.style.transform = 'scale(1)';
      });
    }
  });
}

// ============================================
// MODAL FUNCTIONALITY
// ============================================

function openPropertyModal(card) {
  const title = card.querySelector('.property-title').textContent;
  const location = card.querySelector('.property-location').textContent;
  const description = card.querySelector('.property-description').textContent;
  const price = card.querySelector('.property-price').textContent;
  const image = card.querySelector('.property-image').src;

  // Highlights from additional info map
  const highlightsMap = getPropertyHighlights(title);
  const highlightsHTML = highlightsMap.map(h => `<li>${h}</li>`).join('');

  const modalHTML = `
    <div class="modal active" id="propertyModal">
      <div class="modal-content">

        <!-- LEFT: Image (40%) -->
        <div class="modal-image-wrap">
          <img src="${image}" alt="${title}" class="modal-image">
        </div>

        <!-- RIGHT: Details (60%) -->
        <div class="modal-details">
          <div>
            <div class="modal-header">
              <div>
                <h2 class="modal-title">${title}</h2>
                <p class="modal-location">📍 ${location}</p>
              </div>
              <button class="modal-close" onclick="closePropertyModal()">&times;</button>
            </div>

            <div class="modal-price">${price}</div>

            <p class="modal-description">${description}</p>

            <ul class="modal-highlights">
              ${highlightsHTML}
            </ul>

           

          </div>

          <div class="modal-actions">
            <button class="modal-btn modal-btn-primary" onclick="handleModalBooking('${title}')">Book a Visit</button>
            <button class="modal-btn modal-btn-pricing" data-pr-title="${title.replace(/"/g, '&quot;')}" data-pr-price="${price.replace(/"/g, '&quot;')}" onclick="openPriceReasoningPopup(this.dataset.prTitle, this.dataset.prPrice)"> Price Comparsion </button>
          </div>
        </div>

      </div>
    </div>
  `;

  // Remove existing modal if any
  const existingModal = document.getElementById('propertyModal');
  if (existingModal) existingModal.remove();

  document.body.insertAdjacentHTML('beforeend', modalHTML);

  // Close on background click
  document.getElementById('propertyModal').addEventListener('click', function(e) {
    if (e.target === this) closePropertyModal();
  });

  // Close on Escape
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closePropertyModal();
  });
}

// ============================================
// PRICE REASONING POPUP
// "Why is this priced this way?" — separate popup page
// Reads from PRICE_REASONING_DATA (assets/data/price-reasoning.js)
// ============================================

function openPriceReasoningPopup(title, priceText) {
  // Remove any existing popup
  const existing = document.getElementById('priceReasoningPopup');
  if (existing) existing.remove();

  if (typeof getPriceReasoning !== 'function') {
    alert('Price reasoning data not available.');
    return;
  }

  const reasoning = getPriceReasoning(title, priceText);

  let bodyHTML = '';

  if (!reasoning) {
    bodyHTML = `<p class="pr-popup-unavailable">Price reasoning is not available for this listing yet. Our team is working on adding detailed analysis for all properties.</p>`;
  } else {
    const { locality, propertyPrice, comps, trend, trendChangePct, drivers, verdict } = reasoning;

    // Comps rows
    const compsHTML = `
      <div class="pr-comp-row pr-this-property">
        <div class="pr-comp-main">
          <div class="pr-comp-name">${title} <span class="pr-this-tag">this listing</span></div>
          <div class="pr-comp-note">${locality}</div>
        </div>
        <div class="pr-comp-price">${formatCurrency(propertyPrice)}</div>
      </div>
      ${comps.map(c => `
        <div class="pr-comp-row">
          <div class="pr-comp-main">
            <div class="pr-comp-name">${c.name}</div>
            <div class="pr-comp-note">${c.note} · ${c.distanceKm} km away</div>
          </div>
          <div class="pr-comp-price">${formatCurrency(c.price)}</div>
        </div>
      `).join('')}
    `;

    // Trend bars
    const maxIndex = Math.max(...trend.map(t => t.index));
    const trendBarsHTML = trend.map(t => {
      const heightPct = Math.max(8, (t.index / maxIndex) * 100);
      return `
        <div class="pr-bar-wrap" title="${t.month}: index ${t.index}">
          <div class="pr-bar" style="height:${heightPct}%"></div>
          <div class="pr-bar-label">${t.month}</div>
        </div>`;
    }).join('');

    const trendClass = trendChangePct >= 0 ? 'positive' : 'negative';
    const trendArrow = trendChangePct >= 0 ? '▲' : '▼';

    // Drivers
    const driversHTML = drivers.map(d => `
      <div class="pr-driver">
        <div class="pr-driver-header">
          <span class="pr-driver-label">${d.label}</span>
          <span class="pr-driver-weight">${d.weight}%</span>
        </div>
        <div class="pr-driver-track"><div class="pr-driver-fill" style="width:${d.weight}%"></div></div>
        <div class="pr-driver-detail">${d.detail}</div>
      </div>
    `).join('');

    bodyHTML = `
      <div class="pr-verdict">${verdict}</div>

      <div class="pr-section">
        <div class="pr-section-title"> Comparable Properties Nearby</div>
        <div class="pr-comps">${compsHTML}</div>
      </div>

      <div class="pr-section">
        <div class="pr-section-title"> 6-Month Price Trend — ${locality}</div>
        <div class="pr-chart">${trendBarsHTML}</div>
        <div class="pr-trend-summary">
          <span class="pr-trend-pct ${trendClass}">${trendArrow} ${Math.abs(trendChangePct).toFixed(1)}%</span>
          <span>over the last 6 months</span>
        </div>
      </div>

      <div class="pr-section">
        <div class="pr-section-title"> What's Driving This Price</div>
        <div class="pr-drivers">${driversHTML}</div>
      </div>
    `;
  }

  const popupHTML = `
    <div class="pr-popup-overlay" id="priceReasoningPopup" onclick="closePriceReasoningPopup(event)">
      <div class="pr-popup">
        <div class="pr-popup-header">
          <div class="pr-popup-header-left">
            <div class="pr-popup-icon">💲</div>
            <div>
              <div class="pr-popup-title">Why is this priced this way?</div>
              <div class="pr-popup-subtitle">${title}</div>
            </div>
          </div>
          <button class="pr-popup-close" onclick="closePriceReasoningPopupDirect()">&times;</button>
        </div>
        <div class="pr-popup-body">
          ${bodyHTML}
        </div>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML('beforeend', popupHTML);

  // Close on Escape
  const escHandler = (e) => { if (e.key === 'Escape') { closePriceReasoningPopupDirect(); document.removeEventListener('keydown', escHandler); } };
  document.addEventListener('keydown', escHandler);
}

function closePriceReasoningPopup(event) {
  // If called from overlay click, only close if the overlay itself was clicked (not child)
  if (event && event.target.id !== 'priceReasoningPopup') return;
  const popup = document.getElementById('priceReasoningPopup');
  if (popup) {
    popup.style.opacity = '0';
    setTimeout(() => popup.remove(), 250);
  }
}

function closePriceReasoningPopupDirect() {
  const popup = document.getElementById('priceReasoningPopup');
  if (popup) {
    popup.style.opacity = '0';
    setTimeout(() => popup.remove(), 250);
  }
}

function getPropertyHighlights(title) {
  const map = {
    'Modern Luxury Apartment': [
      'Premium location with excellent connectivity',
      'Smart home technology & automated systems',
      'Concierge, gym & rooftop lounge included'
    ],
    'Elegant Villa': [
      'Private infinity pool & manicured gardens',
      'Classical architecture with luxury finishes',
      '24/7 gated community security & CCTV'
    ],
    'Modern Luxury Villa': [
      'IoT integration & automated security',
      'Private spa, home theater & wine cellar',
      'Panoramic views of city & landscape'
    ],
    'Contemporary Apartment': [
      'Open-plan living with high ceilings',
      'Swimming pool, gym & co-working space',
      'Riverside complex with scenic walking trails'
    ],
    'Cozy Studio Apartment': [
      'High ceilings & designer kitchen',
      'Rooftop terrace & 24/7 security',
      'Arts district — galleries & cafes nearby'
    ],
    'Beachfront Paradise': [
      'Direct private beach access',
      'Ocean-view bedrooms & private spa',
      'Infinity pool overlooking the sea'
    ]
  };
  return map[title] || [
    'Premium location with excellent connectivity',
    'Built with premium materials & modern design',
    'Access to community amenities'
  ];
}

function getAdditionalPropertyInfo(title, location) {
  const infoMap = {
    'Modern Luxury Apartment': `
      <h4>Property Highlights</h4>
      <p><strong>Smart Home Technology:</strong> Fully automated lighting, climate control, and security systems</p>
      <p><strong>Premium Amenities:</strong> Concierge service, private gym, rooftop lounge with city views</p>
      <p><strong>Location Benefits:</strong> Walking distance to shopping centers, restaurants, and public transport</p>
      <p><strong>Possession:</strong> Ready to move in</p>
    `,
    'Elegant Villa': `
      <h4>Property Highlights</h4>
      <p><strong>Outdoor Spaces:</strong> Manicured gardens, private infinity pool, and entertainment terrace</p>
      <p><strong>Interior Design:</strong> Classical architecture with modern luxury finishes</p>
      <p><strong>Security:</strong> 24/7 gated community security with CCTV surveillance</p>
      <p><strong>Possession:</strong> Immediate possession available</p>
    `,
    'Modern Luxury Villa': `
      <h4>Property Highlights</h4>
      <p><strong>Smart Features:</strong> IoT integration, automated security, energy-efficient systems</p>
      <p><strong>Luxury Amenities:</strong> Private spa, home theater, wine cellar, and chef's kitchen</p>
      <p><strong>Views:</strong> Panoramic views of the city and surrounding landscape</p>
      <p><strong>Possession:</strong> Ready to move in with premium finishing</p>
    `,
    'Contemporary Apartment': `
      <h4>Property Highlights</h4>
      <p><strong>Modern Design:</strong> Open-plan living with high ceilings and large windows</p>
      <p><strong>Building Amenities:</strong> Swimming pool, gym, co-working space, and children's play area</p>
      <p><strong>Location:</strong> Riverside complex with scenic views and walking trails</p>
      <p><strong>Possession:</strong> Ready to move in</p>
    `,
    'Cozy Studio Apartment': `
      <h4>Property Highlights</h4>
      <p><strong>Design:</strong> High ceilings, designer kitchen, and premium finishes</p>
      <p><strong>Location:</strong> Arts district with galleries, cafes, and cultural venues</p>
      <p><strong>Amenities:</strong> Rooftop terrace, co-working space, and 24/7 security</p>
      <p><strong>Possession:</strong> Ready to move in</p>
    `,
    'Beachfront Paradise': `
      <h4>Property Highlights</h4>
      <p><strong>Beach Access:</strong> Direct private beach access with water sports facilities</p>
      <p><strong>Luxury Features:</strong> Ocean-view bedrooms, private spa, infinity pool overlooking the sea</p>
      <p><strong>Entertainment:</strong> Beach pavilion, BBQ area, and sunset lounge</p>
      <p><strong>Possession:</strong> Ready to move in with premium furnishings</p>
    `
  };

  // Return specific info or generic info
  return infoMap[title] || `
    <h4>Property Highlights</h4>
    <p><strong>Premium Location:</strong> Located in a prestigious area with excellent connectivity</p>
    <p><strong>Quality Construction:</strong> Built with premium materials and modern architecture</p>
    <p><strong>Amenities:</strong> Access to community amenities and recreational facilities</p>
    <p><strong>Investment Value:</strong> Strong appreciation potential in this growing area</p>
  `;
}

function closePropertyModal() {
  const modal = document.getElementById('propertyModal');
  if (modal) {
    modal.style.animation = 'fadeIn 0.3s ease-out reverse';
    setTimeout(() => {
      modal.remove();
    }, 300);
  }
}

function handleModalBooking(propertyName) {
  showNotification(`Redirecting to booking for ${propertyName}...`, 'success');
  setTimeout(() => {
    window.location.href = 'booking.html';
  }, 1500);
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Smooth scroll on page load if hash is present
window.addEventListener('load', function() {
  if (window.location.hash) {
    const target = document.querySelector(window.location.hash);
    if (target) {
      setTimeout(() => {
        target.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }
});

// Add animation on scroll
window.addEventListener('scroll', function() {
  const header = document.querySelector('header');
  if (window.scrollY > 50) {
    header.style.boxShadow = '0 4px 20px rgba(255, 255, 255, 0.67)';
  } else {
    header.style.boxShadow = '0 2px 10px rgba(15, 20, 25, 0.1)';
  }
});

// ============================================
// PROPERTY FILTER (for property pages)
// ============================================

function filterProperties(category) {
  const cards = document.querySelectorAll('.property-card');
  
  cards.forEach(card => {
    if (category === 'all' || card.dataset.category === category) {
      card.style.display = 'flex';
      card.style.animation = 'slideInUp 0.6s ease-out';
    } else {
      card.style.display = 'none';
    }
  });
}

// ============================================
// BOOKING FORM HANDLER
// ============================================

function handleBookingSubmit(event) {
  event.preventDefault();
  const form = event.target;
  const formData = new FormData(form);
  const data = Object.fromEntries(formData);

  // Validate booking form - check the actual field ids
  const name = form.querySelector('[name="name"]') ? form.querySelector('[name="name"]').value.trim() : '';
  const phone = form.querySelector('[id="phone"]') ? form.querySelector('[id="phone"]').value.trim() : '';
  const propertyType = form.querySelector('[name="propertyType"]') ? form.querySelector('[name="propertyType"]').value : '';
  const visitDate = form.querySelector('[name="visitDate"]') ? form.querySelector('[name="visitDate"]').value : '';

  if (!name || !phone || !propertyType || !visitDate) {
    showNotification('Please fill in all required fields.', 'error');
    return;
  }

  // Show success popup
  showSuccessPopup('booking');
  form.reset();
}

// ============================================
// LAZY LOADING IMAGES
// ============================================

function initializeLazyLoading() {
  const images = document.querySelectorAll('img[data-src]');

  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          observer.unobserve(img);
        }
      });
    });

    images.forEach(img => imageObserver.observe(img));
  } else {
    // Fallback for older browsers
    images.forEach(img => {
      img.src = img.dataset.src;
    });
  }
}

// Initialize lazy loading when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeLazyLoading);
} else {
  initializeLazyLoading();
}

// ============================================
// HOW IT WORKS - BUY / SELL TOGGLE (Home Page)
// ============================================
function showHowItWorks(type) {
  const buyBtn = document.querySelectorAll('.how-it-works-btn')[0];
  const sellBtn = document.querySelectorAll('.how-it-works-btn')[1];
  const buyPanel = document.getElementById('buy-property-flow');
  const sellPanel = document.getElementById('sell-property-flow');

  if (!buyBtn || !sellBtn || !buyPanel || !sellPanel) return;

  if (type === 'buy') {
    buyBtn.classList.add('active');
    sellBtn.classList.remove('active');
    buyPanel.classList.add('active');
    sellPanel.classList.remove('active');
  } else {
    sellBtn.classList.add('active');
    buyBtn.classList.remove('active');
    sellPanel.classList.add('active');
    buyPanel.classList.remove('active');
  }
}

// ============================================
// EDITABLE PROPERTY IMAGE
// Clicking the camera/search overlay on a card
// lets the admin change the image locally
// ============================================

function handleImageChange(input) {
  if (!input.files || !input.files[0]) return;
  const file = input.files[0];
  const reader = new FileReader();
  reader.onload = function(e) {
    // Find the <img> sibling inside the same container
    const container = input.closest('.property-image-container');
    if (!container) return;
    const img = container.querySelector('.property-image');
    if (img) {
      img.src = e.target.result;
      // Briefly flash the container to confirm change
      container.style.outline = '3px solid #C9A84C';
      setTimeout(() => container.style.outline = '', 1000);
    }
    // Reset so same file can be re-selected if needed
    input.value = '';
  };
  reader.readAsDataURL(file);
}
