
let randomNumber = Math.floor(Math.random() * 100);

let input = document.getElementById("inp");
let button = document.getElementById("submit");
let hint = document.getElementById("hint");
let result = document.getElementById("result");

button.addEventListener("click", function () {
    let userNumber = Number(input.value);

    if (input.value === "") {
        result.textContent = " Please enter a number!";
        return;
    }else if (userNumber === randomNumber) {
        result.textContent = " m3leeksh ";
        hint.textContent = "";
    }
    else if (userNumber > randomNumber) {
        hint.textContent = " 3ali bzff n9es";
        result.textContent = " Try again";
    }
    else {
        hint.textContent = "zid fih";
        result.textContent = " Try again";
    }
});