/* =========================================================
   FROM CHAT TO CASH — Editable Checkout & FAQ Controls
   ========================================================= */

const CONFIG = {
  EBOOK_COVER: "cover.png",
  AUTHOR: "Jostanley Ejike",
  PRICE: "[INSERT PRICE]",
  CURRENCY: "USD",
  SELAR_CHECKOUT_URL: "https://selar.com/18987gc1d3"
};

document.addEventListener("DOMContentLoaded", () => {
  // 1. Sync editable price across the page
  document.querySelectorAll(".js-price").forEach((el) => {
    el.textContent = CONFIG.PRICE;
  });

  // 2. Sync checkout URL & security attributes on every purchase button
  document.querySelectorAll(".js-checkout-link").forEach((link) => {
    link.setAttribute("href", CONFIG.SELAR_CHECKOUT_URL);
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener noreferrer");
  });

  // 3. Functional FAQ accordion
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const btn = item.querySelector(".faq-question");
    btn.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      faqItems.forEach((other) => {
        other.classList.remove("open");
        other.querySelector(".faq-question").setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  // 4. Current year in footer
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});
