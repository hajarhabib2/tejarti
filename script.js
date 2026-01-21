const menuIcon = document.getElementById("menuIcon");
const menuList = document.getElementById("menuList");
const linksContainer = document.querySelector(".links");

menuIcon.addEventListener("click", (e) => {
  e.stopPropagation();
  menuList.classList.toggle("show-menu");
});

document.addEventListener("click", (e) => {
  if (!linksContainer.contains(e.target)) {
    if (menuList.classList.contains("show-menu")) {
      menuList.classList.remove("show-menu");
    }
  }
});
