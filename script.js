console.log("NEXORA TECH STORE LOADED");

let buttons = document.querySelectorAll(".btn-primary");

buttons.forEach(button => {

button.addEventListener("click", () => {

alert("Product Added To Cart");

});

});