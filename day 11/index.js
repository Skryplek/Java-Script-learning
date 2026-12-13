const btn = document.querySelector("#menu-btn")
const menu = document.querySelector("#dropdown")

btn.addEventListener("click", function() {
    menu.classList.toggle("open")
    if (menu.classList.contains("open")) {
        btn.textContent = "Zamknij menu"
    } else {
        btn.textContent = "Otwórz menu"
    }
})

document.addEventListener("click", function(event) {
    if (!menu.contains(event.target) && !btn.contains(event.target)) {
        menu.classList.remove("open")
        btn.textContent = "Otwórz menu"
    }
})

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        menu.classList.remove("open")
        btn.textContent = "Otwórz menu"
    }
})