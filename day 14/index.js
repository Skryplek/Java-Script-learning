const cart = document.querySelector("#cart-button")
const product = document.querySelector("#products")
const cartProducts = document.querySelector("#cart-products")
const cartTotal = document.querySelector("#cart-total")

let all = [];

product.addEventListener("click", function(event) {
    if (event.target.tagName === "BUTTON") {
        let name = event.target.dataset.name
        let price = Number(event.target.dataset.price)

        all.push({
            nick: name,
            price: price
        })  
    }

    cartProducts.innerHTML = "";

    let suma = 0;
    
    all.forEach(function(item) {
        cartProducts.innerHTML += `
            <p>${item.nick} - ${item.price} zł</p>
        `
        suma += item.price
    })

    cartTotal.textContent = "Suma: " + suma + "zł";

})

