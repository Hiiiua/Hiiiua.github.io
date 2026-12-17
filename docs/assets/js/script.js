'use strict';



// element toggle function
const elementToggleFunc = function (elem) { elem.classList.toggle("active"); }



// sidebar variables
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

// sidebar toggle functionality for mobile
sidebarBtn.addEventListener("click", function () { elementToggleFunc(sidebar); });



// testimonials variables
const testimonialsItem = document.querySelectorAll("[data-testimonials-item]");
const modalContainer = document.querySelector("[data-modal-container]");
const modalCloseBtn = document.querySelector("[data-modal-close-btn]");
const overlay = document.querySelector("[data-overlay]");

// modal variable
const modalImg = document.querySelector("[data-modal-img]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalText = document.querySelector("[data-modal-text]");

// modal toggle function
const testimonialsModalFunc = function () {
  modalContainer.classList.toggle("active");
  overlay.classList.toggle("active");
}

// add click event to all modal items
for (let i = 0; i < testimonialsItem.length; i++) {

  testimonialsItem[i].addEventListener("click", function () {

    modalImg.src = this.querySelector("[data-testimonials-avatar]").src;
    modalImg.alt = this.querySelector("[data-testimonials-avatar]").alt;
    modalTitle.innerHTML = this.querySelector("[data-testimonials-title]").innerHTML;
    modalText.innerHTML = this.querySelector("[data-testimonials-text]").innerHTML;

    testimonialsModalFunc();

  });

}

// add click event to modal close button
modalCloseBtn?.addEventListener("click", testimonialsModalFunc);
overlay?.addEventListener("click", testimonialsModalFunc);



// custom select variables
document.querySelectorAll(".portfolio").forEach(portfolio => {

  const select = portfolio.querySelector("[data-select]");
  const selectItems = portfolio.querySelectorAll("[data-select-item]");
  const selectValue = portfolio.querySelector("[data-selecct-value]");
  const filterBtn = portfolio.querySelectorAll("[data-filter-btn]");
  const filterItems = portfolio.querySelectorAll("[data-filter-item]");

  select?.addEventListener("click", function () {
    this.classList.toggle("active");
  });

  const filterFunc = function (selectedValue) {

    filterItems.forEach(item => {

      const match =
        selectedValue === "all" ||
        selectedValue === item.dataset.category?.toLowerCase();

      item.classList.toggle("active", match);

    });

  };

  const applyFilter = function (label) {

    const value = label.trim().toLowerCase();

    if (selectValue) {
      selectValue.innerText = label;
    }

    filterBtn.forEach(btn => {
      btn.classList.toggle(
        "active",
        btn.innerText.trim().toLowerCase() === value
      );
    });

    filterFunc(value);
  };

  selectItems.forEach(item => {
    item.addEventListener("click", function () {
      applyFilter(this.innerText);
      select?.classList.remove("active");
    });
  });

  filterBtn.forEach(btn => {
    btn.addEventListener("click", function () {
      applyFilter(this.innerText);
    });
  });

});



// contact form variables
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");

// add event to all form input field
for (let i = 0; i < formInputs.length; i++) {
  formInputs[i].addEventListener("input", function () {

    // check form validation
    if (form.checkValidity()) {
      formBtn.removeAttribute("disabled");
    } else {
      formBtn.setAttribute("disabled", "");
    }

  });
}



// page navigation variables
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

// add event to all nav link
for (let i = 0; i < navigationLinks.length; i++) {
  navigationLinks[i].addEventListener("click", function () {

    for (let i = 0; i < pages.length; i++) {
      if (this.innerHTML.toLowerCase() === pages[i].dataset.page) {
        pages[i].classList.add("active");
        navigationLinks[i].classList.add("active");
        window.scrollTo(0, 0);
      } else {
        pages[i].classList.remove("active");
        navigationLinks[i].classList.remove("active");
      }
    }

  });
}


document.querySelectorAll(".service-item[data-target]").forEach(card => {

  card.addEventListener("click", function () {

    const target = this.dataset.target;
    const filter = this.dataset.filter;

    // 跳转到对应 Tab
    const navButton = [...document.querySelectorAll("[data-nav-link]")]
      .find(btn => btn.textContent.trim().toLowerCase() === target);

    navButton?.click();

    // 筛选对应 Category
    if (filter) {

      const page = document.querySelector(
        `[data-page="${target}"]`
      );

      const filterButton = [...(page?.querySelectorAll("[data-filter-btn]") ?? [])]
        .find(btn => btn.textContent.trim().toLowerCase() === filter);

      filterButton?.click();
    }

  });

});

// Open a specific tab from URL

function openTabFromHash() {
  const target = window.location.hash.slice(1).toLowerCase();

  if (!target) return;

  const links = document.querySelectorAll("[data-nav-link]");

  links.forEach(link => {
    if (link.textContent.trim().toLowerCase() === target) {
      link.click();
    }
  });
}

window.addEventListener("load", openTabFromHash);
window.addEventListener("hashchange", openTabFromHash);