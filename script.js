
// PRODUTOS DA LOJA

let produtos = [
    {
        id: 1,
        nome: " Panetone ",
        preco: 19.90,
        imagem: "./imagens/produto-1 JPG.webp",
   
    },
    {
        id: 2,
        nome: " Chester ",
        preco: 49.90,
        imagem: "./imagens/produto-2 JPG.webp",
       
    },
    {
        id: 3,
        nome: "Boné de Natal ",
        preco: 39.90,
        imagem: "./imagens/produto-3 JPG.jpg",
      
    },
    {
        id: 4,
        nome: "Álvore de Natal",
        preco: 109.90,
        imagem: "./imagens/produto-7 JPG.jpg",
      
    },
    {
        id: 5,
        nome: "Pisca-pisca LED 10 metros",
        preco: 59.90,
        imagem: "./imagens/produto-5 JPG.webp",
      
    }
   
];

// CARRINHO

let carrinho = [];

try {
    carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

    if (!Array.isArray(carrinho)) {
        carrinho = [];
    }
} catch (erro) {
    carrinho = [];
}

// ELEMENTOS DO HTML

const vitrine = document.querySelector("#vitrine");
const listaCarrinho = document.querySelector("#lista-carrinho");
const valorTotal = document.querySelector("#valor-total");
const contadorCarrinho = document.querySelector("#contador-carrinho");
const cartItemsLabel = document.querySelector("#cart-items-label");

const btnFinalizar = document.querySelector("#btn-finalizar");
const checkout = document.querySelector("#checkout");
const formCheckout = document.querySelector("#form-checkout");

const inputCep = document.querySelector("#input-cep");
const btnBuscarCep = document.querySelector("#btn-buscar-cep");
const cepFeedback = document.querySelector("#cep-feedback");

const resumoCheckout = document.querySelector("#resumo-checkout");
const checkoutTotal = document.querySelector("#checkout-total");
const mensagemSucesso = document.querySelector("#mensagem-sucesso");

// FORMATAR PREÇO

function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// MOSTRAR PRODUTOS NA TELA

function renderizarProdutos() {

    vitrine.innerHTML = "";

    produtos.forEach((produto) => {

        const card = document.createElement("article");
        card.className = "product-card";

        const imagem = document.createElement("img");

        imagem.className = "product-image";
        imagem.src = produto.imagem;
        imagem.alt = produto.nome;
        imagem.loading = "lazy";

        imagem.onerror = () => {
            imagem.alt = "Imagem de Natal não encontrada";
            imagem.src = "";
            imagem.style.display = "none";
            imagem.parentElement.textContent = "🎄 Adicione sua foto aqui";
        };

        const imagemWrap = document.createElement("div");
        imagemWrap.className = "product-image-wrap";

        const etiqueta = document.createElement("span");
        etiqueta.textContent = produto.etiqueta;

        const info = document.createElement("div");
        info.className = "product-info";

        const nome = document.createElement("h3");
        nome.textContent = produto.nome;

        const preco = document.createElement("strong");
        preco.className = "product-price";
        preco.textContent = formatarMoeda(produto.preco);

        const botao = document.createElement("button");
        botao.textContent = "Adicionar ao carrinho";

        botao.addEventListener("click", () => {
            adicionarAoCarrinho(produto.id);
        });

        imagemWrap.append(imagem, etiqueta);
        info.append(nome, preco, botao);
        card.append(imagemWrap, info);

        vitrine.appendChild(card);

    });
}

// SALVAR CARRINHO

function salvarCarrinho() {
    localStorage.setItem("carrinho", JSON.stringify(carrinho));
}

// ADICIONAR PRODUTO

function adicionarAoCarrinho(id) {

    const produto = produtos.find((item) => item.id === id);

    if (!produto) return;

    const existente = carrinho.find((item) => item.id === id);

    if (existente) {
        existente.quantidade += 1;
    } else {
        carrinho.push({
            ...produto,
            quantidade: 1
        });
    }

    salvarCarrinho();
    renderizarCarrinho();
}

// REMOVER PRODUTO

function removerDoCarrinho(id) {

    carrinho = carrinho.filter((item) => item.id !== id);

    salvarCarrinho();
    renderizarCarrinho();
}

// CALCULAR TOTAL

function calcularTotal() {

    return carrinho.reduce((total, item) => {
        return total + item.preco * item.quantidade;
    }, 0);

}

// MOSTRAR CARRINHO

