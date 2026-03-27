const inputPedido = document.getElementById("inputPedido");
const btnAdicionar = document.getElementById("btnAdicionar");
const listaPedidos = document.getElementById("listaPedidos");
const btnAtender = document.getElementById("btnAtender");
const pedidoAtual = document.getElementById("pedidoAtual");

let pedidos =[];

// caregando os dados do localStorage
const dados = localStorage.getItem("pedidos");
 console.log("dados" , dados)
    console.log("pedidos" , pedidos)

// se existir dados no localStorage
if(dados) {
    pedidos = JSON.parse(dados);
    console.log("dados" , dados)
    console.log("pedidos" , pedidos)
    renderizar(); // renderizar é mostrar na tela
}

function salvar() {
    localStorage.setItem("pedidos", JSON.stringify(pedidos));
}

// Mostrar na tela
function renderizar() {
    listaPedidos.innerHTML = "";

    pedidos.forEach((pedido, posicao) => {
        const li = document.createElement("li");
        li.innerText = pedido.texto;

        if(pedido.concluido){
            li.style.textDecoration = "line-through";
        }

        li.addEventListener("click", () => {
            li.style.textDecoration = "line-through";
        })

        // criar botão remover
        const btnRemover = document.createElement("button");
        btnRemover.innerText = "❌";

        btnRemover.addEventListener("click", () => {
            pedidos.splice(posicao, 1);
            salvar();
            renderizar();
        })

        li.appendChild(btnRemover);
        listaPedidos.appendChild(li);
    })
}


// criar a função adicionar pedido
btnAdicionar.addEventListener("click", () => {
    const textoDigitado = inputPedido.value;
    console.log(textoDigitado);

    if(textoDigitado === "") {
        alert("Digite um pedido!");
        return;
    }

    pedidos.push({
        texto: textoDigitado,
        concluido: false
    });

    salvar();
    renderizar();

    // console.log("pedidos");

    pedidoAtual.innerText = "Nenhum pedido sendo atendido";
    inputPedido.value = "";
})

// atender / maracr como concluido
btnAtender.addEventListener("click", () => {

    // encontrar o primeiro elemento que não está concluído
    const proximo = pedidos.find(pedido => pedido.concluido == false);

    // se não existir nada dentro do próximo
    if(!proximo) {
        pedidoAtual.innerText = "Todos os pedidos já foram atendidos";
        return;
    }

    // marcar como concluido
    proximo.concluido = true;

    pedidoAtual.innerText = "Atendido: " + proximo.texto;

    salvar();
    renderizar();
})