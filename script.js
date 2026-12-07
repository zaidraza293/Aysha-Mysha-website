// AYSHA MYSHA - script.js
// This one file is used by every page. Each part first checks that its
// elements exist on the current page, so nothing breaks on other pages.


// ============================================================
// 1. SETTINGS - change these values when the business changes
// ============================================================
const MOQ = 50;                          // minimum order quantity (pieces)
const WHATSAPP_NUMBER = "918860768905";  // country code + number, no + or spaces
const BASE_MESSAGE = "Hello Aysha Mysha, I would like to enquire about wholesale orders.";


// ============================================================
// 2. HELPER FUNCTIONS
// ============================================================

// Reads one value from the web address, e.g. ?category=Co-ord%20Sets
function getParam(name) {
    return new URLSearchParams(window.location.search).get(name) || "";
}

// Gives every WhatsApp link a ready-typed message
function setWhatsappLinks(extraText) {
    const links = document.querySelectorAll(".whatsapp-link");
    let message = BASE_MESSAGE;
    if (extraText !== "") {
        message = `${BASE_MESSAGE} I am interested in: ${extraText}.`;
    }
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    for (const link of links) {
        link.setAttribute("href", url);
    }
}


// ============================================================
// 3. MOBILE MENU TOGGLE (hamburger button)
// ============================================================
const menuButton = document.getElementById("menu-button");
const navLinks = document.getElementById("nav-links");

if (menuButton !== null && navLinks !== null) {
    menuButton.addEventListener("click", function () {
        navLinks.classList.toggle("open");
        if (navLinks.classList.contains("open")) {
            menuButton.textContent = "Close";
        } else {
            menuButton.textContent = "Menu";
        }
    });
    navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuButton.textContent = "Menu";
    }));
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") { navLinks.classList.remove("open"); menuButton.textContent = "Menu"; }
    });
}




// ============================================================
// 3A. PAGE-AWARE NAVIGATION + RETURN-TO-TOP CONTROL
// ============================================================
// The underline follows the page currently being viewed. The Home link and
// wordmark always return visitors to the homepage from every page.
const currentFile = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
const pageMap = {
    'index.html': 'index.html',
    '': 'index.html',
    'products.html': 'products.html',
    'about.html': 'about.html',
    'why-choose.html': 'why-choose.html',
    'enquiry.html': 'enquiry.html',
    'thankyou.html': 'enquiry.html'
};
const activePage = pageMap[currentFile] || currentFile;
document.querySelectorAll('.nav-links a').forEach(link => {
    const target = (link.getAttribute('href') || '').split('#')[0].split('?')[0].toLowerCase();
    const isCurrent = target === activePage && !link.classList.contains('nav-cta');
    link.classList.toggle('active', isCurrent);
    if (isCurrent) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
});

// A persistent, unobtrusive control makes it easy to return to the top
// (and the sticky navigation) after reading a long page.
const backToTop = document.createElement('button');
backToTop.type = 'button';
backToTop.className = 'back-to-top';
backToTop.setAttribute('aria-label', 'Back to top');
backToTop.innerHTML = '<span aria-hidden="true">↑</span><span class="back-to-top-label">Top</span>';
document.body.appendChild(backToTop);
const updateBackToTop = () => backToTop.classList.toggle('is-visible', window.scrollY > 420);
window.addEventListener('scroll', updateBackToTop, { passive: true });
updateBackToTop();
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));

// ============================================================
// 4. SHOW THE MOQ NUMBER FROM THE SETTINGS ON THE PAGE
// ============================================================
const moqItems = document.querySelectorAll(".moq-text");
for (const item of moqItems) {
    item.textContent = MOQ;
}


// ============================================================
// 5. PRODUCT CATEGORY FILTER (Collections page)
// ============================================================
function applyFilter(value) {
    const buttons = document.querySelectorAll(".filter-button");
    const cards = document.querySelectorAll(".product-card");
    const resultCount = document.getElementById("result-count");
    let shown = 0;
    let categoryName = "";

    // Highlight the chosen button
    for (const button of buttons) {
        if (button.getAttribute("value") === value) {
            button.classList.add("active");
            if (value !== "all") {
                categoryName = button.textContent;
            }
        } else {
            button.classList.remove("active");
        }
    }

    // Show only the matching cards
    for (const card of cards) {
        if (value === "all" || card.classList.contains("cat-" + value)) {
            card.classList.remove("hidden");
            shown++;
        } else {
            card.classList.add("hidden");
        }
    }

    if (shown === 1) {
        resultCount.textContent = "Showing 1 design";
    } else {
        resultCount.textContent = `Showing ${shown} designs`;
    }

    // WhatsApp message mentions the chosen category
    setWhatsappLinks(categoryName);
}

