function quadrado(n) {
    return n * n;
}

document.getElementById("btn").addEventListener("click", () => {
    console.log(quadrado(5));
});
