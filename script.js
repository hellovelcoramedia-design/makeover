const cursor = document.querySelector(".cursor");
const cursorBlur = document.querySelector(".cursor-blur");

document.addEventListener("mousemove", (e) => {

  cursor.style.left = `${e.clientX}px`;
  cursor.style.top = `${e.clientY}px`;

  cursorBlur.style.left = `${e.clientX}px`;
  cursorBlur.style.top = `${e.clientY}px`;

});


/* 3D HERO MOUSE MOVEMENT */

const orb = document.querySelector(".orb");

document.addEventListener("mousemove", (e) => {

  if (!orb) return;

  const x = (window.innerWidth / 2 - e.clientX) / 35;
  const y = (window.innerHeight / 2 - e.clientY) / 35;

  orb.style.transform =
    `translateY(-10px) rotateX(${y}deg) rotateY(${-x}deg)`;

});


/* SERVICE CARD 3D TILT */

const cards = document.querySelectorAll(".service-card");

cards.forEach((card) => {

  card.addEventListener("mousemove", (e) => {

    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX =
      ((y / rect.height) - 0.5) * -10;

    const rotateY =
      ((x / rect.width) - 0.5) * 10;

    card.style.transform =
      `perspective(800px)
       rotateX(${rotateX}deg)
       rotateY(${rotateY}deg)
       translateY(-10px)`;

  });


  card.addEventListener("mouseleave", () => {

    card.style.transform =
      "perspective(800px) rotateX(0) rotateY(0) translateY(0)";

  });

});
