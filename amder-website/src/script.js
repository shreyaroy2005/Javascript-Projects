const togglerIcon = document.getElementById("togglerIcon");
const togglerMenu = document.getElementById("togglerMenu");

togglerIcon.addEventListener("click", function(){
    togglerMenu.classList.toggle("active")
    document.body.classList.toggle("noScroll");
    
})
