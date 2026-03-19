function calcularSimulacao() {
    const aporteTotal = parseFloat(document.getElementById('valorAporte').value);
    if (isNaN(aporteTotal) || aporteTotal <= 0) return;

    // Proporções baseadas na simulação real do trabalho (aprox. 20% cada)
    const acoes = [
        { ticker: 'ITUB4', precoIni: 37.44, precoFim: 40.60 },
        { ticker: 'VALE3', precoIni: 60.86, precoFim: 65.27 },
        { ticker: 'PETR4', precoIni: 29.75, precoFim: 32.70 },
        { ticker: 'MGLU3', precoIni: 8.91, precoFim: 9.59 },
        { ticker: 'WEGE3', precoIni: 37.33, precoFim: 44.44 }
    ];

    const tabela = document.getElementById('corpoTabela');
    tabela.innerHTML = '';
    let lucroTotal = 0;

    acoes.forEach(acao => {
        const investimentoSetor = aporteTotal / 5;
        const qtd = Math.floor(investimentoSetor / acao.precoIni);
        const valorFinal = qtd * acao.precoFim;
        const lucro = valorFinal - (qtd * acao.precoIni);
        lucroTotal += lucro;

        tabela.innerHTML += `
            <tr>
                <td>${acao.ticker}</td>
                <td>R$ ${investimentoSetor.toFixed(2)}</td>
                <td>${qtd}</td>
                <td>R$ ${valorFinal.toFixed(2)}</td>
                <td class="${lucro >= 0 ? 'verde' : 'vermelho'}">R$ ${lucro.toFixed(2)}</td>
            </tr>
        `;
    });

    document.getElementById('resumoTotal').innerText = `Lucro Estimado: R$ ${lucroTotal.toFixed(2)}`;
}