const menuButton = document.querySelector(".menu-btn");

const navLinks = document.querySelector(".nav-links");


menuButton.addEventListener("click",()=>{

navLinks.style.display =
navLinks.style.display === "flex"
?
"none"
:
"flex";

});