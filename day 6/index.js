const title = document.querySelector("#tekst");
const button = document.querySelector("#zmien");
const buttonColor = document.querySelector("#kolor");

button.addEventListener("click", function() {
    title.textContent = "Uczę się JavaScript";
})

buttonColor.addEventListener("click", function() {
    title.style.color = "red";
})

const point = document.querySelector("#wynik");
const addPoint = document.querySelector("#dodaj");
const resetPoint = document.querySelector("#reset");

let licznik = 0;

addPoint.addEventListener("click", function() {
    licznik++;
    point.textContent = licznik;
})

resetPoint.addEventListener("click", function() {
    licznik = 0;
    point.textContent = licznik;
})

const nextColor = document.querySelector("#next");

nextColor.addEventListener("click", function() {
    document.body.classList.toggle("dark");
})

const land = document.querySelector("#liczba")
const buttonCheck = document.querySelector("#sprawdz")
const number = document.querySelector("#numer")

let secretNumber = 7;

buttonCheck.addEventListener("click", function() {
    number.textContent = land.value;
    
    if (Number(land.value) === secretNumber) {
        number.textContent = "Udało ci się znaleźć ukrytą cyfrę";
    } else {
        number.textContent = "Nie udało ci się znaleźć ukrytej cyfry próbuj dalej";
    }
})

