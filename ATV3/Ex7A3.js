function nome() {
    let a = prompt("Qual é o seu nome?");
    console.log("Olá, " + a);
}

document.getElementById("btn").addEventListener("click", nome);