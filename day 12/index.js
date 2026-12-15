const btn = document.querySelector("#menu-btn")
const nav = document.querySelector("#dropdown")
const links = nav.querySelectorAll("a")

btn.addEventListener("click", function() {
    nav.classList.toggle("open")

    if (nav.classList.contains("open")) {
        btn.textContent = "Zamknij menu"
    } else {
        btn.textContent = "Otwórz menu"
    }
})

links.forEach(function(link) {
    link.addEventListener("click", function() {
        nav.classList.remove("open")
        btn.textContent = "Otwórz menu"
    })
})

const myBtn = document.querySelector("#my-btn")

myBtn.addEventListener("click", function(event) {
    console.log(event.target)

    if (event.target.textContent === "Kliknij mnie!") {
        event.target.textContent = "Kliknięto!"
    } else {
        event.target.textContent = "Kliknij mnie!"
    }
})