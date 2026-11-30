
"use strict";

/* =====================================================
   SIGAE WEB
   LABORATÓRIO DE ESTRUTURAS DE DADOS

   Demonstração independente:
   1. Tabela Hash com encadeamento.
   2. Heap Binária mínima.

   As operações são explicadas na própria página.
===================================================== */


/* =====================================================
   1. FUNÇÕES AUXILIARES
===================================================== */

// Evita que textos digitados sejam interpretados como HTML.
function escaparHTML(valor) {
    return String(valor).replace(/[&<>"']/g, caractere => {
        const substituicoes = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return substituicoes[caractere];
    });
}

// Exibe uma mensagem na área de resultado.
function mostrarResultado(id, mensagem) {
    document.getElementById(id).innerHTML = mensagem;
}

// Exibe uma explicação detalhada da operação.
function mostrarExplicacao(id, titulo, etapas) {
    const elemento = document.getElementById(id);

    elemento.innerHTML = `
        <p><strong>${escaparHTML(titulo)}</strong></p>
        ${etapas.map(etapa => `
            <p>• ${escaparHTML(etapa)}</p>
        `).join("")}
    `;
}


/* =====================================================
   2. TABELA HASH
===================================================== */

class TabelaHash {

    constructor(tamanho = 53) {
        this.tamanho = tamanho;

        // Cada posição recebe uma lista de pacientes.
        this.tabela = Array.from(
            { length: tamanho },
            () => []
        );
    }

    // Calcula a posição usando o ID do paciente.
    funcaoHash(id) {
        return Math.abs(Number(id)) % this.tamanho;
    }

    // Insere um paciente na tabela.
    inserir(paciente) {
        const posicao = this.funcaoHash(paciente.id);

        const lista = this.tabela[posicao];

        // Impede IDs duplicados.
        if (lista.some(item => item.id === paciente.id)) {
            return {
                sucesso: false,
                posicao
            };
        }

        const houveColisao = lista.length > 0;

        lista.push(paciente);

        return {
            sucesso: true,
            posicao,
            houveColisao,
            quantidadeAnterior: lista.length - 1
        };
    }

    // Procura um paciente pelo ID.
    buscar(id) {
        const posicao = this.funcaoHash(id);

        const lista = this.tabela[posicao];

        return {
            posicao,
            paciente: lista.find(
                item => item.id === Number(id)
            ) || null,
            quantidadeVerificada: lista.length
        };
    }

    // Mostra os dados armazenados.
    visualizar() {
        return this.tabela;
    }
}


// Criamos a tabela com o mesmo tamanho usado
// na implementação principal do SIGAE WEB.
const tabelaHash = new TabelaHash(53);


// Pacientes fictícios para demonstrar a estrutura.
// Os IDs 101, 154 e 207 geram a mesma posição,
// permitindo visualizar uma colisão.

const pacientesHash = [
    { id: 101, nome: "Ana Souza" },
    { id: 154, nome: "Carlos Lima" },
    { id: 207, nome: "Maria Oliveira" },
    { id: 305, nome: "Pedro Santos" },
    { id: 358, nome: "Julia Costa" }
];

pacientesHash.forEach(paciente => {
    tabelaHash.inserir(paciente);
});


// Desenha as posições da Tabela Hash na tela.
function desenharTabelaHash(posicaoDestaque = null) {

    const elemento = document.getElementById("visualHash");

    const tabela = tabelaHash.visualizar();

    elemento.innerHTML = `
        <div class="hash-tabela">

            ${tabela.map((lista, indice) => {

                const destaque = indice === posicaoDestaque
                    ? "destaque"
                    : "";

                return `
                    <div class="hash-celula ${destaque}">

                        <span class="hash-posicao">
                            Posição ${indice}
                        </span>

                        ${
                            lista.length > 0
                                ? lista.map(paciente => `
                                    <span class="hash-registro">
                                        ID ${paciente.id}<br>
                                        ${escaparHTML(paciente.nome)}
                                    </span>
                                `).join("")
                                : `<small>Vazia</small>`
                        }

                    </div>
                `;

            }).join("")}

        </div>
    `;
}


