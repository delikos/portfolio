const imageIconMenu = document.getElementById("image-icon-menu");
const dropdownMenu = document.getElementById("dropdown-menu");
const banner = document.getElementById("banner");

//Expand the menu
imageIconMenu.addEventListener("click", () => {
    dropdownMenu.classList.toggle("open");
})
document.addEventListener("click", (e) => {
    if(!dropdownMenu.contains(e.target) && !imageIconMenu.contains(e.target)){
        dropdownMenu.classList.remove("open");
    };
});

//Setting banner slightly higher after scrolling
window.addEventListener("scroll", () => {
    if(window.scrollY > 10){
        banner.classList.add("scrolled");
    }else{
        banner.classList.remove("scrolled");
    }
})