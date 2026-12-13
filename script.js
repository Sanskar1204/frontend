// 1. Accessible FAQ Accordion
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const trigger = item.querySelector(".faq-trigger");
  const panel = item.querySelector(".faq-panel");
  const chevron = item.querySelector(".chevron");

  trigger.addEventListener("click", () => {
    const isOpen = item.classList.contains("active");

    // Collapse all items
    faqItems.forEach((other) => {
      other.classList.remove("active");
      other.querySelector(".faq-trigger").setAttribute("aria-expanded", "false");
      other.querySelector(".faq-panel").hidden = true;
      other.querySelector(".chevron").textContent = "⌄";
    });

    // Expand clicked item if it was closed
    if (!isOpen) {
      item.classList.add("active");
      trigger.setAttribute("aria-expanded", "true");
      panel.hidden = false;
      chevron.textContent = "⌃";
    }
  });
});

// 2. Testimonial Carousel
const testimonials = [
  {
    name: "Tabish khan",
    quote:
      "Osumare's expertise in pharma marketing is unparalleled. Their strategies helped us navigate complex regulations while driving remarkable growth.",
    img: "assets/testimonial-tabish.jpg",
  },
  {
    name: "Ananya Deshmukh",
    quote:
      "Our qualified property inquiries jumped by over 40% within the first quarter. Their landing page optimization and targeted ad funnels delivered clear ROI.",
    img: "assets/testimonial-tabish.jpg",
  },
];

let currentTestimonial = 0;
const nameEl = document.getElementById("testimonial-name");
const quoteEl = document.getElementById("testimonial-quote");
const imgEl = document.getElementById("testimonial-img");
const avatarEl = document.getElementById("testimonial-avatar");

function renderTestimonial(index) {
  const item = testimonials[index];
  nameEl.textContent = item.name;
  quoteEl.textContent = item.quote;
  imgEl.src = item.img;
  imgEl.alt = `Portrait of ${item.name}`;
  avatarEl.src = item.img;
}

document.getElementById("prev-testimonial").addEventListener("click", () => {
  currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
  renderTestimonial(currentTestimonial);
});

document.getElementById("next-testimonial").addEventListener("click", () => {
  currentTestimonial = (currentTestimonial + 1) % testimonials.length;
  renderTestimonial(currentTestimonial);
});

// 3. Contact Form Validation
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", (e) => {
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