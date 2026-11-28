const point = document.querySelector("#text")
const check = document.querySelector("#check")
const ocena = document.querySelector("#ocena")

check.addEventListener("click", function() {
    let wynik = Number(point.value);


    if (wynik < 0 || wynik > 100) {
        ocena.textContent = "Nieprawidłowa liczba!"
    }
     else if ( Number(point.value) >= 90 && Number(point.value) <= 100) {
        ocena.textContent = "Celująco!";
    } else if (Number(point.value) >= 75 && Number(point.value) <= 89) {
        ocena.textContent = "Bardzo dobrze!";
    } else if (Number(point.value) >= 50 && Number(point.value) <= 74) {
        ocena.textContent = "Dobrze!";
    } else {
        ocena.textContent = "Musisz poćwiczyć!"
    }

})

const password = document.querySelector("#password")
const checkPassword = document.querySelector("#check-Password")
const result = document.querySelector("#result")

checkPassword.addEventListener("click", function() {

    let results = password.value.length;

    if (results < 5) {
        result.textContent = "Hasło jest za krótkie!";
    } else if (results >= 5 && results <= 8) {
        result.textContent = "Średnie hasło";
    } else {
        result.textContent = "Silne hasło!";
    }


})