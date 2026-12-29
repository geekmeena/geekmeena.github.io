// Underline the menu link for the section currently on screen
const links = document.querySelectorAll("nav a");
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => {
            link.classList.toggle("active", link.hash === "#" + entry.target.id);
        });
    });
}, { rootMargin: "-40% 0px -55% 0px" });

document.querySelectorAll("section[id]").forEach((section) => observer.observe(section));

// Open a collapsed section when its link is clicked or is in the page address
function openSection(hash) {
    const section = hash && document.getElementById(hash.slice(1));
    const details = section && section.querySelector("details");
    if (details) details.open = true;
}
document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", () => openSection(link.hash));
});
openSection(location.hash);