const filterBar = document.getElementById("filter-bar");

if (filterBar !== null) {
    // One listener on the bar handles every button (event delegation)
    filterBar.addEventListener("click", function (e) {
        if (e.target.classList.contains("filter-button")) {
            applyFilter(e.target.getAttribute("value"));
        }
    });

    // If the visitor arrived from a category card, open that category
    const urlCategory = getParam("category");
    if (urlCategory !== "") {
        const buttons = document.querySelectorAll(".filter-button");
        for (const button of buttons) {
            if (button.textContent === urlCategory) {
                applyFilter(button.getAttribute("value"));
            }
        }
    }
}


// ============================================================
// 6. ENQUIRY FORM (enquiry.html)
// ============================================================
const enquiryForm = document.getElementById("enquiry-form");
let alreadySubmitted = false;   // stops double submission

// Shows or clears the error text under one field
function setError(fieldId, text) {
    const errorBox = document.getElementById(fieldId + "-error");
    const field = document.getElementById(fieldId);
    errorBox.textContent = text;
    if (field !== null) {
        if (text === "") {
            field.classList.remove("invalid");
        } else {
            field.classList.add("invalid");
        }
    }
    if (text === "") {
        return 0;
    }
    return 1;
}

// Counts the digits inside a phone number
function countDigits(text) {
    let count = 0;
    for (const character of text) {
        if ("0123456789".indexOf(character) !== -1) {
            count++;
        }
    }
    return count;
}

// Checks that a phone number only has digits, +, spaces and dashes
function hasOnlyPhoneCharacters(text) {
    for (const character of text) {
        if ("0123456789+- ".indexOf(character) === -1) {
            return false;
        }
    }
    return true;
}

// Runs every check and returns how many errors were found
function checkEnquiryForm() {
    let errors = 0;

    const fullName = document.getElementById("full-name").value.trim();
    if (fullName.length < 2) {
        errors += setError("full-name", "Please enter your full name.");
    } else {
        setError("full-name", "");
    }

    const businessName = document.getElementById("business-name").value.trim();
    if (businessName.length < 2) {
        errors += setError("business-name", "Please enter your business or company name.");
    } else {
        setError("business-name", "");
    }

    const phone = document.getElementById("phone").value.trim();
    const digits = countDigits(phone);
    if (phone === "") {
        errors += setError("phone", "Please enter your phone number.");
    } else if (!hasOnlyPhoneCharacters(phone) || digits < 10 || digits > 15) {
        errors += setError("phone", "Enter a valid phone number with 10 to 15 digits.");
    } else {
        setError("phone", "");
    }

    const email = document.getElementById("email").value.trim();
    const atPosition = email.indexOf("@");
    if (email === "") {
        errors += setError("email", "Please enter your email address.");
    } else if (atPosition < 1 || email.indexOf(".", atPosition) < atPosition + 2 || email.indexOf(" ") !== -1 || email.slice(-1) === ".") {
        errors += setError("email", "Enter a valid email address, like name@example.com.");
    } else {
        setError("email", "");
    }

    const city = document.getElementById("city").value.trim();
    if (city.length < 2) {
        errors += setError("city", "Please enter your city or location.");
    } else {
        setError("city", "");
    }

    const category = document.getElementById("category").value;
    if (category === "") {
        errors += setError("category", "Please choose a product category.");
    } else {
        setError("category", "");
    }

    const quantityText = document.getElementById("quantity").value.trim();
    const quantity = parseInt(quantityText);
    if (quantityText === "") {
        errors += setError("quantity", "Please enter your estimated order quantity.");
    } else if (!Number.isInteger(quantity) || quantity < 1) {
        errors += setError("quantity", "Enter a valid quantity of at least one piece.");
    } else {
        setError("quantity", "");
    }

    const labelYes = document.getElementById("label-yes").checked;
    const labelNo = document.getElementById("label-no").checked;
    if (!labelYes && !labelNo) {
        errors += setError("private-label", "Please choose Yes or No.");
    } else {
        setError("private-label", "");
    }

    return errors;
}

