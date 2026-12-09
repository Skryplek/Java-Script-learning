const btn = document.querySelector("#btn-nav");
const navbar = document.querySelector("#navbar")

btn.addEventListener("click", function() {
    btn.classList.toggle("open")
    navbar.classList.toggle("open")

    if (navbar.classList.contains("open")) {
        btn.textContent = "Zwiń";
    } else {
        btn.textContent = "Rozwiń";
    }
})