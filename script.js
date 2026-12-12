const DESCONTO_MINIMO = 0;
const DESCONTO_MAXIMO = 100;

const formatadorMoeda = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
});

let despesas = [
    { id: 1, descricao: "Almoço", valor: 80 },
    { id: 2, descricao: "Combustível", valor: 120 },
    { id: 3, descricao: "Mercado", valor: 100 }
];
let proximoIdDespesa = 4;
let ferramentaAtual = "descontos";

function converterNumero(texto) {
    if (typeof texto !== "string" || texto.trim() === "") {
        return NaN;
    }

    const limpo = texto.trim().replace(/\s/g, "");
    if (limpo.includes(",") && limpo.includes(".")) {
        return Number(limpo.replace(/\./g, "").replace(",", "."));
    }

    if (limpo.includes(",")) {
        return Number(limpo.replace(",", "."));
    }

    return Number(limpo);
}

function formatarMoeda(valor) {
    return formatadorMoeda.format(valor);
}

function formatarPercentual(valor) {
    return Number.isInteger(valor)
        ? String(valor)
        : valor.toFixed(2).replace(".", ",");
}

function exibirErro(elemento, mensagem) {
    if (mensagem === "") {
        elemento.textContent = "";
        elemento.classList.add("oculto");
    } else {
        elemento.textContent = mensagem;
        elemento.classList.remove("oculto");
    }
}

function calcularValorEconomizado(precoOriginal, percentualDesconto) {
    return precoOriginal * (percentualDesconto / 100);
}

function calcularPrecoFinal(precoOriginal, percentualDesconto) {
    const valorEconomizado = calcularValorEconomizado(precoOriginal, percentualDesconto);
    return precoOriginal - valorEconomizado;
}

function calcularValorParcela(valorTotal, quantidadeParcelas) {
    return valorTotal / quantidadeParcelas;
}

function simularInvestimento(valorInicial, aporteMensal, taxaMensal, periodoMeses) {
    let saldo = valorInicial;
    const taxaDecimal = taxaMensal / 100;

    for (let mes = 1; mes <= periodoMeses; mes++) {
        saldo = saldo + (saldo * taxaDecimal);
        saldo = saldo + aporteMensal;
    }

    const totalAportes = aporteMensal * periodoMeses;
    const totalInvestido = valorInicial + totalAportes;
    const rendimentoObtido = saldo - totalInvestido;

    return {
        saldoFinal: saldo,
        totalInvestido: totalInvestido,
        totalAportes: totalAportes,
        rendimentoObtido: rendimentoObtido
    };
}

function criarDespesa(descricao, valor) {
    return {
        id: proximoIdDespesa++,
        descricao: descricao.trim(),
        valor: valor
    };
}

function calcularTotalDespesas(listaDespesas) {
    let total = 0;

    for (let i = 0; i < listaDespesas.length; i++) {
        total = total + listaDespesas[i].valor;
    }

    return total;
}

function calcularValorPorPessoa(totalDespesas, quantidadePessoas) {
    return totalDespesas / quantidadePessoas;
}

const secaoInicio = document.getElementById("secao-inicio");
const secaoFerramentas = document.getElementById("secao-ferramentas");
const secaoSobre = document.getElementById("secao-sobre");
const botoesNav = document.querySelectorAll(".nav-link");
const botoesAbas = document.querySelectorAll(".aba-btn");
const botoesCartao = document.querySelectorAll(".btn-cartao");

const paineis = {
    descontos: document.getElementById("painel-descontos"),
    parcelas: document.getElementById("painel-parcelas"),
    investimentos: document.getElementById("painel-investimentos"),
    despesas: document.getElementById("painel-despesas")
};

function atualizarNavAtiva(secao) {
    for (let i = 0; i < botoesNav.length; i++) {
        if (botoesNav[i].dataset.secao === secao) {
            botoesNav[i].classList.add("ativo");
        } else {
            botoesNav[i].classList.remove("ativo");
        }
    }
}

