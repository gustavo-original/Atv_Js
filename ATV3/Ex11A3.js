function ret() {
    let a = "J S";
    let b = a.slice(0, 6); 


    document.getElementById("resultado").textContent = b;

  
    console.log(b);
}

document.getElementById("btn").addEventListener("click", ret);