function renderizarCarrinho() {

    listaCarrinho.innerHTML = "";

    const quantidade = carrinho.reduce((total, item) => {
        return total + item.quantidade;
    }, 0);

    contadorCarrinho.textContent = quantidade;

    cartItemsLabel.textContent =
        quantidade + (quantidade === 1 ? " item" : " itens");

    valorTotal.textContent = formatarMoeda(calcularTotal());

    btnFinalizar.disabled = carrinho.length === 0;

    if (carrinho.length === 0) {

        const vazio = document.createElement("p");

        vazio.textContent = "Seu carrinho está vazio.";

        listaCarrinho.appendChild(vazio);

        return;
    }

    carrinho.forEach((item) => {

        const linha = document.createElement("div");

        linha.className = "cart-item";

        const nome = document.createElement("strong");

        nome.textContent = `${item.nome} (${item.quantidade}x)`;

        const preco = document.createElement("small");

        preco.textContent = formatarMoeda(
            item.preco * item.quantidade
        );

        const remover = document.createElement("button");

        remover.className = "remove-button";
        remover.textContent = "Remover";

        remover.addEventListener("click", () => {
            removerDoCarrinho(item.id);
        });

        linha.append(nome, preco, remover);

        listaCarrinho.appendChild(linha);

    });

}

// ABRIR CHECKOUT

function abrirCheckout() {

    if (carrinho.length === 0) return;

    resumoCheckout.innerHTML = "";

    carrinho.forEach((item) => {

        const linha = document.createElement("div");

        linha.className = "summary-item";

        const nome = document.createElement("span");

        nome.textContent = `${item.nome} (${item.quantidade}x)`;

        const preco = document.createElement("strong");

        preco.textContent = formatarMoeda(
            item.preco * item.quantidade
        );

        linha.append(nome, preco);

        resumoCheckout.appendChild(linha);

    });

    checkoutTotal.textContent = formatarMoeda(calcularTotal());

    checkout.classList.remove("hidden");

    checkout.scrollIntoView({
        behavior: "smooth"
    });

}

// BUSCAR ENDEREÇO PELO CEP

async function buscarEndereco(cep) {

    const cepLimpo = cep.replace(/\D/g, "");

    cepFeedback.textContent = "";
    cepFeedback.className = "";

    if (!/^\d{8}$/.test(cepLimpo)) {

        cepFeedback.textContent = "Digite um CEP válido.";

        cepFeedback.classList.add("error");

        return;
    }

    btnBuscarCep.disabled = true;
    btnBuscarCep.textContent = "Buscando...";

    try {

        const resposta = await fetch(
            `https://viacep.com.br/ws/${cepLimpo}/json/`
        );

        if (!resposta.ok) {
            throw new Error("Erro ao consultar o CEP.");
        }

        const dados = await resposta.json();

        if (dados.erro) {

            cepFeedback.textContent = "CEP não encontrado.";

            cepFeedback.classList.add("error");

            return;
        }

        document.querySelector("#input-rua").value =
            dados.logradouro || "";

        document.querySelector("#input-bairro").value =
            dados.bairro || "";

        document.querySelector("#input-cidade").value =
            dados.localidade + " - " + dados.uf;

        cepFeedback.textContent = "Endereço encontrado!";

        cepFeedback.classList.add("success");

        document.querySelector("#input-numero").focus();

    } catch (erro) {

        cepFeedback.textContent = "Erro ao buscar o CEP.";

        cepFeedback.classList.add("error");

    } finally {

        btnBuscarCep.disabled = false;

        btnBuscarCep.textContent = "Buscar CEP";

    }

}

// CONFIRMAR PEDIDO

function confirmarPedido(event) {

    event.preventDefault();

    if (carrinho.length === 0) return;

    if (!formCheckout.reportValidity()) return;

    const rua = document.querySelector("#input-rua").value;

    const numero = document.querySelector("#input-numero").value;

    const cidade = document.querySelector("#input-cidade").value;

    const total = formatarMoeda(calcularTotal());

    mensagemSucesso.textContent =
        `🎉 Compra realizada com sucesso! 
        Seu pedido de ${total} será enviado para 
        ${rua}, ${numero} — ${cidade}. 
        Obrigado por comprar na Encanto de Natal!`;

    carrinho = [];

    localStorage.removeItem("carrinho");

    renderizarCarrinho();

    checkout.classList.add("hidden");

    formCheckout.reset();

    cepFeedback.textContent = "";

    mensagemSucesso.classList.remove("hidden");

    mensagemSucesso.scrollIntoView({
        behavior: "smooth"
    });

}

// EVENTOS DOS BOTÕES

btnFinalizar.addEventListener("click", abrirCheckout);

btnBuscarCep.addEventListener("click", () => {
    buscarEndereco(inputCep.value);
});

inputCep.addEventListener("input", () => {

    const numeros = inputCep.value
        .replace(/\D/g, "")
        .slice(0, 8);

    inputCep.value = numeros.length > 5
        ? numeros.slice(0, 5) + "-" + numeros.slice(5)
        : numeros;

});

formCheckout.addEventListener("submit", confirmarPedido);

// INICIAR PROJETO

document.querySelector("#ano-atual").textContent =
    new Date().getFullYear();

renderizarProdutos();

renderizarCarrinho();