function atualizarAbaAtiva(nomeFerramenta) {
    for (let i = 0; i < botoesAbas.length; i++) {
        if (botoesAbas[i].dataset.aba === nomeFerramenta) {
            botoesAbas[i].classList.add("ativa");
        } else {
            botoesAbas[i].classList.remove("ativa");
        }
    }
}

function mostrarSecao(secao) {
    secaoInicio.classList.add("oculto");
    secaoFerramentas.classList.add("oculto");
    secaoSobre.classList.add("oculto");

    switch (secao) {
        case "inicio":
            secaoInicio.classList.remove("oculto");
            atualizarNavAtiva("inicio");
            break;
        case "ferramentas":
            abrirFerramenta(ferramentaAtual);
            break;
        case "sobre":
            secaoSobre.classList.remove("oculto");
            atualizarNavAtiva("sobre");
            break;
        default:
            secaoInicio.classList.remove("oculto");
            atualizarNavAtiva("inicio");
            break;
    }
}

function abrirFerramenta(nomeFerramenta) {
    ferramentaAtual = nomeFerramenta;
    secaoInicio.classList.add("oculto");
    secaoSobre.classList.add("oculto");
    secaoFerramentas.classList.remove("oculto");

    const nomes = Object.keys(paineis);
    for (let i = 0; i < nomes.length; i++) {
        const chave = nomes[i];
        if (chave === nomeFerramenta) {
            paineis[chave].classList.remove("oculto");
        } else {
            paineis[chave].classList.add("oculto");
        }
    }

    atualizarNavAtiva("ferramentas");
    atualizarAbaAtiva(nomeFerramenta);
}

function processarDescontos(evento) {
    if (evento) {
        evento.preventDefault();
    }

    const precoOriginal = converterNumero(document.getElementById("preco-original").value);
    const percentualDesconto = converterNumero(document.getElementById("percentual-desconto").value);
    const elementoErro = document.getElementById("erro-descontos");

    if (isNaN(precoOriginal) || precoOriginal <= 0) {
        exibirErro(elementoErro, "Informe um preço original válido maior que zero.");
        return;
    }

    if (isNaN(percentualDesconto) || percentualDesconto < DESCONTO_MINIMO || percentualDesconto > DESCONTO_MAXIMO) {
        exibirErro(elementoErro, "Informe um percentual de desconto entre 0% e 100%.");
        return;
    }

    exibirErro(elementoErro, "");

    const valorEconomizado = calcularValorEconomizado(precoOriginal, percentualDesconto);
    const precoFinal = calcularPrecoFinal(precoOriginal, percentualDesconto);

    document.getElementById("res-preco-original").textContent = formatarMoeda(precoOriginal);
    document.getElementById("res-rotulo-desconto").textContent = "Desconto (" + formatarPercentual(percentualDesconto) + "%):";
    document.getElementById("res-valor-economizado").textContent = formatarMoeda(valorEconomizado);
    document.getElementById("res-preco-final").textContent = formatarMoeda(precoFinal);
}

function processarParcelas(evento) {
    if (evento) {
        evento.preventDefault();
    }

    const valorTotal = converterNumero(document.getElementById("valor-total").value);
    const quantidadeParcelas = Number(document.getElementById("qtd-parcelas").value);
    const elementoErro = document.getElementById("erro-parcelas");

    if (isNaN(valorTotal) || valorTotal <= 0) {
        exibirErro(elementoErro, "Informe um valor total da compra maior que zero.");
        return;
    }

    if (isNaN(quantidadeParcelas) || quantidadeParcelas <= 0 || !Number.isInteger(quantidadeParcelas)) {
        exibirErro(elementoErro, "Quantidade de parcelas inválida. Informe um número inteiro maior que zero.");
        return;
    }

    exibirErro(elementoErro, "");

    const valorParcela = calcularValorParcela(valorTotal, quantidadeParcelas);

    document.getElementById("res-parcelas-total").textContent = formatarMoeda(valorTotal);
    document.getElementById("res-parcelas-qtd").textContent = String(quantidadeParcelas);
    document.getElementById("res-valor-parcela").textContent = formatarMoeda(valorParcela);
}

