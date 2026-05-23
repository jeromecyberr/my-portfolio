// WELCOME BUTTON

function showMessage() {

  alert("Welcome to Jerome Campo's Portfolio Website!");

}

// MOBILE MENU

const menuToggle = document.getElementById("menu-toggle");

const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {

  navLinks.classList.toggle("active");

});

// CONTACT FORM

const form = document.getElementById("contact-form");

form.addEventListener("submit", function(e){

  e.preventDefault();

  alert("Message Sent Successfully!");

  form.reset();

});