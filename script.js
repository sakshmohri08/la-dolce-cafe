/* =========================================================
   La Dolce Café — interactive features
   1. Mobile navigation toggle
   2. Scroll reveal animations
   3. Testimonials slider (home page)
   4. Menu category tabs (menu page)
   5. Gallery filters + lightbox (gallery page)
   6. Reservation form -> WhatsApp (reserve page)
   ========================================================= */

// Café WhatsApp number: country code + number, no "+" or spaces.
const WHATSAPP_NUMBER = "919999999999";

/* ---------- 1. Mobile navigation ---------- */
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", function () {
    menuToggle.classList.toggle("open");
    navLinks.classList.toggle("open");
    const expanded = menuToggle.classList.contains("open");
    menuToggle.setAttribute("aria-expanded", expanded);
  });
}

/* ---------- 2. Scroll reveal ---------- */
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealItems.forEach(function (item) {
    observer.observe(item);
  });
} else {
  revealItems.forEach(function (item) {
    item.classList.add("visible");
  });
}

/* ---------- 3. Testimonials slider ---------- */
const testimonials = document.querySelectorAll(".testimonial");
const dotsBox = document.querySelector(".dots");

if (testimonials.length > 0 && dotsBox) {
  let current = 0;

  // create one dot per testimonial
  testimonials.forEach(function (item, index) {
    const dot = document.createElement("button");
    dot.className = "dot";
    dot.setAttribute("aria-label", "Show review " + (index + 1));
    dot.addEventListener("click", function () {
      showTestimonial(index);
      restartTimer();
    });
    dotsBox.appendChild(dot);
  });

  const dots = dotsBox.querySelectorAll(".dot");

  function showTestimonial(index) {
    testimonials[current].classList.remove("active");
    dots[current].classList.remove("active");
    current = index;
    testimonials[current].classList.add("active");
    dots[current].classList.add("active");
  }

  let timer = setInterval(nextTestimonial, 6000);

  function nextTestimonial() {
    showTestimonial((current + 1) % testimonials.length);
  }

  function restartTimer() {
    clearInterval(timer);
    timer = setInterval(nextTestimonial, 6000);
  }

  testimonials[0].classList.add("active");
  dots[0].classList.add("active");
}

/* ---------- 4. Menu tabs ---------- */
const tabButtons = document.querySelectorAll(".tab-btn");
const menuItems = document.querySelectorAll(".menu-item");

tabButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    tabButtons.forEach(function (b) { b.classList.remove("active"); });
    button.classList.add("active");

    const category = button.dataset.category;

    menuItems.forEach(function (item) {
      if (category === "all" || item.dataset.category === category) {
        item.classList.remove("hide");
      } else {
        item.classList.add("hide");
      }
    });
  });
});

/* ---------- 5. Gallery filters + lightbox ---------- */
const filterButtons = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    filterButtons.forEach(function (b) { b.classList.remove("active"); });
    button.classList.add("active");

    const filter = button.dataset.filter;

    galleryItems.forEach(function (item) {
      if (filter === "all" || item.dataset.type === filter) {
        item.classList.remove("hide");
      } else {
        item.classList.add("hide");
      }
    });
  });
});

const lightbox = document.querySelector(".lightbox");

if (lightbox) {
  const lbImage = lightbox.querySelector("img");
  const lbCaption = lightbox.querySelector("p");
  let lbIndex = 0;

  function visibleItems() {
    return Array.from(galleryItems).filter(function (item) {
      return !item.classList.contains("hide");
    });
  }

  function openLightbox(item) {
    const img = item.querySelector("img");
    lbImage.src = img.dataset.large || img.src;
    lbImage.alt = img.alt;
    lbCaption.textContent = item.querySelector("figcaption").textContent;
    lbIndex = visibleItems().indexOf(item);
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
  }

  function moveLightbox(step) {
    const items = visibleItems();
    lbIndex = (lbIndex + step + items.length) % items.length;
    openLightbox(items[lbIndex]);
  }

  galleryItems.forEach(function (item) {
    item.addEventListener("click", function () {
      openLightbox(item);
    });
  });

  lightbox.querySelector(".lb-close").addEventListener("click", closeLightbox);
  lightbox.querySelector(".lb-prev").addEventListener("click", function () { moveLightbox(-1); });
  lightbox.querySelector(".lb-next").addEventListener("click", function () { moveLightbox(1); });

  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", function (e) {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") moveLightbox(1);
    if (e.key === "ArrowLeft") moveLightbox(-1);
  });
}

/* ---------- 6. Reservation form -> WhatsApp ---------- */
const form = document.getElementById("reservation-form");

if (form) {
  const dateInput = document.getElementById("date");

  // block past dates
  const today = new Date();
  const todayString = today.getFullYear() + "-" +
    String(today.getMonth() + 1).padStart(2, "0") + "-" +
    String(today.getDate()).padStart(2, "0");
  dateInput.min = todayString;

  function setError(id, hasError) {
    const group = document.getElementById(id).closest(".form-group");
    if (hasError) {
      group.classList.add("invalid");
    } else {
      group.classList.remove("invalid");
    }
    return hasError;
  }

  function formatDate(value) {
    const parts = value.split("-");
    const d = new Date(parts[0], parts[1] - 1, parts[2]);
    return d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.replace(/\D/g, "");
    const date = dateInput.value;
    const time = document.getElementById("time").value;
    const guests = document.getElementById("guests").value;
    const seating = form.querySelector("input[name='seating']:checked").value;
    const occasion = document.getElementById("occasion").value;
    const notes = document.getElementById("notes").value.trim();

    let errors = 0;
    if (setError("name", name.length < 2)) errors++;
    if (setError("phone", phone.length < 10)) errors++;
    if (setError("date", date === "" || date < todayString)) errors++;
    if (setError("time", time === "")) errors++;
    if (setError("guests", guests === "")) errors++;

    if (errors > 0) {
      form.querySelector(".invalid input, .invalid select").focus();
      return;
    }

    let message =
      "Hello La Dolce! I'd like to reserve a table.\n\n" +
      "Name: " + name + "\n" +
      "Phone: " + phone + "\n" +
      "Date: " + formatDate(date) + "\n" +
      "Time: " + time + "\n" +
      "Guests: " + guests + "\n" +
      "Seating: " + seating;

    if (occasion !== "") message += "\nOccasion: " + occasion;
    if (notes !== "") message += "\nNotes: " + notes;

    const url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);

    document.querySelector(".form-success").classList.add("show");
    window.open(url, "_blank");
  });

  // clear an error as soon as the guest fixes the field
  form.querySelectorAll("input, select").forEach(function (field) {
    field.addEventListener("input", function () {
      const group = field.closest(".form-group");
      if (group) group.classList.remove("invalid");
    });
  });
}

/* ---------- Footer year ---------- */
const yearSpan = document.getElementById("year");
if (yearSpan) yearSpan.textContent = new Date().getFullYear();
