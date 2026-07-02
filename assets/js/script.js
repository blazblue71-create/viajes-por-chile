// Activa los tooltips de Bootstrap
const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');

const tooltipList = [...tooltipTriggerList].map(tooltipTriggerEl =>
    new bootstrap.Tooltip(tooltipTriggerEl)
);

// Cambiar color del navbar al hacer scroll
window.addEventListener("scroll", function () {

    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 100) {

        navbar.classList.remove("bg-transparent");
        navbar.classList.add("bg-dark");

    } else {

        navbar.classList.remove("bg-dark");
        navbar.classList.add("bg-transparent");

    }

});