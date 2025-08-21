function poui() {
    let a = prompt("Qual o número?");
    if (a % 2 == 0) {
        console.log("O número é par: " + a);
    } else {
        console.log("O número é ímpar: " + a);
    }
}

document.getElementById("btn").addEventListener("click", poui);