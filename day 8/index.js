const button = document.querySelector("#menu")
const nav = document.querySelector("#nav")

button.addEventListener("click", function() {
    nav.classList.toggle("open");
    
}) 

const result = document.querySelector("#wynik")
const add = document.querySelector("#dodaj");
const remove = document.querySelector("#odejmij");
const reset = document.querySelector("#reset");
const attention = document.querySelector("#attention")

let licznik = 0

add.addEventListener("click", function() {
    licznik++
    result.textContent = licznik;
    attention.textContent = ""
})

remove.addEventListener("click", function() {

    if (licznik > 0) {
        licznik-- 
    } else {
        attention.textContent = "Liczba nie może być mniejsza od 0"
    }
    result.textContent = licznik;
})

reset.addEventListener("click", function() {
    licznik = 0

    result.textContent = licznik;
    attention.textContent = ""
})

function pomnoz(a, b) {
    return a*b;
}

let wynik = pomnoz(6, 8);
console.log(wynik);

function suma(a, b, c) {
    return a+b+c;
}

let rowna = suma(4, 9, 10);
console.log(rowna)

function czyParzysta(liczba) {
    return liczba % 2 === 0;
}

console.log(czyParzysta(8))