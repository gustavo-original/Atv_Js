function subs() {
    let a = "Substituição";
    let b = a.replace("Substituição", "Substituições");

   
    document.getElementById("resultado").textContent = b;


    console.log(b);
}

document.getElementById("btn").addEventListener("click", subs);