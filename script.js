const DESCONTO_MINIMO = 0;
const DESCONTO_MAXIMO = 100;

function converterNumero(texto) {
    if (texto === null || texto.trim() === "") {
        return NaN;
    }
    const valorLimpo = texto.trim().replace(",", ".");
    return Number(valorLimpo);
}

function formatarMoeda(valor) {
    return "R$ " + valor.toFixed(2).replace(".", ",");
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
        rendimentoObtido: rendimentoObtido
    };
}

function calcularValorPorPessoa(totalDespesas, quantidadePessoas) {
    return totalDespesas / quantidadePessoas;
}

function executarCalculadoraDescontos() {
    const entradaPreco = prompt("Calculadora de Descontos\nInforme o preço original do produto (R$):");
    if (entradaPreco === null) {
        return;
    }

    const precoOriginal = converterNumero(entradaPreco);
    if (isNaN(precoOriginal) || precoOriginal <= 0) {
        alert("Preço inválido. Informe um valor numérico maior que zero.");
        return;
    }

    const entradaDesconto = prompt("Informe o percentual de desconto (%):");
    if (entradaDesconto === null) {
        return;
    }

    const percentualDesconto = converterNumero(entradaDesconto);
    if (isNaN(percentualDesconto) || percentualDesconto < DESCONTO_MINIMO || percentualDesconto > DESCONTO_MAXIMO) {
        alert("Percentual de desconto inválido. Informe um valor entre 0 e 100.");
        return;
    }

    const valorEconomizado = calcularValorEconomizado(precoOriginal, percentualDesconto);
    const precoFinal = calcularPrecoFinal(precoOriginal, percentualDesconto);

    alert(
        "Resultado - Calculadora de Descontos\n\n" +
        "Preço original: " + formatarMoeda(precoOriginal) + "\n" +
        "Desconto aplicado: " + percentualDesconto.toFixed(2).replace(".", ",") + "%\n" +
        "Valor economizado: " + formatarMoeda(valorEconomizado) + "\n" +
        "Preço final: " + formatarMoeda(precoFinal)
    );
}

function executarCalculadoraParcelas() {
    const entradaValor = prompt("Calculadora de Parcelas\nInforme o valor total da compra (R$):");
    if (entradaValor === null) {
        return;
    }

    const valorTotal = converterNumero(entradaValor);
    if (isNaN(valorTotal) || valorTotal <= 0) {
        alert("Valor total inválido. Informe um valor maior que zero.");
        return;
    }

    const entradaParcelas = prompt("Informe a quantidade de parcelas:");
    if (entradaParcelas === null) {
        return;
    }

    const quantidadeParcelas = Number(entradaParcelas.trim());
    if (isNaN(quantidadeParcelas) || quantidadeParcelas <= 0 || !Number.isInteger(quantidadeParcelas)) {
        alert("Quantidade de parcelas inválida. Informe um número inteiro maior que zero.");
        return;
    }

    const valorParcela = calcularValorParcela(valorTotal, quantidadeParcelas);

    alert(
        "Resultado - Calculadora de Parcelas\n\n" +
        "Valor total: " + formatarMoeda(valorTotal) + "\n" +
        "Quantidade de parcelas: " + quantidadeParcelas + "\n" +
        "Valor de cada parcela: " + formatarMoeda(valorParcela)
    );
}

