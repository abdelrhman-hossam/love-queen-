let stars = document.getElementById("stars");
let moon = document.getElementById("moon");
let mountains3 = document.getElementById("mountains3");
let mountains4 = document.getElementById("mountains4");
let river = document.getElementById("river");
let boat = document.getElementById("boat");
let AA = document.querySelector(".AA");

window.addEventListener("scroll", function () {
  let value = window.scrollY;

  stars.style.left = value * 0.5 + "px";
  moon.style.top = 50 + value * 0.3 + "%";
  mountains3.style.top = value * 0.15 + "px";
  mountains4.style.top = value * 0.11 + "px";
  river.style.top = value * 0.09 + "px";
  boat.style.left = value * 0.4 + "px";
  AA.style.transform = `translate(-50%, calc(-50% + ${value * 0.3}px))`;
});
