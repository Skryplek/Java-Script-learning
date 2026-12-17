const btn = document.querySelector("#buttons")
const status = document.querySelector("#status")

btn.addEventListener("click", function(event) {

    if (event.target.tagName === "BUTTON") {
        status.textContent = event.target.textContent
    } else {
        status.textContent = "Kliknij 1 przycisk z 3"
    }
})

const fruit = document.querySelector("#fruit")
const fruitStatus = document.querySelector("#fruit-status")

fruit.addEventListener("click", function(event) {

    if (event.target.textContent === "Jabłko") {
        fruitStatus.textContent = "Wybrałeś jabłko"
    } else if (event.target.textContent === "Banan") {
        fruitStatus.textContent = "Wybrałeś banana"
    } else if (event.target.textContent === "Pomarańcza") {
        fruitStatus.textContent = "Wybrałeś pomarańczę"
    } else {
        fruitStatus.textContent = "Wybierz 1 owoc z 3"
    }
})

const btnBuy = document.querySelector("#btn-buy")

btnBuy.addEventListener("click", function(event) {
    const buy = event.target.closest("button")

    if (buy) {
        console.log("Kliknięto przycisk kup teraz")
    }
})

const products = document.querySelector("#products")
const statusPrice = document.querySelector("#status-price")
const statusName = document.querySelector("#status-name")
const statusAll = document.querySelector("#status-all")
let suma = 0;

products.addEventListener("click", function(event) {

    if (event.target.tagName === "BUTTON") {
        let cena = Number(event.target.dataset.price)

        suma += cena

        statusPrice.textContent = "Cena " + cena + "zł"
        statusName.textContent = event.target.textContent

        statusAll.textContent = "Suma: " + suma + "zł"
    } 
})