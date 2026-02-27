const hamburger = document.getElementById("hamburger");
const navLinks = document.querySelector("nav ul");
const notification = document.getElementById("notification");

let isMenuOpen = false;

hamburger.addEventListener("click", () => {
    isMenuOpen = !isMenuOpen;
    navLinks.classList.toggle("active", isMenuOpen);
});

const links = document.querySelectorAll("nav ul li a");

links.forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault();

        notification.textContent = "Loading page...";
        notification.style.display = "block";

        setTimeout(() => {
            notification.textContent = "Page Loaded!";

            setTimeout(() => {
                notification.style.display = "none";
                window.location.href = link.href;
            }, 2000);
        }, 2000);
    });
});