if (enquiryForm !== null) {
    const statusBox = document.getElementById("form-status");
    const submitButton = document.getElementById("submit-button");

    // Fill the form from the link the visitor clicked
    const urlCategory = getParam("category");
    const urlProduct = getParam("product");
    if (urlCategory !== "") {
        document.getElementById("category").value = urlCategory;
    }
    if (urlProduct !== "") {
        document.getElementById("message").value = `I am interested in: ${urlProduct}.`;
    }

    // WhatsApp button on this page also mentions the product or category
    if (urlProduct !== "") {
        setWhatsappLinks(urlProduct);
    } else {
        setWhatsappLinks(urlCategory);
    }

    enquiryForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const errors = checkEnquiryForm();
        if (errors > 0) {
            statusBox.className = "form-status error";
            statusBox.textContent = "Please review the highlighted fields and try again.";
            const firstInvalid = enquiryForm.querySelector(".invalid");
            if (firstInvalid) firstInvalid.focus();
            return;
        }
        if (alreadySubmitted) return;
        alreadySubmitted = true;
        submitButton.disabled = true;
        submitButton.textContent = "Opening WhatsApp…";
        const data = new FormData(enquiryForm);
        const lines = [
            BASE_MESSAGE,
            `Name: ${data.get("Full Name")}`,
            `Business: ${data.get("Business Name")}`,
            `Phone: ${data.get("Phone Number")}`,
            `Email: ${data.get("email")}`,
            `City: ${data.get("City")}`,
            `Category: ${data.get("Product Category")}`,
            `Estimated quantity: ${data.get("Order Quantity")} pieces`,
            `Order type: ${data.get("Order Type") || "Not specified"}`,
            `Additional requirements: ${data.get("Additional Requirements") || "None"}`
        ];
        const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
        statusBox.className = "form-status sending";
        statusBox.textContent = "WhatsApp is opening with your enquiry details. Please review and press Send there.";
        window.location.href = url;
        window.setTimeout(() => {
            submitButton.disabled = false;
            submitButton.textContent = "Continue to WhatsApp";
            alreadySubmitted = false;
        }, 2500);
    });;
}


// ============================================================
// 7. WHATSAPP LINKS ON PAGES WITHOUT A FILTER OR FORM
// ============================================================
if (filterBar === null && enquiryForm === null) {
    setWhatsappLinks("");
}


// ============================================================
// 8. SUBTLE SCROLL REVEALS + HOMEPAGE MODEL ROTATION
// ============================================================
document.documentElement.classList.add("reveal-ready");
const revealTargets = document.querySelectorAll(
  "main section, .category-card, .product-card, .feature-card, .process-step, .stat, .contact-box, .statement .container"
);
revealTargets.forEach((el, index) => {
  el.classList.add("reveal");
  if (el.matches(".category-card, .product-card, .feature-card, .stat")) {
    el.dataset.revealDelay = String((index % 4));
  }
});
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
  revealTargets.forEach(el => revealObserver.observe(el));
} else {
  revealTargets.forEach(el => el.classList.add("is-visible"));
}

const heroRotator = document.querySelector(".hero-rotator");
if (heroRotator && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const slides = (heroRotator.dataset.slides || "").split("|").filter(Boolean);
  let slideIndex = Math.max(0, slides.indexOf(heroRotator.getAttribute("src")));
  if (slides.length > 1) {
    window.setInterval(() => {
      const nextIndex = (slideIndex + 1) % slides.length;
      const preload = new Image();
      preload.onload = () => {
        heroRotator.classList.add("is-changing");
        window.setTimeout(() => {
          slideIndex = nextIndex;
          heroRotator.src = slides[slideIndex];
          requestAnimationFrame(() => heroRotator.classList.remove("is-changing"));
        }, 380);
      };
      preload.src = slides[nextIndex];
    }, 6500);
  }
}


// ============================================================
// HOMEPAGE FEATURED DESIGN PREVIEW
// ============================================================
const designDialog = document.getElementById("design-dialog");
if (designDialog) {
    const previewImage = document.getElementById("dialog-product-image");
    const previewName = document.getElementById("dialog-product-name");
    const previewCategory = document.getElementById("dialog-product-category");
    const enquiryLink = document.getElementById("dialog-enquire-link");
    const closePreview = designDialog.querySelector(".design-dialog-close");

    document.querySelectorAll(".featured-product").forEach((card) => {
        card.addEventListener("click", () => {
            const name = card.dataset.name || "Selected design";
            const category = card.dataset.category || "";
            previewImage.src = card.dataset.image;
            previewImage.alt = card.dataset.alt || name;
            previewName.textContent = name;
            previewCategory.textContent = category;
            enquiryLink.href = `enquiry.html?category=${encodeURIComponent(category)}&product=${encodeURIComponent(name)}`;
            if (typeof designDialog.showModal === "function") {
                designDialog.showModal();
            }
        });
    });

    closePreview.addEventListener("click", () => designDialog.close());
    designDialog.addEventListener("click", (event) => {
        if (event.target === designDialog) designDialog.close();
    });
}
