let itens = [];
let total = 0;

function adicionarItem() {
    const produto = document.getElementById("produto").value;
    const preco = parseFloat(document.getElementById("preco").value);
    const quantidade = parseFloat(document.getElementById("quantidade").value);
    const tipo = document.getElementById("tipo").value;

    if (!produto || isNaN(preco) || isNaN(quantidade)) {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    const subtotal = preco * quantidade;

    itens.push({ produto, preco, quantidade, tipo, subtotal });

    atualizarTabela();
    limparCampos();
}

function atualizarTabela() {
    const tbody = document.querySelector("#tabela tbody");
    tbody.innerHTML = "";
    total = 0;

    itens.forEach(item => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${item.produto}</td>
            <td>${item.preco.toFixed(2)}</td>
            <td>${item.quantidade}</td>
            <td>${item.tipo}</td>
            <td>${item.subtotal.toFixed(2)}</td>
        `;
        tbody.appendChild(tr);
        total += item.subtotal;
    });

    document.getElementById("total").innerText = `Total: R$ ${total.toFixed(2)}`;
}

function limparCampos() {
    document.getElementById("produto").value = "";
    document.getElementById("preco").value = "";
    document.getElementById("quantidade").value = "";
    document.getElementById("tipo").value = "unidade";
}

function imprimirLista() {
    window.print();
}
