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
  const category = new URLSearchParams(window.location.search)
  .get("category");

if (category) {
  document.querySelectorAll("[data-filter-btn]").forEach(btn => {
    if (btn.textContent.trim().toLowerCase() === category.toLowerCase()) {
      btn.click();
    }
  });
}
}

window.addEventListener("load", openTabFromHash);
window.addEventListener("hashchange", openTabFromHash);


// Automatic blog cards and keyword search

const blogList = document.getElementById("blog-list");
const blogSearch = document.getElementById("blog-search");

function renderBlog(query = "") {

  if (!blogList) return;

  blogList.replaceChildren();

  const terms = query.toLowerCase().trim().split(/\s+/);

  const posts = (window.blogPosts || []).filter(post => {

    const content = [
      post.title,
      post.description,
      ...post.categories
    ].join(" ").toLowerCase();

    return terms.every(term => content.includes(term));
  });

  posts.forEach(post => {

    const item = document.createElement("li");
    item.className = "blog-post-item";

    const link = document.createElement("a");
    link.href = post.url;

    if (post.image) {
      const figure = document.createElement("figure");
      figure.className = "blog-banner-box";

      const img = document.createElement("img");
      img.src = post.image;
      img.alt = post.title;
      img.loading = "lazy";

      figure.append(img);
      link.append(figure);
    }

    const content = document.createElement("div");
    content.className = "blog-content";

    const meta = document.createElement("div");
    meta.className = "blog-meta";

    const date = document.createElement("time");
    date.dateTime = post.date;
    date.textContent = post.date;

    meta.append(date);

    const title = document.createElement("h3");
    title.className = "h3 blog-item-title";
    title.textContent = post.title;

    const description = document.createElement("p");
    description.className = "blog-text";
    description.textContent = post.description;

    const tags = document.createElement("div");
    tags.className = "blog-tags";

    post.categories.forEach(category => {
      const tag = document.createElement("span");
      tag.className = "blog-tag";
      tag.textContent = category;
      tags.append(tag);
    });

    content.append(meta, title, description, tags);
    link.append(content);
    item.append(link);
    blogList.append(item);

  });

  document.getElementById("blog-empty").hidden =
    posts.length > 0;
}

blogSearch?.addEventListener("input", function () {
  renderBlog(this.value);
});

renderBlog();

// Article viewer
const articleViewer = document.getElementById("article-viewer");
const articleFrame = document.getElementById("article-frame");
const articleBack = document.getElementById("article-back");
const articleExternal = document.getElementById("article-external");

document.querySelectorAll("a[data-article]").forEach(link => {

  link.addEventListener("click", function (event) {

    // Preserve Ctrl/Cmd + click
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;

    event.preventDefault();

    const url = this.href;

    const page = this.closest("article");
    const pageName = page?.querySelector(".article-title")?.textContent.trim();

    articleBack.textContent = pageName
      ? `← Back to ${pageName}`
      : "← Back";

    articleFrame.src = url;
    articleExternal.href = url;

    articleViewer.showModal();
    document.body.classList.add("article-open");

  });

});

// Back button
articleBack.addEventListener("click", function () {
  articleViewer.close();
});

// Close viewer and release resources
articleViewer.addEventListener("close", function () {
  articleFrame.src = "about:blank";
  document.body.classList.remove("article-open");
});


// Search project titles

document.querySelectorAll(".project-search").forEach(search => {

  const page = search.closest("article");

  const cards = page.querySelectorAll(".project-item");

  search.addEventListener("input", function () {

    const keyword = this.value.trim().toLowerCase();

    cards.forEach(card => {

      const title = card
        .querySelector(".project-title")
        ?.textContent.toLowerCase() || "";

      card.classList.toggle(
        "search-hidden",
        !title.includes(keyword)
      );

    });

  });

});