function clique(){
    alert ("Você clicou no botão");
    document.body.style.backgroundColor = "red";
}

function entrar(){
    alert ("Você está dentro da área do quadrado");

}

function ck(){
    alert ("Você clicou duas vezes");

}

function out(){
    alert ("Você saiu da área de risco");

}

function down(){
    alert ("Você está pressionando o botão");

}

function up(){
    alert ("Você soltou o botão");

}

function move(event){
    var x = event.clientX;
    var y = event.clientY;
    document.getElementById("move"). textContent = "A posição x "+x+" a posição y "+y;
}

function menu(){
    alert ("Você clicou com o botão direito");

}