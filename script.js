const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
    const terbuka = navMenu.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", String(terbuka));
    menuToggle.textContent = terbuka ? "✕" : "☰";
});

navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    });
});

const sections = document.querySelectorAll("main section[id]");
const links = navMenu.querySelectorAll("a");

window.addEventListener("scroll", () => {
    const posisi = window.scrollY + 120;
    sections.forEach((sec) => {
        if (posisi >= sec.offsetTop && posisi < sec.offsetTop + sec.offsetHeight) {
            links.forEach((link) => {
                link.classList.toggle("aktif", link.getAttribute("href") === "#" + sec.id);
            });
        }
    });
});