function executarSimuladorInvestimentos() {
    const entradaInicial = prompt("Simulador de Investimentos\nInforme o valor inicial do investimento (R$):");
    if (entradaInicial === null) {
        return;
    }

    const valorInicial = converterNumero(entradaInicial);
    if (isNaN(valorInicial) || valorInicial < 0) {
        alert("Valor inicial inválido. Informe um número igual ou maior que zero.");
        return;
    }

    const entradaAporte = prompt("Informe o valor do aporte mensal (R$):");
    if (entradaAporte === null) {
        return;
    }

    const aporteMensal = converterNumero(entradaAporte);
    if (isNaN(aporteMensal) || aporteMensal < 0) {
        alert("Aporte mensal inválido. Informe um número igual ou maior que zero.");
        return;
    }

    if (valorInicial === 0 && aporteMensal === 0) {
        alert("Informe um valor inicial ou um aporte mensal maior que zero.");
        return;
    }

    const entradaTaxa = prompt("Informe a taxa de rendimento mensal (%):");
    if (entradaTaxa === null) {
        return;
    }

    const taxaMensal = converterNumero(entradaTaxa);
    if (isNaN(taxaMensal) || taxaMensal < 0) {
        alert("Taxa de rendimento inválida. Informe um valor igual ou maior que zero.");
        return;
    }

    const entradaMeses = prompt("Informe o período do investimento em meses:");
    if (entradaMeses === null) {
        return;
    }

    const periodoMeses = Number(entradaMeses.trim());
    if (isNaN(periodoMeses) || periodoMeses <= 0 || !Number.isInteger(periodoMeses)) {
        alert("Período inválido. Informe uma quantidade inteira de meses maior que zero.");
        return;
    }

    const resultado = simularInvestimento(valorInicial, aporteMensal, taxaMensal, periodoMeses);

    alert(
        "Resultado - Simulador de Investimentos\n\n" +
        "Saldo final: " + formatarMoeda(resultado.saldoFinal) + "\n" +
        "Total investido: " + formatarMoeda(resultado.totalInvestido) + "\n" +
        "Rendimento obtido: " + formatarMoeda(resultado.rendimentoObtido)
    );
}

function executarDivisorDespesas() {
    let totalDespesas = 0;
    let valorDespesa = 0;
    let quantidadeDespesas = 0;

    do {
        const entradaDespesa = prompt(
            "Divisor de Despesas\n" +
            "Informe o valor da despesa (R$) ou digite 0 para encerrar:"
        );

        if (entradaDespesa === null) {
            return;
        }

        valorDespesa = converterNumero(entradaDespesa);

        if (isNaN(valorDespesa) || valorDespesa < 0) {
            alert("Valor de despesa inválido. Informe um número positivo ou 0 para finalizar.");
        } else if (valorDespesa > 0) {
            totalDespesas = totalDespesas + valorDespesa;
            quantidadeDespesas = quantidadeDespesas + 1;
        }
    } while (valorDespesa !== 0);

    if (quantidadeDespesas === 0) {
        alert("Nenhuma despesa foi informada.");
        return;
    }

    const entradaPessoas = prompt("Informe a quantidade de pessoas para dividir a despesa:");
    if (entradaPessoas === null) {
        return;
    }

    const quantidadePessoas = Number(entradaPessoas.trim());
    if (isNaN(quantidadePessoas) || quantidadePessoas <= 0 || !Number.isInteger(quantidadePessoas)) {
        alert("Quantidade de pessoas inválida. Informe um número inteiro maior que zero.");
        return;
    }

    const valorPorPessoa = calcularValorPorPessoa(totalDespesas, quantidadePessoas);

    alert(
        "Resultado - Divisor de Despesas\n\n" +
        "Total das despesas: " + formatarMoeda(totalDespesas) + "\n" +
        "Quantidade de pessoas: " + quantidadePessoas + "\n" +
        "Valor por pessoa: " + formatarMoeda(valorPorPessoa)
    );
}

function iniciarCentral() {
    let opcao = "";

    do {
        const escolha = prompt(
            "Central de Utilidades\n\n" +
            "Escolha uma ferramenta:\n" +
            "1 - Calculadora de Descontos\n" +
            "2 - Calculadora de Parcelas\n" +
            "3 - Simulador de Investimentos\n" +
            "4 - Divisor de Despesas\n" +
            "0 - Sair"
        );

        if (escolha === null) {
            opcao = "0";
        } else {
            opcao = escolha.trim();
        }

        switch (opcao) {
            case "1":
                executarCalculadoraDescontos();
                break;
            case "2":
                executarCalculadoraParcelas();
                break;
            case "3":
                executarSimuladorInvestimentos();
                break;
            case "4":
                executarDivisorDespesas();
                break;
            case "0":
                break;
            default:
                alert("Opção inválida. Escolha um número de 0 a 4.");
                break;
        }
    } while (opcao !== "0");
}

iniciarCentral();
