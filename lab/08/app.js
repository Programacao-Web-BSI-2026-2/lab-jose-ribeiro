const CHAVE_STORAGE = "app_itens_v1"
const LIMITE = 100;
const LIMITE_DESCONTO = 150;
const PERCENTUAL_DESCONTO = 0.1;

let itens = carregarItensDaMemoria();

// Referências dos elementos do DOM
const inputNome = document.querySelector("#nome");
const inputPreco = document.querySelector("#preco");
const inputQuantidade = document.querySelector("#quantidade");
const btnAdicionar = document.querySelector("#btn-adicionar");
const btnDesfazer = document.querySelector("#btn-desfazer");
const btnLimpar = document.querySelector("#btn-limpar");

const mensagemEl = document.querySelector("#mensagem");
const qtdItensEl = document.querySelector("#qtd-itens");
const totalEl = document.querySelector("#total");
const saldoEl = document.querySelector("#saldo");
const descontoEl = document.querySelector("#desconto");
const statusEl = document.querySelector("#status-orcamento");
const listaEl = document.querySelector("#lista");

function atualizarTela(){
    listaEl.innerHTML = "";
    const valorTotalItens = calcularTotal();
    itens.forEach(adicionarItemALista)
    atualizarResumoNumerico(valorTotalItens);
    atualizarDesconto(valorTotalItens);
    salvarItensEmMemoria(itens)
}

function calcularSubtotal(item){
    return item.preco * item.quantidade;
}

function calcularTotal() {
    return itens.reduce((soma, item) => soma + calcularSubtotal(item), 0);
}

function adicionarItemALista(item){
    const li = document.createElement("li");
    li.textContent =
    item.nome +
    " (" + item.quantidade + "x R$ " + item.preco.toFixed(2) + ")" +
    " — Subtotal: R$ " + calcularSubtotal(item).toFixed(2);
    listaEl.appendChild(li);
}

function atualizarResumoNumerico(valorTotalItens){
    const saldo = LIMITE - valorTotalItens;
    qtdItensEl.textContent = itens.length;
    totalEl.textContent = "R$ " + valorTotalItens.toFixed(2);
    saldoEl.textContent = "R$ " + saldo.toFixed(2);
}

function atualizarDesconto(valorTotalItens){
    if (valorTotalItens > LIMITE_DESCONTO) {
        const totalComDesconto = valorTotalItens * (1 - PERCENTUAL_DESCONTO);
        descontoEl.textContent =
        "Desconto de 10% aplicado! Valor final: R$ " + totalComDesconto.toFixed(2);
      }else {
          descontoEl.textContent = "";
      }
}

function adicionarItem(){
    const nome = inputNome.value.trim();
    const preco = Number(inputPreco.value);
    const quantidade = Number(inputQuantidade.value);

    if (!validarInputs(nome, preco, quantidade)){
        return;
    }
    mensagemEl.textContent = "";

    itens.push({
        nome: nome,
        preco: preco,
        quantidade: quantidade,
    });


    // reiniciar inputs
    inputNome.value = "";
    inputPreco.value = "";
    inputQuantidade.value = "1";
    inputNome.focus();

    atualizarTela();

}
function validarInputs(nome, preco, quantidade){
    if (nome === "") {
        mensagemEl.textContent = "Informe o nome do item.";
        inputNome.focus();
        return false;
    }

    if (Number.isNaN(preco) || preco <= 0) {
        mensagemEl.textContent = "Informe um preço válido maior que zero.";
        inputPreco.focus();
        return false;
    }

    if (Number.isNaN(quantidade) || quantidade < 1) {
        mensagemEl.textContent = "A quantidade deve ser no mínimo 1.";
        inputQuantidade.focus();
        return false;
    }
    return true;
}
function desfazerUltimoItem(){
    if (itens.length === 0) {
        mensagemEl.textContent = "A lista já está vazia.";
        return;
    }

    mensagemEl.textContent = "";
    itens.pop();
    atualizarTela();
};

function limparLista(){
    itens = [];
    mensagemEl.textContent = "";
    atualizarTela();
}
function carregarItensDaMemoria() {
  try {
    const dadosSalvos = localStorage.getItem(CHAVE_STORAGE);
    if (!dadosSalvos) return [];

    const listaConvertida = JSON.parse(dadosSalvos);
    return Array.isArray(listaConvertida) ? listaConvertida : [];
  } catch (erro) {
    console.error("Erro ao carregar itens do localStorage:", erro);
    return [];
  }
}
function salvarItensEmMemoria(itens) {
  try {
    localStorage.setItem(CHAVE_STORAGE, JSON.stringify(itens));
  } catch (erro) {
    console.error("Erro ao salvar itens no localStorage:", erro);
  }
}

// ---------- Inicialização

btnAdicionar.addEventListener("click",adicionarItem);
btnDesfazer.addEventListener("click", desfazerUltimoItem);
btnLimpar.addEventListener("click", limparLista);
atualizarTela();