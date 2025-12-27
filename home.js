/* =====================================================
   SMOOTH SCROLL + ACTIVE NAV
===================================================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      updateActiveLink(this.getAttribute('href'));
    }
  });
});

window.addEventListener('scroll', () => {
  const sections = document.querySelectorAll('section');
  const scrollPosition = window.scrollY;

  sections.forEach(section => {
    const top = section.offsetTop - 200;
    const bottom = top + section.offsetHeight;
    if (scrollPosition >= top && scrollPosition < bottom) {
      updateActiveLink(`#${section.id}`);
    }
  });
});

function updateActiveLink(href) {
  document.querySelectorAll('.nav-link').forEach(link =>
    link.classList.remove('active')
  );
  document.querySelector(`.nav-link[href="${href}"]`)?.classList.add('active');
}

/* =====================================================
   HAMBURGER MENU
===================================================== */
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
  hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
    });
  });
}

/* =====================================================
   SCROLL TO SECTION (BUTTON)
===================================================== */
function scrollToSection(sectionId) {
  document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
}

/* =====================================================
   SERVICE CARD ANIMATION
===================================================== */
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.service-card').forEach(card => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(20px)';
  card.style.transition = '0.6s ease';
  observer.observe(card);
});

/* =====================================================
   PITCH VIDEO AUTO PAUSE
===================================================== */
const pitchVideo = document.querySelector('#heroVideo video');
if (pitchVideo) {
  document.addEventListener('scroll', () => {
    const rect = pitchVideo.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > window.innerHeight) {
      pitchVideo.pause();
    }
  });
}

/* =====================================================
   REVIEW SYSTEM (LOCAL + EMAILJS)
===================================================== */
const reviewForm = document.getElementById("reviewForm");
const reviewsGrid = document.getElementById("reviewsGrid");
const reviewMsg = document.getElementById("reviewMsg");

function loadReviews() {
  const reviews = JSON.parse(localStorage.getItem("amneetech_reviews")) || [];
  reviewsGrid.innerHTML = "";

  reviews.forEach(r => {
    const card = document.createElement("div");
    card.className = "review-card";
    card.innerHTML = `
      <div class="review-name">${r.name}</div>
      <div class="review-rating">${"★".repeat(r.rating)}${"☆".repeat(5 - r.rating)}</div>
      <div class="review-text">${r.message}</div>
      <div class="review-date">${r.date}</div>
    `;
    reviewsGrid.appendChild(card);
  });
}

if (reviewForm) {
  reviewForm.addEventListener("submit", e => {
    e.preventDefault();

    const name = reviewForm.querySelector("#reviewName").value.trim();
    const email = reviewForm.querySelector("#reviewEmail").value.trim();
    const rating = reviewForm.querySelector("#reviewRating").value;
    const message = reviewForm.querySelector("#reviewMessage").value.trim();

    if (!name || !email || !rating || !message) {
      reviewMsg.textContent = "Please fill all fields.";
      reviewMsg.style.color = "red";
      return;
    }

    const reviewData = {
      name,
      rating: Number(rating),
      message,
      date: new Date().toLocaleDateString()
    };

    const reviews = JSON.parse(localStorage.getItem("amneetech_reviews")) || [];
    reviews.unshift(reviewData);
    localStorage.setItem("amneetech_reviews", JSON.stringify(reviews));
    loadReviews();

    if (typeof emailjs !== "undefined") {
      emailjs.send("service_hppxz8l", "template_r4fdw5j", {
        ...reviewData,
        email,
        form_type: "Review"
      });
    }

    reviewMsg.textContent = "Thank you for your review!";
    reviewMsg.style.color = "green";
    reviewForm.reset();
  });
}

loadReviews();

/* =====================================================
   ENQUIRY FORM (FIXED IDS)
===================================================== */
const enquiryForm = document.getElementById("enquiryForm");
const formMessage = document.getElementById("formMessage");

if (enquiryForm) {
  enquiryForm.addEventListener("submit", e => {
    e.preventDefault();

    const data = {
      name: enquiryForm.querySelector('input[name="name"]').value.trim(),
      email: enquiryForm.querySelector('input[name="email"]').value.trim(),
      message: enquiryForm.querySelector('textarea[name="message"]').value.trim()
    };

    if (!data.name || !data.email || !data.message) {
      formMessage.textContent = "Please fill all required fields.";
      return;
    }

    formMessage.textContent = "Sending enquiry...";

    if (typeof emailjs === "undefined") {
      formMessage.textContent = "Email service not loaded.";
      return;
    }

    emailjs.send("service_hppxz8l", "template_yiu2cak", {
      ...data,
      form_type: "Enquiry"
    })
    .then(() => {
      formMessage.textContent = "Enquiry sent successfully!";
      enquiryForm.reset();
    })
    
    .catch(() => {
      formMessage.textContent = "Failed to send enquiry.";
    });
  });
}

/* =====================================================
   NOTE:
   - Theme toggle removed safely
   - Mouse background effect disabled
   - No duplicate listeners
   - No CSS override from JS
===================================================== */
