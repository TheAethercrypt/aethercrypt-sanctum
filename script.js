
/* =====================================
   SANCTUM — INTERACTIONS
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    // MOBILE NAVIGATION

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });


    // CLOSE MENU WHEN SELECTING A SECTION

    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.textContent = "☰";

        });

    });


    // NOTIFICATIONS

    const toast = document.getElementById("toast");

    let toastTimeout;

    function showNotification() {

        toast.classList.add("show");

        clearTimeout(toastTimeout);

        toastTimeout = setTimeout(() => {

            toast.classList.remove("show");

        }, 3500);

    }


    // FUTURE FEATURES

    document.querySelectorAll("[data-coming-soon]").forEach(button => {

        button.addEventListener("click", showNotification);

    });


    console.log("Sanctum interface initialized successfully.");

});
