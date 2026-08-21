document.addEventListener('DOMContentLoaded', () => {
  // Initialize Custom Canvas Particles (Luxury Gold Dust)
  initParticles();

  // Scroll Reveal Animations
  initScrollReveal();

  // Reservation Modal Logic
  initReservationModal();

  // Allocation Board Interactions
  initAllocationBoard();

  // Sticky Header logic
  initStickyHeader();
});

// Luxury Gold Dust Particle System
function initParticles() {
  const canvas = document.createElement('canvas');
  canvas.id = 'particles-js';
  document.body.prepend(canvas);

  const ctx = canvas.getContext('2d');
  let particles = [];
  const particleCount = 45;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  class Particle {
    constructor() {
      this.reset();
      this.y = Math.random() * canvas.height; // Spread initially
    }

    reset() {
      this.x = Math.random() * canvas.width;
      this.y = canvas.height + 20;
      this.size = Math.random() * 1.5 + 0.5;
      this.speedY = -(Math.random() * 0.4 + 0.1);
      this.speedX = Math.random() * 0.2 - 0.1;
      this.opacity = Math.random() * 0.5 + 0.1;
      this.fadeSpeed = 0.002 + Math.random() * 0.002;
    }

    update() {
      this.y += this.speedY;
      this.x += this.speedX;
      
      // Floating wave motion
      this.speedX += Math.sin(this.y * 0.01) * 0.005;

      if (this.y < -20 || this.x < -20 || this.x > canvas.width + 20) {
        this.reset();
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(201, 160, 84, ${this.opacity})`;
      ctx.shadowBlur = 4;
      ctx.shadowColor = '#c9a054';
      ctx.fill();
    }
  }

  // Create initial particles
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw subtle carbon background grid pattern (simulated)
    ctx.shadowBlur = 0; // disable shadow for speed

    particles.forEach(p => {
      p.update();
      p.draw();
    });

    requestAnimationFrame(animate);
  }

  animate();
}

// Scroll Reveal Observer
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Unobserve once revealed to keep layout simple
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  reveals.forEach(el => revealObserver.observe(el));
}

// sticky header blur scroll effect
function initStickyHeader() {
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.style.background = 'rgba(3, 3, 3, 0.95)';
      header.style.padding = '1rem 4%';
    } else {
      header.style.background = 'linear-gradient(to bottom, rgba(3, 3, 3, 0.9) 0%, rgba(3, 3, 3, 0) 100%)';
      header.style.padding = '1.5rem 4%';
    }
  });
}

// Modal handling
let selectedSlotNum = null;

function initReservationModal() {
  const modal = document.getElementById('reserve-modal');
  const closeBtn = document.querySelector('.modal-close');
  const triggerBtns = document.querySelectorAll('.trigger-modal');
  const reserveForm = document.getElementById('reservation-form');
  const formContent = document.querySelector('.modal-form-content');
  const successContent = document.querySelector('.modal-success-content');
  const slotFieldInput = document.getElementById('selected-slot-input');

  const openModal = (slotNum = null) => {
    if (slotNum) {
      selectedSlotNum = slotNum;
      slotFieldInput.value = `Allocation Slot #${slotNum}`;
    } else {
      selectedSlotNum = null;
      slotFieldInput.value = "Next Available Allocation";
    }
    
    // Reset state
    formContent.classList.remove('hidden');
    successContent.classList.remove('active');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
  };

  triggerBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
    });
  });

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  // Handle Form Submit
  reserveForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('form-name').value;
    const email = document.getElementById('form-email').value;
    const phone = document.getElementById('form-phone').value;
    const slot = slotFieldInput.value;

    // Show local success first
    formContent.classList.add('hidden');
    successContent.classList.add('active');

    // Create custom links for backup contact options in the success screen
    setupSuccessActions(name, email, phone, slot);
  });

  window.openReservationModal = openModal;
}

// Setup quick WhatsApp & Email direct links after filling the form
function setupSuccessActions(name, email, phone, slot) {
  const wsBtn = document.getElementById('ws-success-btn');
  const emailBtn = document.getElementById('email-success-btn');

  const formattedMsg = `Hello CAIMER team, I am interested in reserving CAIMER V16 ${slot}. My name is ${name}, Email: ${email}, Phone: ${phone}. Please send me the V16 allocation contract.`;
  const whatsappUrl = `https://wa.me/254711881881?text=${encodeURIComponent(formattedMsg)}`; // Standard Kenyan code + dummy support number
  const emailUrl = `mailto:reservations@caimer.com?subject=CAIMER V16 Allocation Interest&body=${encodeURIComponent(formattedMsg)}`;

  if (wsBtn) wsBtn.setAttribute('href', whatsappUrl);
  if (emailBtn) emailBtn.setAttribute('href', emailUrl);
}

// Interactive Allocation Board
function initAllocationBoard() {
  const slots = document.querySelectorAll('.slot-box.available');
  
  slots.forEach(slot => {
    slot.addEventListener('click', () => {
      const slotNum = slot.getAttribute('data-slot');
      window.openReservationModal(slotNum);
    });
  });
}
