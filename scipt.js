// Estado da aplicação (Dados iniciais para o painel não iniciar vazio)
let dadosCulturas = [
    { id: 1, nome: "Soja Orgânica", irrigacao: "Gotejamento (Econômico)", agua: 12 },
    { id: 2, nome: "Tomate Hidropônico", irrigacao: "Manual", agua: 28 },
];

// Seleção de Elementos da Interface
const form = document.querySelector('#agrinho-form');
const tabelaCorpo = document.querySelector('#lista-culturas-corpo');
const inputBusca = document.querySelector('#busca-cultura');

// Elementos dos Cards de Métricas
const totalCulturasEl = document.querySelector('#total-culturas');
const mediaAguaEl = document.querySelector('#media-agua');
const totalAlertasEl = document.querySelector('#total-alertas');

/**
 * Atualiza os cards estatísticos superiores do painel
 */
function atualizarMetricas() {
    const total = dadosCulturas.length;
    totalCulturasEl.textContent = total;

    if (total === 0) {
        mediaAguaEl.textContent = "0 L/m²";
        totalAlertasEl.textContent = "0";
        return;
    }

    // Calcula a média de consumo de água usando reduce
    const somaAgua = dadosCulturas.reduce((acc, cultura) => acc + cultura.agua, 0);
    const media = (somaAgua / total).toFixed(1);
    mediaAguaEl.textContent = `${media} L/m²`;

    // Conta quantos sistemas gastam muita água (Alerta se consumo > 20)
    const alertas = dadosCulturas.filter(cultura => cultura.agua > 20).length;
    totalAlertasEl.textContent = alertas;
}

/**
 * Remove um elemento do estado e atualiza a tela
 */
function deletarCultura(id) {
    dadosCulturas = dadosCulturas.filter(cultura => cultura.id !== id);
    renderizarTabela();
}

/**
 * Constrói as linhas da tabela baseado nos dados atuais (com suporte a filtro)
 */
function renderizarTabela(filtro = "") {
    tabelaCorpo.innerHTML = "";

    // Filtra os dados de acordo com a digitação do usuário
    const dadosFiltrados = dadosCulturas.filter(cultura => 
        cultura.nome.toLowerCase().includes(filtro.toLowerCase())
    );

    dadosFiltrados.forEach(cultura => {
        const tr = document.createElement('tr');

        // Define a tag de status sustentável com base no consumo de água
        const statusClasse = cultura.agua <= 20 ? 'status-good' : 'status-warning';
        const statusTexto = cultura.agua <= 20 ? 'Sustentável' : 'Alto Consumo';

        tr.innerHTML = `
            <td><strong>${cultura.nome}</strong></td>
            <td>${cultura.irrigacao}</td>
            <td>${cultura.agua} L/m²</td>
            <td><span class="status-badge ${statusClasse}">${statusTexto}</span></td>
            <td>
                <button class="btn-delete" data-id="${cultura.id}">Excluir</button>
            </td>
        `;

        // Adiciona evento no botão de exclusão gerado
        tr.querySelector('.btn-delete').addEventListener('click', () => {
            deletarCultura(cultura.id);
        });

        tabelaCorpo.appendChild(tr);
    });

    atualizarMetricas();
}

/**
 * Captura e trata o envio do formulário de cadastro
 */
form.addEventListener('submit', (event) => {
    event.preventDefault();

    const nomeInput = document.querySelector('#nome-cultura');
    const irrigacaoSelect = document.querySelector('#status-irrigacao');
    const aguaInput = document.querySelector('#consumo-agua');

    // Cria o novo objeto baseado nas entradas do usuário
    const novaCultura = {
        id: Date.now(), // Gera um ID único simples baseado no milissegundo atual
        nome: nomeInput.value.trim(),
        irrigacao: irrigacaoSelect.value,
        agua: Number(aguaInput.value)
    };

    // Atualiza o estado
    dadosCulturas.push(novaCultura);
    
    // Reseta o formulário e atualiza a interface
    form.reset();
    renderizarTabela();
    nomeInput.focus();
});

/**
 * Escuta o campo de busca em tempo real (evento input)
 */
inputBusca.addEventListener('input', (event) => {
    renderizarTabela(event.target.value);
});

// Inicialização Primária da Tela ao carregar a página
renderizarTabela();