// Botão: buscar paciente.
document.getElementById("buscarHash")
    .addEventListener("click", function() {

        const campo = document.getElementById("hashId");

        const id = Number(campo.value);

        if (!campo.value.trim() || !Number.isSafeInteger(id) || id < 0) {

            mostrarResultado(
                "resultadoHash",
                "Informe um ID válido."
            );

            mostrarExplicacao(
                "explicacaoHash",
                "Busca não realizada",
                [
                    "O sistema precisa receber um ID numérico válido.",
                    "Digite um ID, como 101, para testar a busca."
                ]
            );

            return;
        }

        // Primeiro calculamos a posição.
        const posicao = tabelaHash.funcaoHash(id);

        // Depois procuramos o paciente naquela posição.
        const resultado = tabelaHash.buscar(id);

        desenharTabelaHash(posicao);

        if (resultado.paciente) {

            mostrarResultado(
                "resultadoHash",
                `Paciente encontrado: <strong>${escaparHTML(resultado.paciente.nome)}</strong> — ID ${id}.`
            );

            mostrarExplicacao(
                "explicacaoHash",
                "Paciente localizado com sucesso!",
                [
                    `O ID informado foi ${id}.`,
                    `A função Hash calculou: ${id} % 53 = ${posicao}.`,
                    `O sistema acessou diretamente a posição ${posicao}.`,
                    `Nessa posição havia ${resultado.quantidadeVerificada} registro(s) para conferir.`,
                    `O paciente ${resultado.paciente.nome} foi encontrado.`
                ]
            );

        } else {

            mostrarResultado(
                "resultadoHash",
                `Nenhum paciente com ID ${id} foi encontrado.`
            );

            mostrarExplicacao(
                "explicacaoHash",
                "Paciente não encontrado",
                [
                    `O ID informado foi ${id}.`,
                    `A função Hash calculou: ${id} % 53 = ${posicao}.`,
                    `O sistema acessou a posição ${posicao}.`,
                    `O sistema conferiu os registros dessa posição, mas não encontrou esse ID.`,
                    "Isso demonstra que a busca não precisa percorrer a tabela inteira."
                ]
            );
        }

    });


// Botão: visualizar toda a tabela.
document.getElementById("mostrarTabelaHash")
    .addEventListener("click", function() {

        desenharTabelaHash();

        mostrarResultado(
            "resultadoHash",
            "Tabela Hash exibida com suas 53 posições."
        );

        mostrarExplicacao(
            "explicacaoHash",
            "Visualização da Tabela Hash",
            [
                "A tabela possui 53 posições, numeradas de 0 até 52.",
                "Cada paciente é armazenado na posição calculada pela função Hash.",
                "Quando dois ou mais IDs chegam à mesma posição, ocorre uma colisão.",
                "Nesta implementação, as colisões são tratadas com encadeamento: cada posição possui uma lista de registros.",
                "Observe a posição 48: ela contém os IDs 101, 154 e 207."
            ]
        );

    });


// Mostra a tabela assim que a página abre.
desenharTabelaHash();


/* =====================================================
   3. HEAP BINÁRIA MÍNIMA
===================================================== */

class HeapBinaria {

    constructor() {
        this.itens = [];
    }

    // Compara dois pacientes.
    // Menor risco tem prioridade.
    // Empate: chegada mais antiga.
    // Novo empate: menor ID.
    comparar(a, b) {

        if (a.risco !== b.risco) {
            return a.risco - b.risco;
        }

        if (a.chegada !== b.chegada) {
            return a.chegada - b.chegada;
        }

        return a.id - b.id;
    }

    // Troca dois elementos de posição.
    trocar(indiceA, indiceB) {

        const temporario = this.itens[indiceA];

        this.itens[indiceA] = this.itens[indiceB];

        this.itens[indiceB] = temporario;
    }

    // Insere um paciente na Heap.
    inserir(paciente) {

        this.itens.push(paciente);

        let indice = this.itens.length - 1;

        const trocas = [];

        // Compara o novo elemento com seu pai.
        while (indice > 0) {

            const pai = Math.floor((indice - 1) / 2);

            if (
                this.comparar(
                    this.itens[indice],
                    this.itens[pai]
                ) < 0
            ) {

                const nomePai = this.itens[pai].nome;

                const nomeFilho = this.itens[indice].nome;

                this.trocar(indice, pai);

                trocas.push(
                    `${nomeFilho} subiu e trocou de posição com ${nomePai}.`
                );

                indice = pai;

            } else {

                break;
            }
        }

        return {
            trocas,
            posicaoFinal: indice
        };
    }

