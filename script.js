/*==================================================
                NAVBAR SCROLL
==================================================*/

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        navbar.style.background = "rgba(8,16,24,.95)";
        navbar.style.backdropFilter = "blur(18px)";
        navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,.25)";

    }

    else {

        navbar.style.background = "rgba(0,0,0,.35)";
        navbar.style.boxShadow = "none";

    }

});


/*==================================================
            HERO FADE ANIMATION
==================================================*/

window.addEventListener("load",()=>{

const hero=document.querySelector(".hero-content");

hero.style.opacity="0";

hero.style.transform="translateY(40px)";

setTimeout(()=>{

hero.style.transition="1.2s";

hero.style.opacity="1";

hero.style.transform="translateY(0px)";

},300);

});


/*==================================================
            SMOOTH SCROLL
==================================================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

const target=document.querySelector(this.getAttribute("href"));

if(target){

target.scrollIntoView({

behavior:"smooth"

});

}

});

});


/*==================================================
            ACTIVE NAVIGATION
==================================================*/

const sections=document.querySelectorAll("section");

const navLinks=document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const sectionTop=section.offsetTop-120;

if(pageYOffset>=sectionTop){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});


/*==================================================
            RIPPLE EFFECT
==================================================*/

const buttons=document.querySelectorAll(".btn");

buttons.forEach(button=>{

button.addEventListener("click",function(e){

const circle=document.createElement("span");

const diameter=Math.max(this.clientWidth,this.clientHeight);

const radius=diameter/2;

circle.style.width=circle.style.height=`${diameter}px`;

circle.style.left=`${e.clientX-this.offsetLeft-radius}px`;

circle.style.top=`${e.clientY-this.offsetTop-radius}px`;

circle.classList.add("ripple");

const ripple=this.getElementsByClassName("ripple")[0];

if(ripple){

ripple.remove();

}

this.appendChild(circle);

});

});
/*==================================================
            SCROLL DOWN BUTTON
==================================================*/

const scrollButton = document.querySelector(".scroll-down");

if (scrollButton) {

    scrollButton.addEventListener("click", () => {

        window.scrollTo({

            top: window.innerHeight,

            behavior: "smooth"

        });

    });

}

/*==================================================
            FADE-UP ANIMATION
==================================================*/

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {

    threshold: 0.2

});

const fadeElements = document.querySelectorAll(
`
.section-title,
.destination-card,
.about-container,
.timeline-item,
.king-card,
.fort-card,
.palace-card,
.culture-card,
.food-card,
.festival-card,
.tourist-card,
.gallery-grid img,
.fact-card,
.contact-form,
.footer-content
`
);

fadeElements.forEach(item => {

    item.classList.add("fade-up");

    observer.observe(item);

});


/*==================================================
            IMAGE HOVER EFFECT
==================================================*/

const cards = document.querySelectorAll(
`
.destination-card,
.king-card,
.fort-card,
.palace-card,
.culture-card,
.food-card,
.festival-card,
.tourist-card
`
);

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transition = ".4s";

    });

});


/*==================================================
            CONTACT FORM
==================================================*/

const form = document.querySelector(".contact-form");

if (form) {

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        alert("Thank you! Your message has been sent successfully.");

        form.reset();

    });

}


/*==================================================
            GALLERY CLICK EFFECT
==================================================*/

const galleryImages = document.querySelectorAll(".gallery-grid img");

galleryImages.forEach(image => {

    image.addEventListener("click", () => {

        image.classList.toggle("active");

    });

});


/*==================================================
            CONSOLE MESSAGE
==================================================*/

console.clear();

console.log("======================================");

console.log("Explore Uttar Pradesh");

console.log("Tourism Website Loaded Successfully");

console.log("Developed using HTML, CSS & JavaScript");

console.log("======================================");


/*==================================================
            END OF SCRIPT.JS
==================================================*/