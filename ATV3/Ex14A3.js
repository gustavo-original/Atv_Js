function raiz() {
    let resultado = Math.sqrt(25);
    document.getElementById("resultado").textContent = resultado;
    console.log(resultado);
}

document.getElementById("btn").addEventListener("click", raiz);