    // Retorna o paciente prioritário sem removê-lo.
    consultarPrioritario() {
        return this.itens.length > 0
            ? this.itens[0]
            : null;
    }

    // Remove o paciente prioritário.
    removerPrioritario() {

        if (this.itens.length === 0) {
            return null;
        }

        const removido = this.itens[0];

        const trocas = [];

        if (this.itens.length === 1) {

            this.itens.pop();

            return {
                paciente: removido,
                trocas
            };
        }

        // O último elemento ocupa a raiz.
        const ultimo = this.itens.pop();

        this.itens[0] = ultimo;

        let indice = 0;

        // Reorganiza a Heap de cima para baixo.
        while (true) {

            const esquerda = 2 * indice + 1;

            const direita = 2 * indice + 2;

            let menor = indice;

            if (
                esquerda < this.itens.length &&
                this.comparar(
                    this.itens[esquerda],
                    this.itens[menor]
                ) < 0
            ) {
                menor = esquerda;
            }

            if (
                direita < this.itens.length &&
                this.comparar(
                    this.itens[direita],
                    this.itens[menor]
                ) < 0
            ) {
                menor = direita;
            }

            if (menor === indice) {
                break;
            }

            const nomeAtual = this.itens[indice].nome;

            const nomeFilho = this.itens[menor].nome;

            this.trocar(indice, menor);

            trocas.push(
                `${nomeAtual} desceu e trocou de posição com ${nomeFilho}.`
            );

            indice = menor;
        }

        return {
            paciente: removido,
            trocas
        };
    }

    // Retorna uma cópia dos elementos.
    visualizar() {
        return [...this.itens];
    }

    get tamanho() {
        return this.itens.length;
    }
}


// Criamos a Heap da demonstração.
const heap = new HeapBinaria();


// Controle dos IDs e da ordem de chegada.
let proximoId = 1001;

let contadorChegada = 0;


// Traduz o nível de risco.
function nomeRisco(risco) {

    const classificacoes = {
        1: "Emergência",
        2: "Muito urgente",
        3: "Urgente",
        4: "Pouco urgente",
        5: "Não urgente"
    };

    return classificacoes[risco];
}


// Desenha a Heap como uma árvore.
function desenharHeap() {

    const elemento = document.getElementById("visualHeap");

    const pacientes = heap.visualizar();

    if (pacientes.length === 0) {

        elemento.innerHTML = `
            <div class="heap-vazia">
                A fila está vazia. Adicione um paciente para começar.
            </div>
        `;

        return;
    }

    let niveisHTML = "";

    let inicio = 0;

    let quantidade = 1;

    while (inicio < pacientes.length) {

        const nivel = pacientes.slice(
            inicio,
            inicio + quantidade
        );

        niveisHTML += `
            <div class="heap-nivel">

                ${nivel.map(paciente => {

                    const prioritario = paciente === pacientes[0]
                        ? "prioritario"
                        : "";

                    return `
                        <div class="heap-no ${prioritario}">

                            <strong>
                                ${escaparHTML(paciente.nome)}
                            </strong>

                            <small>
                                ID: ${paciente.id}
                            </small>

                            <small>
                                Risco: ${paciente.risco}
                            </small>

                        </div>
                    `;

                }).join("")}

            </div>
        `;

        inicio += quantidade;

        quantidade *= 2;
    }

    elemento.innerHTML = `
        <div class="heap-arvore">
            ${niveisHTML}
        </div>

        <p>
            <strong>Quantidade de pacientes:</strong>
            ${heap.tamanho}
        </p>

        <p>
            <strong>Raiz da Heap:</strong>
            ${escaparHTML(pacientes[0].nome)}
            — Risco ${pacientes[0].risco}
        </p>
    `;
}


