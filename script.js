function toggleMenu() {
  const menu = document.getElementById("menu");
  menu.classList.toggle("active");
}

document.addEventListener("DOMContentLoaded", function() {
  const menuLinks = document.querySelectorAll(".menu-items a");
  menuLinks.forEach(link => {
    link.addEventListener("click", function() {
      const menu = document.getElementById("menu");
      menu.classList.remove("active");
    });
  });
});
