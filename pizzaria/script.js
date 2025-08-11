const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const toggleTheme = document.getElementById("toggleTheme");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});
toggleTheme.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    toggleTheme.textContent = document.body.classList.contains("dark") ? "☀️" : "🌑";
});

const carrinhoItens = document.getElementById("carrinho-itens");
const carrinhoTotal = document.getElementById("carrinho-total");
const finalizarPedido = document.getElementById("finalizar-pedido");
let carrinho = [];

function atualizarCarrinho() {
    carrinhoItens.innerHTML = "";
    let total = 0;

    carrinho.forEach((item, index) => {
        total += item.preco;
        const itemDiv = document.createElement("div");
        itemDiv.classList.add("carrinho-item");
        itemDiv.innerHTML = `
            <span>${item.nome} - R$ ${item.preco.toFixed(2).replace(".", ",")}</span>
            <button onclick="removerDoCarrinho(${index})">Remover</button>
        `;
        carrinhoItens.appendChild(itemDiv);
    });

    carrinhoTotal.textContent = `Total: R$ ${total.toFixed(2).replace(".", ",")}`;
    finalizarPedido.disabled = carrinho.length === 0;
}

function adicionarAoCarrinho(nome, preco) {
    carrinho.push({ nome, preco });
    atualizarCarrinho();
}

function removerDoCarrinho(index) {
    carrinho.splice(index, 1);
    atualizarCarrinho();
}

document.querySelectorAll(".add-carrinho").forEach(button => {
    button.addEventListener("click", () => {
        const nome = button.getAttribute("data-nome");
        const preco = parseFloat(button.getAttribute("data-preco"));
        adicionarAoCarrinho(nome, preco);
    });
});

finalizarPedido.addEventListener("click", () => {
    if (carrinho.length > 0) {
        alert("Pedido finalizado! Itens: " + carrinho.map(item => item.nome).join(", ") + ". Total: R$ " + carrinho.reduce((sum, item) => sum + item.preco, 0).toFixed(2).replace(".", ","));
        carrinho = [];
        atualizarCarrinho();
    }
});