// Botão: adicionar paciente.
document.getElementById("adicionarHeap")
    .addEventListener("click", function() {

        const campoNome = document.getElementById("nomePaciente");

        const campoRisco = document.getElementById("riscoPaciente");

        const nome = campoNome.value.trim();

        const risco = Number(campoRisco.value);

        if (!nome) {

            mostrarResultado(
                "resultadoHeap",
                "Digite o nome do paciente."
            );

            mostrarExplicacao(
                "explicacaoHeap",
                "Não foi possível inserir",
                [
                    "Todo paciente precisa ter um nome.",
                    "Preencha o campo e tente novamente."
                ]
            );

            campoNome.focus();

            return;
        }

        if (!Number.isInteger(risco) || risco < 1 || risco > 5) {

            mostrarResultado(
                "resultadoHeap",
                "Selecione um nível de risco válido."
            );

            return;
        }

        const paciente = {
            id: proximoId++,
            nome,
            risco,
            chegada: contadorChegada++
        };

        const resultado = heap.inserir(paciente);

        desenharHeap();

        mostrarResultado(
            "resultadoHeap",
            `Paciente ${escaparHTML(nome)} adicionado à fila com risco ${risco}.`
        );

        const etapas = [
            `O paciente ${nome} recebeu o ID ${paciente.id}.`,
            `Seu nível de risco é ${risco} (${nomeRisco(risco)}).`,
            "O novo paciente foi colocado inicialmente na última posição da Heap."
        ];

        if (resultado.trocas.length > 0) {

            etapas.push(
                "Como ele tinha prioridade sobre seu pai, começou a subir na árvore."
            );

            etapas.push(...resultado.trocas);

        } else {

            etapas.push(
                "Ele não precisou trocar de posição, pois seu pai já tinha prioridade."
            );
        }

        etapas.push(
            `Sua posição final na Heap é ${resultado.posicaoFinal}.`
        );

        etapas.push(
            "A raiz continua representando o paciente que deve ser chamado primeiro."
        );

        mostrarExplicacao(
            "explicacaoHeap",
            "Paciente inserido na Heap!",
            etapas
        );

        campoNome.value = "";

        campoNome.focus();

    });


// Botão: chamar o paciente prioritário.
document.getElementById("proximoHeap")
    .addEventListener("click", function() {

        if (heap.tamanho === 0) {

            mostrarResultado(
                "resultadoHeap",
                "Não existem pacientes na fila."
            );

            mostrarExplicacao(
                "explicacaoHeap",
                "Fila vazia",
                [
                    "A Heap não possui elementos.",
                    "Adicione pacientes antes de chamar o próximo."
                ]
            );

            return;
        }

        const resultado = heap.removerPrioritario();

        const paciente = resultado.paciente;

        desenharHeap();

        mostrarResultado(
            "resultadoHeap",
            `Paciente chamado: <strong>${escaparHTML(paciente.nome)}</strong> — risco ${paciente.risco}.`
        );

        const etapas = [
            `O paciente ${paciente.nome}, ID ${paciente.id}, estava na raiz da Heap.`,
            `Seu risco era ${paciente.risco} (${nomeRisco(paciente.risco)}).`,
            "A raiz contém o paciente com maior prioridade.",
            "Por isso, ele foi removido primeiro da fila."
        ];

        if (resultado.trocas.length > 0) {

            etapas.push(
                "O último elemento ocupou a raiz e a Heap precisou ser reorganizada."
            );

            etapas.push(...resultado.trocas);

        } else if (heap.tamanho > 0) {

            etapas.push(
                "O elemento que ocupou a raiz já respeitava a regra de prioridade."
            );

        } else {

            etapas.push(
                "A fila ficou vazia após a remoção."
            );
        }

        etapas.push(
            "A fila foi atualizada e está pronta para a próxima chamada."
        );

        mostrarExplicacao(
            "explicacaoHeap",
            "Paciente prioritário chamado!",
            etapas
        );

    });


// Botão: limpar a demonstração.
document.getElementById("limparHeap")
    .addEventListener("click", function() {

        heap.itens = [];

        proximoId = 1001;

        contadorChegada = 0;

        desenharHeap();

        mostrarResultado(
            "resultadoHeap",
            "Demonstração reiniciada. A fila está vazia."
        );

        mostrarExplicacao(
            "explicacaoHeap",
            "Heap reiniciada",
            [
                "Todos os pacientes da demonstração foram removidos.",
                "O próximo paciente começará com o ID 1001.",
                "A estrutura está pronta para receber novos pacientes."
            ]
        );

    });


// Estado inicial da Heap.
desenharHeap();

mostrarExplicacao(
    "explicacaoHeap",
    "Bem-vindo à demonstração da Heap Binária!",
    [
        "Adicione pacientes com diferentes níveis de risco.",
        "Observe como a árvore se reorganiza automaticamente.",
        "O menor número de risco tem prioridade.",
        "Em caso de empate, vale a chegada mais antiga e depois o menor ID."
    ]
);