function processarInvestimentos(evento) {
    if (evento) {
        evento.preventDefault();
    }

    const valorInicial = converterNumero(document.getElementById("valor-inicial").value);
    const aporteMensal = converterNumero(document.getElementById("aporte-mensal").value);
    const taxaMensal = converterNumero(document.getElementById("taxa-mensal").value);
    const periodoMeses = Number(document.getElementById("periodo-meses").value);
    const elementoErro = document.getElementById("erro-investimentos");

    if (isNaN(valorInicial) || valorInicial < 0) {
        exibirErro(elementoErro, "Informe um investimento inicial válido igual ou maior que zero.");
        return;
    }

    if (isNaN(aporteMensal) || aporteMensal < 0) {
        exibirErro(elementoErro, "Informe um aporte mensal válido igual ou maior que zero.");
        return;
    }

    if (valorInicial === 0 && aporteMensal === 0) {
        exibirErro(elementoErro, "Informe um investimento inicial ou um aporte mensal maior que zero.");
        return;
    }

    if (isNaN(taxaMensal) || taxaMensal < 0) {
        exibirErro(elementoErro, "Informe uma taxa de rendimento mensal válida igual ou maior que zero.");
        return;
    }

    if (isNaN(periodoMeses) || periodoMeses <= 0 || !Number.isInteger(periodoMeses)) {
        exibirErro(elementoErro, "Informe um período válido em número inteiro de meses maior que zero.");
        return;
    }

    exibirErro(elementoErro, "");

    const resultado = simularInvestimento(valorInicial, aporteMensal, taxaMensal, periodoMeses);

    document.getElementById("res-saldo-final").textContent = formatarMoeda(resultado.saldoFinal);
    document.getElementById("res-total-investido").textContent = formatarMoeda(resultado.totalInvestido);
    document.getElementById("res-rendimento").textContent = formatarMoeda(resultado.rendimentoObtido);

    document.getElementById("res-info-inicial").textContent =
        "Investimento inicial: " + formatarMoeda(valorInicial);
    document.getElementById("res-info-aportes").textContent =
        "Aportes (" + periodoMeses + (periodoMeses === 1 ? " mês): " : " meses): ") + formatarMoeda(resultado.totalAportes);
    document.getElementById("res-info-taxa").textContent =
        "Taxa de rendimento: " + taxaMensal.toFixed(2).replace(".", ",") + "% ao mês";
}

function renderizarDespesas() {
    const listaElemento = document.getElementById("lista-despesas");
    const detalhamentoElemento = document.getElementById("res-detalhamento-despesas");
    const elementoErro = document.getElementById("erro-despesas");
    const quantidadePessoas = Number(document.getElementById("qtd-pessoas").value);

    listaElemento.innerHTML = "";
    detalhamentoElemento.innerHTML = "";

    if (despesas.length === 0) {
        const itemVazio = document.createElement("li");
        itemVazio.className = "lista-vazia";
        itemVazio.textContent = "Nenhuma despesa adicionada até o momento.";
        listaElemento.appendChild(itemVazio);

        const detalheVazio = document.createElement("li");
        detalheVazio.textContent = "Nenhuma despesa cadastrada.";
        detalhamentoElemento.appendChild(detalheVazio);
    } else {
        for (let i = 0; i < despesas.length; i++) {
            const despesa = despesas[i];

            const li = document.createElement("li");
            li.className = "item-despesa";

            const textoDescricao = document.createElement("span");
            textoDescricao.textContent = despesa.descricao;

            const blocoAcoes = document.createElement("div");
            blocoAcoes.className = "item-despesa-acoes";

            const textoValor = document.createElement("strong");
            textoValor.textContent = formatarMoeda(despesa.valor);

            const botaoRemover = document.createElement("button");
            botaoRemover.type = "button";
            botaoRemover.className = "btn-remover";
            botaoRemover.textContent = "Remover";
            botaoRemover.addEventListener("click", function () {
                removerDespesa(despesa.id);
            });

            blocoAcoes.appendChild(textoValor);
            blocoAcoes.appendChild(botaoRemover);
            li.appendChild(textoDescricao);
            li.appendChild(blocoAcoes);
            listaElemento.appendChild(li);

            const liDetalhe = document.createElement("li");
            liDetalhe.textContent = despesa.descricao + ": " + formatarMoeda(despesa.valor);
            detalhamentoElemento.appendChild(liDetalhe);
        }
    }

    const total = calcularTotalDespesas(despesas);
    document.getElementById("res-despesas-total").textContent = formatarMoeda(total);

    if (isNaN(quantidadePessoas) || quantidadePessoas <= 0 || !Number.isInteger(quantidadePessoas)) {
        exibirErro(elementoErro, "Informe uma quantidade de pessoas válida maior que zero.");
        document.getElementById("res-despesas-pessoas").textContent = "-";
        document.getElementById("res-valor-pessoa").textContent = formatarMoeda(0);
        return;
    }

    exibirErro(elementoErro, "");

    const valorPorPessoa = calcularValorPorPessoa(total, quantidadePessoas);
    document.getElementById("res-despesas-pessoas").textContent = String(quantidadePessoas);
    document.getElementById("res-valor-pessoa").textContent = formatarMoeda(valorPorPessoa);
}

