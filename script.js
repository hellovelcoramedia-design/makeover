/* ========================================
   MAKE OVER BEAUTY SALON
   Interactive JavaScript
======================================== */


/* =========================
   CUSTOM CURSOR
========================= */

const cursor = document.querySelector(".cursor");
const cursorRing = document.querySelector(".cursor-ring");

let mouseX = 0;
let mouseY = 0;

let ringX = 0;
let ringY = 0;

if (window.innerWidth > 700) {

  document.addEventListener("mousemove", (event) => {

    mouseX = event.clientX;
    mouseY = event.clientY;

    cursor.style.left = `${mouseX}px`;
    cursor.style.top = `${mouseY}px`;

  });


  function animateCursor() {

    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;

    cursorRing.style.left = `${ringX}px`;
    cursorRing.style.top = `${ringY}px`;

    requestAnimationFrame(animateCursor);
  }

  animateCursor();


  const interactiveElements =
    document.querySelectorAll("a, button, .service-row");

  interactiveElements.forEach((element) => {

    element.addEventListener("mouseenter", () => {

      cursorRing.style.width = "65px";
      cursorRing.style.height = "65px";

    });


    element.addEventListener("mouseleave", () => {

      cursorRing.style.width = "38px";
      cursorRing.style.height = "38px";

    });

  });

}


/* =========================
   MOBILE MENU
========================= */

const menuButton =
  document.querySelector(".menu-btn");

const mobileMenu =
  document.querySelector(".mobile-menu");

const mobileLinks =
  document.querySelectorAll(".mobile-menu a");

if (menuButton) {

  menuButton.addEventListener("click", () => {

    mobileMenu.classList.toggle("active");

  });

}


mobileLinks.forEach((link) => {

  link.addEventListener("click", () => {

    mobileMenu.classList.remove("active");

  });

});


/* =========================
   HERO 3D MOUSE MOVEMENT
========================= */

const orb =
  document.querySelector(".beauty-orb");

if (orb && window.innerWidth > 700) {

  document.addEventListener("mousemove", (event) => {

    const x =
      (event.clientX / window.innerWidth - 0.5) * 20;

    const y =
      (event.clientY / window.innerHeight - 0.5) * 20;

    orb.style.transform =
      `translateY(-10px)
       rotateX(${-y}deg)
       rotateY(${x}deg)`;

  });

}


/* =========================
   SERVICE 3D HOVER
========================= */

const serviceRows =
  document.querySelectorAll(".service-row");

if (window.innerWidth > 700) {

  serviceRows.forEach((row) => {

    row.addEventListener("mousemove", (event) => {

      const rect =
        row.getBoundingClientRect();

      const mouseX =
        event.clientX - rect.left;

      const mouseY =
        event.clientY - rect.top;

      const rotateY =
        ((mouseX / rect.width) - 0.5) * 2;

      const rotateX =
        ((mouseY / rect.height) - 0.5) * -2;

      row.style.transform =
        `perspective(1200px)
         rotateX(${rotateX}deg)
         rotateY(${rotateY}deg)`;

    });


    row.addEventListener("mouseleave", () => {

      row.style.transform =
        "perspective(1200px) rotateX(0) rotateY(0)";

    });

  });

}


/* =========================
   SCROLL REVEAL
========================= */

const revealElements =
  document.querySelectorAll(".reveal");

const revealObserver =
  new IntersectionObserver(
    (entries) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.classList.add("show");

          revealObserver.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.12
    }
  );


revealElements.forEach((element) => {

  revealObserver.observe(element);

});


/* =========================
   WHATSAPP APPOINTMENT
========================= */

function bookAppointment(service) {

  /*
    Salon phone number from Google listing.
    International India format:
    91 + 7021266008
  */

  const phone =
    "917021266008";


  const message =
`Hi Make Over Beauty Salon 👋

I would like to book an appointment.

Service: ${service}

Please let me know the available time slots.

Thank you!`;


  const whatsappURL =
    `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;


  window.open(
    whatsappURL,
    "_blank",
    "noopener,noreferrer"
  );

}


/* =========================
   SMOOTH NAVIGATION
========================= */

document.querySelectorAll('a[href^="#"]').forEach((link) => {

  link.addEventListener("click", function (event) {

    const target =
      document.querySelector(this.getAttribute("href"));

    if (!target) return;

    event.preventDefault();

    target.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

  });

});


/* =========================
   PARALLAX ORB
========================= */

const visual =
  document.querySelector(".hero-visual");

if (visual && window.innerWidth > 700) {

  window.addEventListener("scroll", () => {

    const scroll =
      window.scrollY;

    if (scroll < window.innerHeight) {

      visual.style.transform =
        `translateY(calc(-50% + ${scroll * 0.12}px))`;

    }

  });

}
