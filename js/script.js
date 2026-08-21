// ================================
// COLLEGE PORTAL - script.js
// ================================

document.addEventListener("DOMContentLoaded", function () {

    // ================================
    // MOBILE MENU
    // ================================
    const menuButton = document.querySelector(".menu-btn");
    const navMenu = document.querySelector("nav ul");

    if (menuButton && navMenu) {
        menuButton.addEventListener("click", function () {
            navMenu.classList.toggle("active");
        });
    }

    // ================================
    // CLOSE MENU WHEN LINK IS CLICKED
    // ================================
    const navLinks = document.querySelectorAll("nav ul li a");

    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            if (navMenu) {
                navMenu.classList.remove("active");
            }
        });
    });

    // ================================
    // CURRENT YEAR
    // ================================
    const yearElements = document.querySelectorAll(".current-year");

    yearElements.forEach(function (element) {
        element.textContent = new Date().getFullYear();
    });

    // ================================
    // CONTACT FORM
    // ================================
    const contactForm = document.querySelector("#contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            alert("Thank you! Your message has been submitted successfully.");

            contactForm.reset();
        });
    }

    // ================================
    // ANNOUNCEMENT BUTTON
    // ================================
    const announcementButtons =
        document.querySelectorAll(".announcement-btn");

    announcementButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            alert("More announcement details will be available soon.");
        });
    });

});