function adicionarDespesa(evento) {
    evento.preventDefault();

    const campoDescricao = document.getElementById("descricao-despesa");
    const campoValor = document.getElementById("valor-despesa");
    const elementoErro = document.getElementById("erro-despesas");

    const descricao = campoDescricao.value.trim();
    const valor = converterNumero(campoValor.value);

    if (descricao === "") {
        exibirErro(elementoErro, "Informe a descrição da despesa.");
        campoDescricao.focus();
        return;
    }

    if (isNaN(valor) || valor <= 0) {
        exibirErro(elementoErro, "Informe um valor de despesa válido maior que zero.");
        campoValor.focus();
        return;
    }

    exibirErro(elementoErro, "");
    despesas.push(criarDespesa(descricao, valor));

    campoDescricao.value = "";
    campoValor.value = "";
    campoDescricao.focus();

    renderizarDespesas();
}

function removerDespesa(idDespesa) {
    const listaAtualizada = [];

    for (let i = 0; i < despesas.length; i++) {
        if (despesas[i].id !== idDespesa) {
            listaAtualizada.push(despesas[i]);
        }
    }

    despesas = listaAtualizada;
    renderizarDespesas();
}

function processarDivisaoDespesas(evento) {
    evento.preventDefault();
    const elementoErro = document.getElementById("erro-despesas");

    if (despesas.length === 0) {
        exibirErro(elementoErro, "Adicione ao menos uma despesa para realizar a divisão.");
        return;
    }

    renderizarDespesas();
}

for (let i = 0; i < botoesNav.length; i++) {
    botoesNav[i].addEventListener("click", function () {
        mostrarSecao(botoesNav[i].dataset.secao);
    });
}

for (let i = 0; i < botoesCartao.length; i++) {
    botoesCartao[i].addEventListener("click", function () {
        abrirFerramenta(botoesCartao[i].dataset.abrir);
    });
}

for (let i = 0; i < botoesAbas.length; i++) {
    botoesAbas[i].addEventListener("click", function () {
        abrirFerramenta(botoesAbas[i].dataset.aba);
    });
}

document.getElementById("link-marca").addEventListener("click", function (evento) {
    evento.preventDefault();
    mostrarSecao("inicio");
});

document.getElementById("btn-voltar-inicio").addEventListener("click", function () {
    mostrarSecao("inicio");
});

document.getElementById("btn-sobre-ferramentas").addEventListener("click", function () {
    mostrarSecao("inicio");
});

document.getElementById("form-descontos").addEventListener("submit", processarDescontos);
document.getElementById("form-parcelas").addEventListener("submit", processarParcelas);
document.getElementById("form-investimentos").addEventListener("submit", processarInvestimentos);
document.getElementById("form-adicionar-despesa").addEventListener("submit", adicionarDespesa);
document.getElementById("form-dividir-despesas").addEventListener("submit", processarDivisaoDespesas);
document.getElementById("qtd-pessoas").addEventListener("input", renderizarDespesas);

processarDescontos();
processarParcelas();
processarInvestimentos();
renderizarDespesas();
