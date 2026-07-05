const openBtn = document.getElementById("openProjects");
const modal = document.getElementById("projectModal");
const closeBtn = document.getElementById("closeModal");

openBtn.addEventListener("click", function(e){

    e.preventDefault();

    modal.style.display = "flex";

});

closeBtn.addEventListener("click", function(){

    modal.style.display = "none";

});

window.addEventListener("click", function(e){

    if(e.target === modal){

        modal.style.display = "none";

    }

});

/*=========================
LOGOTI VISION MODAL
=========================*/

const openVision = document.getElementById("openVision");

const visionModal = document.getElementById("visionModal");

const closeVision = document.getElementById("closeVision");

openVision.addEventListener("click", function(e){

    e.preventDefault();

    visionModal.style.display = "flex";

});

closeVision.addEventListener("click", function(){

    visionModal.style.display = "none";

});

window.addEventListener("click", function(e){

    if(e.target === visionModal){

        visionModal.style.display = "none";

    }

});

/*=========================
MOBILE MENU
=========================*/

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    if (window.innerWidth <= 768) {

        navLinks.classList.toggle("active");

    }

});

/*=========================
AOS
=========================*/

AOS.init({

    duration:900,

    once:true,

    offset:120,

    easing:"ease-out-cubic"

});

/*=========================
ACTIVE NAVIGATION
=========================*/

const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach((section) => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight) {

            current = section.getAttribute("id");

        }

    });

    navItems.forEach((link) => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

/*=========================
AUTO CLOSE MOBILE MENU
=========================*/

const navLinksItems = document.querySelectorAll(".nav-links a");

navLinksItems.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});

/*=========================
SCROLL TO TOP
=========================*/

const scrollBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {

    if(window.scrollY > 400){

        scrollBtn.classList.add("show");

    }else{

        scrollBtn.classList.remove("show");

    }

});

scrollBtn.addEventListener("click", () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});