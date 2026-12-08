const dodaj = (a, b) => {
    return a+b
}
console.log(dodaj(10, 5))

const sprawdzWiek = (wiek) => {
    if (wiek >= 18) {
        return ("Jesteś pełnoletni")
    } else {
        return ("Jesteś niepełnoletni")
    }
}

console.log(sprawdzWiek(18))

const obliczRabat = (cena) => {
    if (cena >= 200) {
        return cena * 0.8;
    } else {
        return cena
    }
}

console.log(obliczRabat(300)); 

const obliczPodatek = (podatek) => {
    if (podatek >= 1000) {
        return podatek * 1.23
    } else {
        return podatek * 1.08
    }
}
console.log(obliczPodatek(1000))

const btn = document.querySelector("#menu-button")
const menu = document.querySelector("#menu")

btn.addEventListener("click", function() {
    menu.classList.toggle("open");
})