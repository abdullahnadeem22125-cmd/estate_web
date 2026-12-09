const $ = (selector) => document.querySelector(selector);
const menuToggle = $("#menuToggle");
const mainNav = $("#mainNav");
menuToggle.addEventListener("click", () => {
  const opened = mainNav.classList.toggle("open");
  menuToggle.textContent = opened ? "×" : "☰";
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.textContent = "☰";
}));

$("#themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("warm-light");
  const enabled = document.body.classList.contains("warm-light");
  document.body.classList.toggle("alternate-theme", enabled);
  $("#themeToggle").textContent = enabled ? "☀" : "◐";
});

$("#searchForm").addEventListener("submit", event => {
  event.preventDefault();
  const purpose = $("#purpose").value;
  const city = $("#city").value;
  const type = $("#type").value;
  let count = 0;
  document.querySelectorAll(".property-card").forEach(card => {
    const matches = (purpose === "all" || card.dataset.purpose === purpose) &&
      (city === "all" || card.dataset.city === city) &&
      (type === "all" || card.dataset.type === type);
    card.hidden = !matches;
    if (matches) count++;
  });
  $("#resultCount").textContent = `${String(count).padStart(2,"0")} ${count === 1 ? "property" : "properties"}`;
  $("#noResults").hidden = count !== 0;
  $("#properties").scrollIntoView({behavior:"smooth"});
});

$("#contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  $("#formNote").textContent = "Thanks! This demo form is validated, but needs an email/backend connection to deliver your enquiry.";
  const toast = $("#toast");
  toast.textContent = "Your details are ready. Connect a backend to receive this enquiry.";
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3500);
  form.reset();
});
$("#year").textContent = new Date().getFullYear();

// Subtle reveal as sections enter view.
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  }), {threshold:0.12});
  document.querySelectorAll(".section-heading,.service-card,.about-copy,.contact-copy").forEach(el => observer.observe(el));
}