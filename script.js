const roles = [
    "Full Stack Developer",
    "Python Developer",
    "Web Developer"
];

let index = 0;
let charIndex = 0;
const typingElement = document.getElementById("typing");

function typeEffect() {

    if (charIndex < roles[index].length) {
        typingElement.textContent += roles[index].charAt(charIndex);
        charIndex++;
        setTimeout(typeEffect, 80);
    } 
    else {
        setTimeout(eraseEffect, 1500);
    }
}

function eraseEffect() {

    if (charIndex > 0) {
        typingElement.textContent =
            roles[index].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(eraseEffect, 40);
    } 
    else {
        index++;
        if (index >= roles.length) {
            index = 0;
        }
        setTimeout(typeEffect, 200);
    }
}

document.addEventListener("DOMContentLoaded", function () {
    if (roles.length) setTimeout(typeEffect, 500);
});
ScrollReveal().reveal('#about', {
    delay: 200,
    distance: '50px',
    origin: 'bottom',
    duration: 1000
});

ScrollReveal().reveal('#projects', {
    delay: 300,
    distance: '50px',
    origin: 'bottom',
    duration: 1000
});

ScrollReveal().reveal('#contact', {
    delay: 400,
    distance: '50px',
    origin: 'bottom',
    duration: 1000
});
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href").includes(current)) {
            link.classList.add("active");
        }

    });

});
const toggleBtn = document.getElementById("themeToggle");

toggleBtn.addEventListener("click", function() {
    document.body.classList.toggle("light-mode");
});
const fadeSections = document.querySelectorAll(".fade-section");

window.addEventListener("scroll", () => {

fadeSections.forEach(section => {

const sectionTop = section.getBoundingClientRect().top;

if(sectionTop < window.innerHeight - 100){
section.classList.add("show");
}

});

});