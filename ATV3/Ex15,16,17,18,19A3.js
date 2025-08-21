function subs() {
    let hoje = new Date();
    let dias = ["Domingo", "Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado"];

    let resultado = `
        <p>Dia do mês: ${hoje.getDate()}</p>
        <p>Ano: ${hoje.getFullYear()}</p>
        <p>Data (pt-BR): ${hoje.toLocaleDateString('pt-BR')}</p>
        <p>Hora (pt-BR): ${hoje.toLocaleTimeString('pt-BR')}</p>
        <p>Dia da semana: ${dias[hoje.getDay()]}</p>
    `;

    document.getElementById("resultado").innerHTML = resultado;

    console.log("Dia do mês:", hoje.getDate());
    console.log("Ano:", hoje.getFullYear());
    console.log("Data (pt-BR):", hoje.toLocaleDateString('pt-BR'));
    console.log("Hora (pt-BR):", hoje.toLocaleTimeString('pt-BR'));
    console.log("Dia da semana:", dias[hoje.getDay()]);
}

document.getElementById("btn").addEventListener("click", subs);