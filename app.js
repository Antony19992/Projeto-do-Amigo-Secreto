let amigos = [];
let sorteio = [];
let sorteios = [];

function adicionarAmigo() {
    let nome = document.getElementById("amigo").value;
    if (nome) {
        amigos.push(nome);
        document.getElementById("amigo").value = "";
        atualizarLista();
    }
}

function atualizarLista() {
    let lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";
    amigos.forEach((amigo, index) => {
        let li = document.createElement("li");
        li.textContent = amigo;
        lista.appendChild(li);
    });
}

function sortearAmigo() {
    if (amigos.length < 2) {
        alert("Adicione pelo menos dois amigos para sortear.");
        return;
    }

    let indices = Array.from({ length: amigos.length }, (_, i) => i);
    let sorteados = new Set();

    while (sorteados.size < amigos.length) {
        let index = Math.floor(Math.random() * indices.length);
        let sorteadoIndex = indices.splice(index, 1)[0];
        sorteios.push({ de: amigos[sorteados.size], para: amigos[sorteadoIndex] });
        sorteados.add(sorteadoIndex);
    }

    exibirSorteios();
}

function exibirSorteios() {
    let resultado = document.getElementById("resultado");
    resultado.innerHTML = "<h3>Resultados do Sorteio:</h3>";
    sorteios.forEach(sorteio => {
        let p = document.createElement("p");
        p.textContent = `${sorteio.de} tirou ${sorteio.para}`;
        resultado.appendChild(p);
    });
}