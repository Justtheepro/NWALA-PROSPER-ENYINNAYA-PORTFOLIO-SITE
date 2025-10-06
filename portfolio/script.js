// =========================
// Navbar Toggle Script
// =========================

// Select elements safely
const menuBtn = document.getElementById('menu-toggle');
const sideMenu = document.getElementById('side-menu');

// Run only if elements exist
if (menuBtn && sideMenu) {
  // Toggle side menu on hamburger click
  menuBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // prevent document click from firing immediately
    sideMenu.classList.toggle('active');

    // Animate hamburger into "X"
    menuBtn.classList.toggle('open');
  });

  // Close side menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!sideMenu.contains(e.target) && !menuBtn.contains(e.target)) {
      sideMenu.classList.remove('active');
      menuBtn.classList.remove('open'); // reset hamburger
    }
  });

  // Close menu when a link is clicked
  sideMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      sideMenu.classList.remove('active');
      menuBtn.classList.remove('open');
    });
  });
}




const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('form-status');

if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const formData = new FormData(contactForm);
    fetch(contactForm.action, {
      method: contactForm.method,
      body: formData,
      headers: {
        'Accept': 'application/json'
      }
    }).then(response => {
      if (response.ok) {
        formStatus.innerText = "Thanks for your message!";
        contactForm.reset();
      } else {
        response.json().then(data => {
          if (data.errors) {
            formStatus.innerText = data.errors.map(error => error.message).join(", ");
          } else {
            formStatus.innerText = "Oops! There was a problem submitting your form.";
          }
        });
      }
    }).catch(error => {
      formStatus.innerText = "Oops! There was a problem submitting your form.";
    });
  });
}

const track = document.querySelector('.carousel-track');
const cards = document.querySelectorAll('.card');
const nextBtn = document.querySelector('.next-btn');
const prevBtn = document.querySelector('.prev-btn');
let index = 0;
let autoSlide;

function showSlide(i) {
  track.style.transform = `translateX(-${i * 100}%)`;
}

nextBtn.addEventListener('click', () => {
  index = (index + 1) % cards.length;
  showSlide(index);
  resetAutoSlide();
});

prevBtn.addEventListener('click', () => {
  index = (index - 1 + cards.length) % cards.length;
  showSlide(index);
  resetAutoSlide();
});

function startAutoSlide() {
  autoSlide = setInterval(() => {
    index = (index + 1) % cards.length;
    showSlide(index);
  }, 3000); // slides every 3 seconds
}

function resetAutoSlide() {
  clearInterval(autoSlide);
  startAutoSlide();
}

startAutoSlide();
