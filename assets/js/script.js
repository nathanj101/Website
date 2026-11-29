
'use strict';

// Element toggle function
const elementToggleFunc = function (elem) {
  if (elem) elem.classList.toggle("active");
};


// SIDEBAR VARIABLES
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

// Sidebar toggle functionality for mobile
if (sidebarBtn && sidebar) {
  sidebarBtn.addEventListener("click", function () {
    elementToggleFunc(sidebar);
  });
}


// TESTIMONIALS VARIABLES
const testimonialsItem = document.querySelectorAll("[data-testimonials-item]");
const modalContainer = document.querySelector("[data-modal-container]");
const modalCloseBtn = document.querySelector("[data-modal-close-btn]");
const overlay = document.querySelector("[data-overlay]");

const modalImg = document.querySelector("[data-modal-img]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalText = document.querySelector("[data-modal-text]");

// Modal toggle function
const testimonialsModalFunc = function () {
  if (modalContainer && overlay) {
    modalContainer.classList.toggle("active");
    overlay.classList.toggle("active");
  }
};

// Add click event to testimonial items
for (let i = 0; i < testimonialsItem.length; i++) {

  testimonialsItem[i].addEventListener("click", function () {

    if (modalImg && modalTitle && modalText) {
      modalImg.src = this.querySelector("[data-testimonials-avatar]").src;
      modalImg.alt = this.querySelector("[data-testimonials-avatar]").alt;
      modalTitle.innerHTML = this.querySelector("[data-testimonials-title]").innerHTML;
      modalText.innerHTML = this.querySelector("[data-testimonials-text]").innerHTML;
    }

    testimonialsModalFunc();

  });

}

// Modal close buttons
if (modalCloseBtn) {
  modalCloseBtn.addEventListener("click", testimonialsModalFunc);
}

if (overlay) {
  overlay.addEventListener("click", testimonialsModalFunc);
}


// PROJECT FILTER VARIABLES
const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-select-value]");
const filterBtn = document.querySelectorAll("[data-filter-btn]");
const filterItems = document.querySelectorAll("[data-filter-item]");


// PROJECT FILTER FUNCTION
const filterFunc = function (selectedValue) {

  selectedValue = selectedValue.toLowerCase().trim();

  for (let i = 0; i < filterItems.length; i++) {

    const itemCategory = filterItems[i].dataset.category.toLowerCase().trim();

    if (selectedValue === "all" || selectedValue === itemCategory) {
      filterItems[i].classList.add("active");
    } else {
      filterItems[i].classList.remove("active");
    }

  }

};


// Synchronize desktop buttons and mobile dropdown
const updateProjectFilter = function (selectedValue, clickedButton = null) {

  selectedValue = selectedValue.toLowerCase().trim();

  // Filter projects
  filterFunc(selectedValue);

  // Update dropdown text
  if (selectValue) {
    const matchingOption = Array.from(selectItems).find(
      item => item.innerText.toLowerCase().trim() === selectedValue
    );

    selectValue.innerText = matchingOption
      ? matchingOption.innerText
      : selectedValue;
  }

  // Update desktop active button
  filterBtn.forEach(button => {

    button.classList.toggle(
      "active",
      button.innerText.toLowerCase().trim() === selectedValue
    );

  });

};


// Mobile dropdown toggle
if (select) {
  select.addEventListener("click", function () {
    elementToggleFunc(this);
  });
}


// Mobile dropdown filter options
for (let i = 0; i < selectItems.length; i++) {

  selectItems[i].addEventListener("click", function () {

    const selectedValue = this.innerText.toLowerCase().trim();

    updateProjectFilter(selectedValue);

    if (select) {
      select.classList.remove("active");
    }

  });

}


// Desktop filter buttons
for (let i = 0; i < filterBtn.length; i++) {

  filterBtn[i].addEventListener("click", function () {

    const selectedValue = this.innerText.toLowerCase().trim();

    updateProjectFilter(selectedValue);

  });

}


// CONTACT FORM VARIABLES
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");

// Contact form validation
if (form && formBtn) {

  for (let i = 0; i < formInputs.length; i++) {

    formInputs[i].addEventListener("input", function () {

      if (form.checkValidity()) {
        formBtn.removeAttribute("disabled");
      } else {
        formBtn.setAttribute("disabled", "");
      }

    });

  }

}


// PAGE NAVIGATION VARIABLES
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

// Page navigation
for (let i = 0; i < navigationLinks.length; i++) {

  navigationLinks[i].addEventListener("click", function () {

    const selectedPage = this.innerHTML.toLowerCase().trim();

    for (let j = 0; j < pages.length; j++) {

      if (selectedPage === pages[j].dataset.page) {
        pages[j].classList.add("active");
      } else {
        pages[j].classList.remove("active");
      }

    }

    // Update active navigation link
    navigationLinks.forEach(link => {
      link.classList.toggle("active", link === this);
    });

    window.scrollTo(0, 0);

  });

}
