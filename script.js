// 1. Accessible FAQ Accordion
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const trigger = item.querySelector(".faq-trigger");
  const panel = item.querySelector(".faq-panel");
  const chevron = item.querySelector(".chevron");

  trigger.addEventListener("click", () => {
    const isOpen = item.classList.contains("active");

    faqItems.forEach((other) => {
      other.classList.remove("active");
      other.querySelector(".faq-trigger").setAttribute("aria-expanded", "false");
      other.querySelector(".faq-panel").hidden = true;
      other.querySelector(".chevron").textContent = "⌄";
    });

    if (!isOpen) {
      item.classList.add("active");
      trigger.setAttribute("aria-expanded", "true");
      panel.hidden = false;
      chevron.textContent = "⌃";
    }
  });
});

// 2. Testimonial Carousel
const testimonialSlides = [
  {
    src: "assets/testimonial-card.png",
    alt: "Video testimonial from Tabish Khan praising Osumare's pharma marketing expertise",
  },
];

let currentTestimonial = 0;
const testimonialCardImg = document.getElementById("testimonial-card-img");

function renderTestimonial(index) {
  if (!testimonialCardImg) return;
  testimonialCardImg.src = testimonialSlides[index].src;
  testimonialCardImg.alt = testimonialSlides[index].alt;
}

document.getElementById("prev-testimonial")?.addEventListener("click", () => {
  currentTestimonial = (currentTestimonial - 1 + testimonialSlides.length) % testimonialSlides.length;
  renderTestimonial(currentTestimonial);
});

document.getElementById("next-testimonial")?.addEventListener("click", () => {
  currentTestimonial = (currentTestimonial + 1) % testimonialSlides.length;
  renderTestimonial(currentTestimonial);
});

// 3. Contact Form Validation
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!contactForm.checkValidity()) {
    formStatus.style.color = "#c62828";
    formStatus.textContent = "Please fill out all required fields with valid details.";
    return;
  }

  formStatus.style.color = "#1b5e20";
  formStatus.textContent = "Thank you! Our team will get back to you shortly.";
  contactForm.reset();
});
