// VORTEX GAMES
// Hivatalos weboldal

console.log("Welcome to Vortex Games!");


// Automatikus évszám

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// Navigáció animáció

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {

    link.addEventListener("click", function() {

        console.log("Navigáció:", this.textContent);

    });

});


// Weboldal betöltése

window.addEventListener("load", function() {

    console.log("Vortex Games website loaded!");

});