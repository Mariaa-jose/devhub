// =====================================
// QUIZ DEVHUB
// =====================================

const perguntas = [
    {
        pergunta: "Qual linguagem é utilizada para estruturar páginas web?",
        alternativas: ["CSS", "HTML", "Python", "SQL"],
        correta: 1,
        explicacao: "HTML é responsável pela estrutura dos conteúdos de uma página."
    },

    {
        pergunta: "Qual é a principal função do CSS?",
        alternativas: [
            "Armazenar informações",
            "Criar bancos de dados",
            "Estilizar páginas web",
            "Programar servidores"
        ],
        correta: 2,
        explicacao: "CSS controla cores, fontes, espaçamentos e layouts."
    },

    {
        pergunta: "Qual comando SQL consulta informações de uma tabela?",
        alternativas: ["DELETE", "INSERT", "UPDATE", "SELECT"],
        correta: 3,
        explicacao: "SELECT é utilizado para consultar dados armazenados."
    },

    {
        pergunta: "Qual linguagem permite adicionar interatividade a um site?",
        alternativas: ["JavaScript", "HTML", "SQL", "CSS"],
        correta: 0,
        explicacao: "JavaScript permite criar funcionalidades e interações."
    },

    {
        pergunta: "O que significa a sigla API?",
        alternativas: [
            "Aplicação de Programação Interna",
            "Interface de Programação de Aplicações",
            "Arquivo de Processamento Integrado",
            "Acesso de Programação Individual"
        ],
        correta: 1,
        explicacao: "API é uma interface que permite a comunicação entre sistemas."
    },

    {
        pergunta: "Qual é a função de um banco de dados?",
        alternativas: [
            "Editar imagens",
            "Criar animações",
            "Armazenar e organizar informações",
            "Estilizar páginas"
        ],
        correta: 2,
        explicacao: "Bancos de dados armazenam e organizam informações."
    },

    {
        pergunta: "Qual ferramenta é utilizada para controlar versões de código?",
        alternativas: ["Git", "HTML", "MySQL", "CSS"],
        correta: 0,
        explicacao: "Git permite acompanhar alterações e versões de projetos."
    },

    {
        pergunta: "O que é Frontend?",
        alternativas: [
            "Parte visual de um sistema",
            "Banco de dados",
            "Servidor de hospedagem",
            "Sistema operacional"
        ],
        correta: 0,
        explicacao: "Frontend é a parte com a qual o usuário interage."
    },

    {
        pergunta: "Qual comando SQL adiciona novos registros?",
        alternativas: ["SELECT", "INSERT", "DELETE", "DROP"],
        correta: 1,
        explicacao: "INSERT INTO adiciona novos registros em uma tabela."
    },

    {
        pergunta: "O que é Backend?",
        alternativas: [
            "A aparência de um site",
            "Um editor de imagens",
            "A parte responsável pela lógica e processamento",
            "Uma linguagem de marcação"
        ],
        correta: 2,
        explicacao: "Backend processa dados e executa regras do sistema."
    }
];

let perguntaAtual = 0;
let pontuacao = 0;
let respondeu = false;


// =====================================
// ABRIR E FECHAR QUIZ
// =====================================

function iniciarQuiz() {

    perguntaAtual = 0;
    pontuacao = 0;

    const modal = document.getElementById("quizModal");

    modal.classList.add("active");

    mostrarPergunta();
}


function fecharQuiz() {

    const modal = document.getElementById("quizModal");

    modal.classList.remove("active");
}


// =====================================
// MOSTRAR PERGUNTAS
// =====================================

function mostrarPergunta() {

    respondeu = false;

    const area = document.getElementById("quizArea");

    const pergunta = perguntas[perguntaAtual];

    area.innerHTML = `

        <span class="section-tag">
            QUESTÃO ${perguntaAtual + 1} DE ${perguntas.length}
        </span>

        <h3 class="quiz-question">
            ${pergunta.pergunta}
        </h3>

        <div class="quiz-options">

            ${pergunta.alternativas.map((alternativa, indice) => `

                <button
                    class="quiz-option"
                    onclick="verificarResposta(${indice})"
                >
                    ${String.fromCharCode(65 + indice)}. ${alternativa}
                </button>

            `).join("")}

        </div>

        <div id="feedback" class="quiz-feedback"></div>

        <div id="proximo"></div>

    `;
}


// =====================================
// VERIFICAR RESPOSTA
// =====================================

function verificarResposta(indice) {

    if (respondeu) return;

    respondeu = true;

    const pergunta = perguntas[perguntaAtual];

    const alternativas = document.querySelectorAll(".quiz-option");

    const feedback = document.getElementById("feedback");

    const proximo = document.getElementById("proximo");


    if (indice === pergunta.correta) {

        pontuacao++;

        alternativas[indice].classList.add("correct");

        feedback.innerHTML =
            "✓ Resposta correta! " + pergunta.explicacao;

    } else {

        alternativas[indice].classList.add("wrong");

        alternativas[pergunta.correta].classList.add("correct");

        feedback.innerHTML =
            "✗ Resposta incorreta. " + pergunta.explicacao;

    }


    alternativas.forEach(botao => {

        botao.disabled = true;

    });


    if (perguntaAtual < perguntas.length - 1) {

        proximo.innerHTML = `

            <button class="btn-primary" onclick="proximaPergunta()">
                Próxima questão →
            </button>

        `;

    } else {

        proximo.innerHTML = `

            <button class="btn-primary" onclick="mostrarResultado()">
                Ver resultado →
            </button>

        `;

    }

}


// =====================================
// PRÓXIMA PERGUNTA
// =====================================

function proximaPergunta() {

    perguntaAtual++;

    mostrarPergunta();

}


// =====================================
// RESULTADO FINAL
// =====================================

function mostrarResultado() {

    const area = document.getElementById("quizArea");

    localStorage.setItem("devhubQuizScore", pontuacao);
atualizarProgresso();

    const porcentagem = Math.round(
        (pontuacao / perguntas.length) * 100
    );

    let mensagem = "";

    if (pontuacao >= 9) {

        mensagem = "Excelente! Você domina muito bem os conceitos!";

    } else if (pontuacao >= 7) {

        mensagem = "Muito bem! Você está no caminho certo!";

    } else if (pontuacao >= 5) {

        mensagem = "Bom trabalho! Continue praticando!";

    } else {

        mensagem = "Continue estudando! Cada tentativa é aprendizado.";

    }


    area.innerHTML = `

        <span class="section-tag">
            RESULTADO FINAL
        </span>

        <h2>Seu desempenho</h2>

        <div style="
            font-size: 55px;
            font-weight: 800;
            color: #25c8f5;
            margin: 20px 0;
        ">
            ${pontuacao}/${perguntas.length}
        </div>

        <h3>${porcentagem}% de aproveitamento</h3>

        <p style="margin-top: 15px;">
            ${mensagem}
        </p>

        <button
            class="btn-primary"
            onclick="iniciarQuiz()"
        >
            Refazer quiz ↻
        </button>

        <button
            class="btn-secondary"
            onclick="fecharQuiz()"
        >
            Fechar
        </button>

    `;

}


// =====================================
// FECHAR MODAL AO CLICAR FORA
// =====================================

document.getElementById("quizModal").addEventListener("click", function(event) {

    if (event.target === this) {

        fecharQuiz();

    }

});


// =====================================
// MENSAGEM NO CONSOLE
// =====================================

console.log("DevHub iniciado com sucesso!");

// =====================================
// PESQUISA DO DEVHUB
// =====================================

const campoPesquisa = document.getElementById("searchInput");

const elementosPesquisaveis = document.querySelectorAll(
    ".course-card, .challenge-card, .glossary-card, .project-card"
);

campoPesquisa.addEventListener("input", function() {

    const pesquisa = campoPesquisa.value
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();

    elementosPesquisaveis.forEach(function(elemento) {

        const conteudo = elemento.textContent
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "");

        if (conteudo.includes(pesquisa)) {
            elemento.style.display = "";
        } else {
            elemento.style.display = "none";
        }

    });

});


// =====================================
// MEU PROGRESSO
// =====================================

const cursosConcluidos = JSON.parse(
    localStorage.getItem("devhubCursos") || "[]"
);

function concluirCurso(curso) {

    const indice = cursosConcluidos.indexOf(curso);

    if (indice === -1) {
        cursosConcluidos.push(curso);
    } else {
        cursosConcluidos.splice(indice, 1);
    }

    localStorage.setItem(
        "devhubCursos",
        JSON.stringify(cursosConcluidos)
    );

    atualizarProgresso();
}


// =====================================
// ATUALIZAR PAINEL
// =====================================

function atualizarProgresso() {

    const totalCursos = 5;

    const quizRealizado =
        localStorage.getItem("devhubQuizScore") !== null;

    const cursos = cursosConcluidos.length;

    const atividades = cursos + (quizRealizado ? 1 : 0);

    const totalAtividades = totalCursos + 1;

    const porcentagem = Math.round(
        (atividades / totalAtividades) * 100
    );

    document.getElementById("progressPercent").textContent =
        porcentagem + "%";

    document.getElementById("progressFill").style.width =
        porcentagem + "%";

    document.getElementById("coursesDone").textContent =
        cursos + "/5";

    document.getElementById("activitiesDone").textContent =
        atividades;

    const pontuacaoSalva =
        localStorage.getItem("devhubQuizScore");

    document.getElementById("quizScore").textContent =
        pontuacaoSalva === null ? "0/10" : pontuacaoSalva + "/10";


    const mensagem = document.getElementById("progressMessage");

    if (porcentagem === 100) {
        mensagem.textContent =
            "Parabéns! Você concluiu todas as atividades!";
    } else if (porcentagem >= 50) {
        mensagem.textContent =
            "Muito bem! Você está avançando nos seus estudos!";
    } else if (porcentagem > 0) {
        mensagem.textContent =
            "Continue estudando. Cada etapa conta!";
    } else {
        mensagem.textContent =
            "Comece seus estudos e registre suas conquistas!";
    }


    const nomes = [
        "html",
        "css",
        "javascript",
        "python",
        "sql"
    ];

    nomes.forEach(function(nome) {

        const botao = document.getElementById("btn-" + nome);

        const concluido = cursosConcluidos.includes(nome);

        botao.textContent = concluido
            ? "✓ Concluído"
            : "Concluir";

        botao.classList.toggle("completed", concluido);

    });

}


// =====================================
// CARREGAR PROGRESSO SALVO
// =====================================

atualizarProgresso();

// EDITOR DE CÓDIGO

function executarCodigo() {
    const html = document.getElementById("codigoHTML").value;
    const css = document.getElementById("codigoCSS").value;
    const javascript = document.getElementById("codigoJS").value;

    const resultado = document.getElementById("resultadoCodigo");

    const codigoCompleto = `
        <!DOCTYPE html>
        <html lang="pt-BR">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">

            <style>
                ${css}
            </style>
        </head>

        <body>
            ${html}

            <script>
                ${javascript}
            <\/script>
        </body>
        </html>
    `;

    resultado.srcdoc = codigoCompleto;
}

// Executar um exemplo automaticamente ao abrir a página
executarCodigo();

// PERFIL DO ESTUDANTE

function editarPerfil() {
    const nomeAtual = localStorage.getItem("devhubNome") || "Estudante Dev";

    const novoNome = prompt("Digite seu nome:", nomeAtual);

    if (novoNome !== null && novoNome.trim() !== "") {
        localStorage.setItem("devhubNome", novoNome.trim());
        atualizarPerfil();
    }
}

function atualizarPerfil() {

    const nome = localStorage.getItem("devhubNome") || "Estudante Dev";

    const cursos = JSON.parse(
        localStorage.getItem("devhubCursos") || "[]"
    );

    const pontuacao = localStorage.getItem("devhubQuizScore");

    const quantidadeCursos = cursos.length;
    const quizRealizado = pontuacao !== null;

    const atividades = quantidadeCursos + (quizRealizado ? 1 : 0);
    const progresso = Math.round((atividades / 6) * 100);

    // NOME
    document.getElementById("profileName").textContent = nome;
    document.getElementById("profileDetailName").textContent = nome;

    // ESTATÍSTICAS
    document.getElementById("profileCourses").textContent = quantidadeCursos;
    document.getElementById("profileQuiz").textContent =
        quizRealizado ? pontuacao + "/10" : "0/10";

    document.getElementById("profileProgress").textContent = progresso + "%";
    document.getElementById("profileActivities").textContent = atividades;

    // NÍVEL
    const nivel = document.getElementById("profileLevel");

    if (quantidadeCursos === 5) {
        nivel.textContent = "Nível Avançado";
    } else if (quantidadeCursos >= 3) {
        nivel.textContent = "Nível Intermediário";
    } else {
        nivel.textContent = "Nível Iniciante";
    }

    // BARRA DE EVOLUÇÃO
    document.getElementById("profileEvolutionPercent").textContent =
        progresso + "%";

    document.getElementById("profileEvolutionBar").style.width =
        progresso + "%";

    // MENSAGEM
    const mensagem = document.getElementById("profileEvolutionMessage");

    if (progresso === 100) {
        mensagem.textContent = "Parabéns! Você concluiu todas as atividades!";
    } else if (progresso >= 50) {
        mensagem.textContent = "Excelente! Você está avançando nos estudos!";
    } else if (progresso > 0) {
        mensagem.textContent = "Continue aprendendo. Você está no caminho certo!";
    } else {
        mensagem.textContent = "Comece seus estudos e registre suas conquistas!";
    }

    // CONQUISTAS
    document.getElementById("achievementFirst")
        .classList.toggle("unlocked", quantidadeCursos >= 1);

    document.getElementById("achievementQuiz")
        .classList.toggle("unlocked", quizRealizado);

    document.getElementById("achievementFive")
        .classList.toggle("unlocked", quantidadeCursos === 5);
}

atualizarPerfil();

// RANKING DO ESTUDANTE

function atualizarRanking() {

    const cursos = JSON.parse(
        localStorage.getItem("devhubCursos") || "[]"
    );

    const pontuacaoQuiz = Number(
        localStorage.getItem("devhubQuizScore") || 0
    );

    // Pontuação demonstrativa:
    // 100 pontos por curso e 10 por acerto no quiz.
    const meusPontos = (cursos.length * 100) + (pontuacaoQuiz * 10);

    const estudantes = [
        { nome: "Lucas Oliveira", pontos: 980 },
        { nome: "Mariana Costa", pontos: 850 },
        { nome: "Pedro Henrique", pontos: 790 },
        { nome: "Juliana Santos", pontos: 650 },
        { nome: "Gabriel Lima", pontos: 520 }
    ];

    const nomeUsuario =
        localStorage.getItem("devhubNome") || "Estudante Dev";

    // Adiciona o estudante à classificação
    const ranking = estudantes.filter(
        estudante => estudante.nome !== nomeUsuario
    );

    ranking.push({
        nome: nomeUsuario,
        pontos: meusPontos,
        usuario: true
    });

    // Organiza do maior para o menor
    ranking.sort((a, b) => b.pontos - a.pontos);

    const posicao = ranking.findIndex(
        estudante => estudante.usuario
    ) + 1;

    document.getElementById("myRankingPosition").textContent =
        posicao + "º lugar";

}

atualizarRanking();


// FLASHCARDS

const flashcards = {
    html: [
        {
            pergunta: "O que significa HTML?",
            resposta: "HyperText Markup Language. É a linguagem de marcação usada para estruturar páginas web."
        },
        {
            pergunta: "Qual tag cria um título principal?",
            resposta: "A tag <h1> cria o título principal de uma página."
        },
        {
            pergunta: "Qual tag cria um link?",
            resposta: "A tag <a> cria links para outras páginas ou endereços."
        },
        {
            pergunta: "Para que serve a tag <img>?",
            resposta: "É utilizada para inserir imagens em uma página."
        },
        {
            pergunta: "Qual tag cria um parágrafo?",
            resposta: "A tag <p> é utilizada para criar parágrafos."
        }
    ],

    css: [
        {
            pergunta: "O que significa CSS?",
            resposta: "Cascading Style Sheets. É utilizado para estilizar páginas web."
        },
        {
            pergunta: "Qual propriedade altera a cor do texto?",
            resposta: "A propriedade color."
        },
        {
            pergunta: "Para que serve o display: flex?",
            resposta: "Organiza elementos em layouts flexíveis."
        },
        {
            pergunta: "Qual propriedade altera o tamanho da fonte?",
            resposta: "A propriedade font-size."
        },
        {
            pergunta: "Para que serve o border-radius?",
            resposta: "Para arredondar os cantos de um elemento."
        }
    ],

    javascript: [
        {
            pergunta: "Para que serve o JavaScript?",
            resposta: "Para adicionar interatividade e funcionalidades às páginas web."
        },
        {
            pergunta: "Como declarar uma variável?",
            resposta: "Utilizando let, const ou var."
        },
        {
            pergunta: "Para que serve o console.log()?",
            resposta: "Para exibir informações no console."
        },
        {
            pergunta: "O que é uma função?",
            resposta: "É um bloco de código criado para executar uma tarefa."
        },
        {
            pergunta: "O que significa DOM?",
            resposta: "Document Object Model, representação da estrutura HTML da página."
        }
    ],

    sql: [
        {
            pergunta: "O que significa SQL?",
            resposta: "Structured Query Language, linguagem usada para trabalhar com bancos de dados."
        },
        {
            pergunta: "Para que serve SELECT?",
            resposta: "Para consultar e buscar dados em uma tabela."
        },
        {
            pergunta: "Para que serve INSERT?",
            resposta: "Para inserir novos registros em uma tabela."
        },
        {
            pergunta: "O que faz o comando DELETE?",
            resposta: "Remove registros de uma tabela."
        },
        {
            pergunta: "Para que serve WHERE?",
            resposta: "Para filtrar registros de acordo com uma condição."
        }
    ]
};

let categoriaAtual = "html";
let indiceFlashcard = 0;

function atualizarFlashcard() {
    const lista = flashcards[categoriaAtual];
    const atual = lista[indiceFlashcard];

    document.getElementById("flashcard").classList.remove("flipped");

    document.getElementById("flashcardCategory").textContent =
        categoriaAtual.toUpperCase();

    document.getElementById("flashcardQuestion").textContent =
        atual.pergunta;

    document.getElementById("flashcardAnswer").textContent =
        atual.resposta;

    document.getElementById("flashcardCounter").textContent =
        `${indiceFlashcard + 1} / ${lista.length}`;

    document.getElementById("flashcardProgress").style.width =
        `${((indiceFlashcard + 1) / lista.length) * 100}%`;

    document.getElementById("flashcardMessage").textContent =
        indiceFlashcard === lista.length - 1
        ? "Último cartão desta categoria!"
        : "Continue revisando seus conhecimentos!";
}

function virarFlashcard() {
    document.getElementById("flashcard").classList.toggle("flipped");
}

function proximoFlashcard() {
    const lista = flashcards[categoriaAtual];

    indiceFlashcard = (indiceFlashcard + 1) % lista.length;

    atualizarFlashcard();
}

function flashcardAnterior() {
    const lista = flashcards[categoriaAtual];

    indiceFlashcard =
        (indiceFlashcard - 1 + lista.length) % lista.length;

    atualizarFlashcard();
}

function selecionarCategoria(categoria, botao) {
    categoriaAtual = categoria;
    indiceFlashcard = 0;

    document.querySelectorAll(".category-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    botao.classList.add("active");

    atualizarFlashcard();
}

atualizarFlashcard();


/* =====================================
   DESAFIO DO DIA - DEVHUB
===================================== */

const questoesDesafio = [
    {
        materia: "HTML",
        dificuldade: "FÁCIL",
        pergunta: "O que significa HTML?",
        alternativas: [
            "Hyper Text Markup Language",
            "Home Tool Markup Language",
            "Hyperlinks Text Management",
            "High Technology Modern Language"
        ],
        correta: 0,
        explicacao: "HTML significa Hyper Text Markup Language."
    },
    {
        materia: "HTML",
        dificuldade: "FÁCIL",
        pergunta: "Qual tag cria o título principal?",
        alternativas: ["<p>", "<h1>", "<title>", "<header>"],
        correta: 1,
        explicacao: "A tag h1 representa o título principal."
    },
    {
        materia: "HTML",
        dificuldade: "FÁCIL",
        pergunta: "Qual atributo indica o destino de um link?",
        alternativas: ["src", "alt", "href", "class"],
        correta: 2,
        explicacao: "O atributo href indica o endereço do link."
    },
    {
        materia: "CSS",
        dificuldade: "FÁCIL",
        pergunta: "Para que serve o CSS?",
        alternativas: [
            "Criar bancos de dados",
            "Estilizar páginas web",
            "Armazenar informações",
            "Executar consultas SQL"
        ],
        correta: 1,
        explicacao: "CSS controla a aparência das páginas."
    },
    {
        materia: "CSS",
        dificuldade: "FÁCIL",
        pergunta: "Qual propriedade altera a cor do texto?",
        alternativas: ["background", "font-size", "color", "display"],
        correta: 2,
        explicacao: "A propriedade color define a cor do texto."
    },
    {
        materia: "CSS",
        dificuldade: "MÉDIO",
        pergunta: "Para que serve display: flex?",
        alternativas: [
            "Organizar elementos em um layout flexível",
            "Alterar o idioma",
            "Criar uma tabela SQL",
            "Adicionar imagens"
        ],
        correta: 0,
        explicacao: "Flexbox facilita o alinhamento dos elementos."
    },
    {
        materia: "JavaScript",
        dificuldade: "FÁCIL",
        pergunta: "Qual palavra-chave declara uma variável que pode mudar?",
        alternativas: ["const", "let", "function", "return"],
        correta: 1,
        explicacao: "let declara variáveis que podem receber novos valores."
    },
    {
        materia: "JavaScript",
        dificuldade: "FÁCIL",
        pergunta: "Qual comando mostra informações no console?",
        alternativas: ["print()", "write()", "console.log()", "show()"],
        correta: 2,
        explicacao: "console.log() exibe informações no console."
    },
    {
        materia: "JavaScript",
        dificuldade: "MÉDIO",
        pergunta: "Qual palavra-chave é usada para criar uma função?",
        alternativas: ["create", "function", "method", "var"],
        correta: 1,
        explicacao: "function permite declarar uma função."
    },
    {
        materia: "Python",
        dificuldade: "FÁCIL",
        pergunta: "Qual comando exibe uma informação na tela?",
        alternativas: ["show()", "display()", "print()", "write()"],
        correta: 2,
        explicacao: "print() exibe informações na saída do programa."
    },
    {
        materia: "Python",
        dificuldade: "FÁCIL",
        pergunta: "Qual símbolo representa a multiplicação?",
        alternativas: ["+", "*", "/", "%"],
        correta: 1,
        explicacao: "O símbolo * representa a multiplicação."
    },
    {
        materia: "Python",
        dificuldade: "MÉDIO",
        pergunta: "Qual estrutura é usada para repetir comandos?",
        alternativas: ["if", "def", "for", "return"],
        correta: 2,
        explicacao: "O for permite repetir comandos."
    },
    {
        materia: "SQL",
        dificuldade: "FÁCIL",
        pergunta: "Qual comando consulta dados em uma tabela?",
        alternativas: ["DELETE", "SELECT", "UPDATE", "INSERT"],
        correta: 1,
        explicacao: "SELECT consulta dados de uma tabela."
    },
    {
        materia: "SQL",
        dificuldade: "FÁCIL",
        pergunta: "Qual comando insere registros em uma tabela?",
        alternativas: ["SELECT", "UPDATE", "INSERT", "DROP"],
        correta: 2,
        explicacao: "INSERT INTO adiciona novos registros."
    },
    {
        materia: "SQL",
        dificuldade: "MÉDIO",
        pergunta: "Para que serve a cláusula WHERE?",
        alternativas: [
            "Excluir todo o banco",
            "Filtrar registros por uma condição",
            "Criar uma tabela",
            "Ordenar resultados"
        ],
        correta: 1,
        explicacao: "WHERE filtra registros de acordo com uma condição."
    }
];

let indiceQuestaoDesafio = 0;
let acertosDesafio = 0;
let errosDesafio = 0;
let respondeuDesafio = false;

// DATA ATUAL
function dataAtualDesafio() {
    const hoje = new Date();

    const ano = hoje.getFullYear();
    const mes = String(hoje.getMonth() + 1).padStart(2, "0");
    const dia = String(hoje.getDate()).padStart(2, "0");

    return `${ano}-${mes}-${dia}`;
}

// INICIAR DESAFIO
function carregarDesafio() {
    const salvo = JSON.parse(
        localStorage.getItem("devhubDesafioDiario") || "null"
    );

    if (salvo && salvo.data === dataAtualDesafio() && salvo.concluido) {
        mostrarResultadoDesafio(salvo);
        return;
    }

    indiceQuestaoDesafio = 0;
    acertosDesafio = 0;
    errosDesafio = 0;

    document.getElementById("dailyResult").hidden = true;
    document.getElementById("dailyQuestion").hidden = false;
    document.getElementById("dailyOptions").hidden = false;
    document.getElementById("dailyFeedback").hidden = false;
    document.getElementById("dailyCounter").hidden = false;

    atualizarQuestao();
}

// MOSTRAR QUESTÃO
function atualizarQuestao() {
    const questao = questoesDesafio[indiceQuestaoDesafio];

    respondeuDesafio = false;

    document.getElementById("dailyQuestion").textContent =
        questao.pergunta;

    document.getElementById("challenge-topic").textContent =
        questao.materia;

    document.getElementById("challenge-difficulty").textContent =
        questao.dificuldade;

    document.getElementById("dailyCounter").textContent =
        `Questão ${indiceQuestaoDesafio + 1} de ${questoesDesafio.length}`;

    document.getElementById("dailyFeedback").textContent =
        "Escolha uma alternativa para responder.";

    const botaoProximo = document.getElementById("dailyNext");

    botaoProximo.hidden = true;

    botaoProximo.textContent =
        indiceQuestaoDesafio === questoesDesafio.length - 1
            ? "Ver resultado →"
            : "Próxima questão →";

    document.getElementById("dailyProgress").style.width =
        `${(indiceQuestaoDesafio / questoesDesafio.length) * 100}%`;

    const opcoes = document.getElementById("dailyOptions");

    opcoes.innerHTML = "";

    questao.alternativas.forEach((alternativa, indice) => {
        const botao = document.createElement("button");

        botao.type = "button";
        botao.className = "daily-option";

        botao.textContent =
            `${String.fromCharCode(65 + indice)}) ${alternativa}`;

        botao.addEventListener("click", function () {
            responderDesafio(indice);
        });

        opcoes.appendChild(botao);
    });
}

// RESPONDER QUESTÃO
function responderDesafio(indice) {
    if (respondeuDesafio) return;

    respondeuDesafio = true;

    const questao = questoesDesafio[indiceQuestaoDesafio];

    const opcoes = document.querySelectorAll(".daily-option");

    opcoes.forEach((botao, i) => {
        botao.disabled = true;

        if (i === questao.correta) {
            botao.classList.add("correct");
        }

        if (i === indice && indice !== questao.correta) {
            botao.classList.add("wrong");
        }
    });

    const feedback = document.getElementById("dailyFeedback");

    if (indice === questao.correta) {
        acertosDesafio++;
        feedback.textContent = "✅ Correto! " + questao.explicacao;
    } else {
        errosDesafio++;
        feedback.textContent = "❌ Incorreto! " + questao.explicacao;
    }

    document.getElementById("dailyProgress").style.width =
        `${((indiceQuestaoDesafio + 1) / questoesDesafio.length) * 100}%`;

    // MOSTRAR BOTÃO DE PRÓXIMA QUESTÃO
    document.getElementById("dailyNext").hidden = false;
}

// AVANÇAR QUESTÃO
function proximaQuestaoDesafio() {
    if (!respondeuDesafio) return;

    if (indiceQuestaoDesafio < questoesDesafio.length - 1) {
        indiceQuestaoDesafio++;
        atualizarQuestao();
    } else {
        finalizarDesafio();
    }
}

// FINALIZAR DESAFIO
function finalizarDesafio() {
    const xpGanho = acertosDesafio * 50;

    const xpAtual = Number(localStorage.getItem("devhubXP") || 0);

    const resultado = {
        data: dataAtualDesafio(),
        concluido: true,
        acertos: acertosDesafio,
        erros: errosDesafio,
        xp: xpGanho
    };

    localStorage.setItem("devhubXP", xpAtual + xpGanho);

    localStorage.setItem(
        "devhubDesafioDiario",
        JSON.stringify(resultado)
    );

    mostrarResultadoDesafio(resultado);
}

// MOSTRAR RESULTADO
function mostrarResultadoDesafio(resultado) {
    document.getElementById("dailyQuestion").hidden = true;
    document.getElementById("dailyOptions").hidden = true;
    document.getElementById("dailyFeedback").hidden = true;
    document.getElementById("dailyNext").hidden = true;
    document.getElementById("dailyCounter").hidden = true;

    document.getElementById("dailyProgress").style.width = "100%";

    document.getElementById("dailyResult").hidden = false;

    document.getElementById("dailyResultScore").textContent =
        `Você acertou ${resultado.acertos} de ${questoesDesafio.length} questões e errou ${resultado.erros}.`;

    document.getElementById("dailyResultXP").textContent =
        `+${resultado.xp} XP conquistados!`;

    let mensagem;

    if (resultado.acertos >= 13) {
        mensagem = "Excelente! Você domina muito bem os conteúdos!";
    } else if (resultado.acertos >= 9) {
        mensagem = "Muito bom! Continue praticando!";
    } else if (resultado.acertos >= 5) {
        mensagem = "Bom esforço! Continue estudando!";
    } else {
        mensagem = "Continue praticando. Cada questão é uma oportunidade de aprender!";
    }

    document.getElementById("dailyResultMessage").textContent = mensagem;
}

// CARREGAR QUANDO A PÁGINA ABRIR
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", carregarDesafio);
} else {
    carregarDesafio();
}


/* ==================================
   ENCONTRE O ERRO - DEVHUB
================================== */

const desafiosDeErro = [
    {
        linguagem: "HTML",
        arquivo: "index.html",
        nivel: "FÁCIL",
        pergunta: "Qual é o problema nesse código?",
        codigo: '<h1>Meu site<h1>\n<p>Bem-vindo!</p>',
        alternativas: [
            "A tag h1 não foi fechada corretamente",
            "A tag p está incorreta",
            "Falta uma imagem",
            "O código não precisa de alterações"
        ],
        correta: 0,
        explicacao: "A tag de fechamento correta é </h1>, e não <h1>."
    },
    {
        linguagem: "HTML",
        arquivo: "index.html",
        nivel: "FÁCIL",
        pergunta: "O que está faltando nesse elemento?",
        codigo: '<img src="foto.jpg">',
        alternativas: [
            "O atributo href",
            "O atributo alt para descrever a imagem",
            "A tag h1",
            "O atributo onclick"
        ],
        correta: 1,
        explicacao: "O atributo alt fornece uma descrição textual da imagem."
    },
    {
        linguagem: "CSS",
        arquivo: "style.css",
        nivel: "FÁCIL",
        pergunta: "Por que a cor do texto não está sendo aplicada?",
        codigo: 'h1 {\n  colour: red;\n}',
        alternativas: [
            "O seletor h1 está errado",
            "A cor precisa ser azul",
            "A propriedade correta é color",
            "Falta colocar o texto entre aspas"
        ],
        correta: 2,
        explicacao: "A propriedade CSS é escrita color, sem a letra u."
    },
    {
        linguagem: "CSS",
        arquivo: "style.css",
        nivel: "MÉDIO",
        pergunta: "Qual é o erro na declaração abaixo?",
        codigo: '.card {\n  background-color: blue\n  padding: 20px;\n}',
        alternativas: [
            "Falta ponto e vírgula após blue",
            "Background não aceita cores",
            "Padding não pode usar pixels",
            "O seletor precisa ser #card"
        ],
        correta: 0,
        explicacao: "Falta o ponto e vírgula após blue para separar as declarações."
    },
    {
        linguagem: "JavaScript",
        arquivo: "script.js",
        nivel: "FÁCIL",
        pergunta: "Por que esse comando apresenta erro?",
        codigo: 'console.log("Olá mundo";',
        alternativas: [
            "Console não existe",
            "Falta fechar o parêntese",
            "O texto deveria ser um número",
            "O ponto e vírgula está errado"
        ],
        correta: 1,
        explicacao: "O comando precisa terminar com um parêntese de fechamento."
    },
    {
        linguagem: "JavaScript",
        arquivo: "script.js",
        nivel: "MÉDIO",
        pergunta: "Qual é o problema nesse código?",
        codigo: 'let nome = "Maria";\nlet nome = "Ana";',
        alternativas: [
            "O texto está incorreto",
            "Não pode usar variáveis",
            "A variável let foi declarada novamente no mesmo escopo",
            "Falta um console.log"
        ],
        correta: 2,
        explicacao: "Não é permitido declarar novamente uma variável let com o mesmo nome no mesmo escopo."
    },
    {
        linguagem: "Python",
        arquivo: "main.py",
        nivel: "FÁCIL",
        pergunta: "O que está errado nesse comando?",
        codigo: 'print("Olá mundo"',
        alternativas: [
            "Falta fechar o parêntese",
            "Print precisa estar em maiúsculo",
            "O texto não pode ter espaço",
            "Falta uma variável"
        ],
        correta: 0,
        explicacao: "O comando print precisa ter o parêntese de fechamento."
    },
    {
        linguagem: "Python",
        arquivo: "main.py",
        nivel: "MÉDIO",
        pergunta: "Qual é o erro na estrutura condicional?",
        codigo: 'idade = 18\nif idade >= 18\n    print("Maior de idade")',
        alternativas: [
            "A variável idade está errada",
            "Falta dois-pontos após a condição",
            "Print não pode ser usado",
            "O número 18 precisa estar entre aspas"
        ],
        correta: 1,
        explicacao: "Em Python, a condição if precisa terminar com dois-pontos."
    },
    {
        linguagem: "SQL",
        arquivo: "consulta.sql",
        nivel: "MÉDIO",
        pergunta: "O que está errado nessa consulta?",
        codigo: 'SELEC nome FROM alunos;',
        alternativas: [
            "A tabela deveria se chamar nome",
            "Falta o comando INSERT",
            "O comando correto é SELECT",
            "A consulta não pode terminar com ponto e vírgula"
        ],
        correta: 2,
        explicacao: "O comando correto para consultar dados é SELECT."
    },
    {
        linguagem: "SQL",
        arquivo: "consulta.sql",
        nivel: "MÉDIO",
        pergunta: "Qual é o problema nessa consulta?",
        codigo: 'SELECT * FORM alunos;',
        alternativas: [
            "O comando correto é FROM",
            "O SELECT precisa ser minúsculo",
            "Falta um DELETE",
            "O nome alunos não pode ser usado"
        ],
        correta: 0,
        explicacao: "A palavra-chave correta é FROM, não FORM."
    }
];

let indiceErroAtual = 0;
let acertosErros = 0;
let respondeuErro = false;

// INICIAR JOGO
function iniciarEncontreErro() {
    indiceErroAtual = 0;
    acertosErros = 0;

    document.getElementById("errorResult").hidden = true;
    document.getElementById("errorQuestion").hidden = false;
    document.getElementById("errorLanguage").hidden = false;
    document.getElementById("errorCode").hidden = false;
    document.getElementById("errorOptions").hidden = false;
    document.querySelector(".error-options-title").hidden = false;
    document.getElementById("errorFeedback").hidden = false;

    mostrarDesafioErro();
}

// MOSTRAR DESAFIO
function mostrarDesafioErro() {
    const desafio = desafiosDeErro[indiceErroAtual];

    respondeuErro = false;

    document.getElementById("errorLanguage").textContent =
        desafio.linguagem;

    document.getElementById("errorFileName").textContent =
        desafio.arquivo;

    document.getElementById("errorLevel").textContent =
        "NÍVEL " + desafio.nivel;

    document.getElementById("errorCounter").textContent =
        `Questão ${indiceErroAtual + 1} de ${desafiosDeErro.length}`;

    document.getElementById("errorPoints").textContent =
        `${acertosErros * 20} XP`;

    document.getElementById("errorQuestion").textContent =
        desafio.pergunta;

    document.getElementById("errorCode").textContent =
        desafio.codigo;

    document.getElementById("errorFeedback").textContent =
        "Analise o código e escolha a resposta correta.";

    document.getElementById("errorNext").hidden = true;

    document.getElementById("errorNext").textContent =
        indiceErroAtual === desafiosDeErro.length - 1
            ? "Ver resultado →"
            : "Próximo desafio →";

    document.getElementById("errorProgress").style.width =
        `${(indiceErroAtual / desafiosDeErro.length) * 100}%`;

    const opcoes = document.getElementById("errorOptions");

    opcoes.innerHTML = "";

    desafio.alternativas.forEach((alternativa, indice) => {
        const botao = document.createElement("button");

        botao.type = "button";
        botao.className = "error-option";
        botao.textContent =
            `${String.fromCharCode(65 + indice)}) ${alternativa}`;

        botao.addEventListener("click", () => {
            responderErro(indice);
        });

        opcoes.appendChild(botao);
    });
}

// RESPONDER
function responderErro(indice) {
    if (respondeuErro) return;

    respondeuErro = true;

    const desafio = desafiosDeErro[indiceErroAtual];
    const opcoes = document.querySelectorAll(".error-option");

    opcoes.forEach((botao, i) => {
        botao.disabled = true;

        if (i === desafio.correta) {
            botao.classList.add("correct");
        }

        if (i === indice && indice !== desafio.correta) {
            botao.classList.add("wrong");
        }
    });

    if (indice === desafio.correta) {
        acertosErros++;

        document.getElementById("errorFeedback").textContent =
            "✅ Muito bem! " + desafio.explicacao;
    } else {
        document.getElementById("errorFeedback").textContent =
            "❌ Não foi dessa vez! " + desafio.explicacao;
    }

    document.getElementById("errorPoints").textContent =
        `${acertosErros * 20} XP`;

    document.getElementById("errorProgress").style.width =
        `${((indiceErroAtual + 1) / desafiosDeErro.length) * 100}%`;

    document.getElementById("errorNext").hidden = false;
}

// PRÓXIMO DESAFIO
function proximoErro() {
    if (!respondeuErro) return;

    if (indiceErroAtual < desafiosDeErro.length - 1) {
        indiceErroAtual++;
        mostrarDesafioErro();
    } else {
        finalizarEncontreErro();
    }
}

// FINALIZAR
function finalizarEncontreErro() {
    const xp = acertosErros * 20;

    document.getElementById("errorQuestion").hidden = true;
    document.getElementById("errorLanguage").hidden = true;
    document.getElementById("errorCode").hidden = true;
    document.getElementById("errorOptions").hidden = true;
    document.querySelector(".error-options-title").hidden = true;
    document.getElementById("errorFeedback").hidden = true;
    document.getElementById("errorNext").hidden = true;

    document.getElementById("errorProgress").style.width = "100%";

    document.getElementById("errorResult").hidden = false;

    document.getElementById("errorFinalScore").textContent =
        `Você identificou ${acertosErros} de ${desafiosDeErro.length} erros corretamente.`;

    document.getElementById("errorFinalXP").textContent =
        `+${xp} XP conquistados!`;

    let mensagem;

    if (acertosErros >= 9) {
        mensagem = "Excelente! Você tem um ótimo olhar para encontrar erros!";
    } else if (acertosErros >= 6) {
        mensagem = "Muito bom! Continue praticando!";
    } else {
        mensagem = "Continue estudando. A prática leva ao aprendizado!";
    }

    document.getElementById("errorFinalMessage").textContent = mensagem;

    // Adiciona XP ao total do DevHub
    const xpAtual = Number(localStorage.getItem("devhubXP") || 0);

    localStorage.setItem("devhubXP", xpAtual + xp);
}

// JOGAR NOVAMENTE
function reiniciarErros() {
    iniciarEncontreErro();
}

// CARREGAR QUANDO A PÁGINA ESTIVER PRONTA
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciarEncontreErro);
} else {
    iniciarEncontreErro();
}


/* ==================================
   BATALHA DE CONHECIMENTOS
================================== */

const perguntasBatalha = [
    {
        materia: "HTML",
        pergunta: "Qual tag cria um parágrafo?",
        alternativas: ["<h1>", "<p>", "<div>", "<span>"],
        correta: 1
    },
    {
        materia: "HTML",
        pergunta: "Qual atributo indica o endereço de uma imagem?",
        alternativas: ["href", "alt", "src", "class"],
        correta: 2
    },
    {
        materia: "CSS",
        pergunta: "Qual propriedade altera a cor do texto?",
        alternativas: ["color", "background", "font", "display"],
        correta: 0
    },
    {
        materia: "CSS",
        pergunta: "Qual propriedade centraliza elementos com Flexbox?",
        alternativas: ["font-size", "justify-content", "border", "color"],
        correta: 1
    },
    {
        materia: "JavaScript",
        pergunta: "Qual comando mostra uma mensagem no console?",
        alternativas: ["print()", "show()", "console.log()", "write()"],
        correta: 2
    },
    {
        materia: "JavaScript",
        pergunta: "Qual palavra-chave declara uma variável constante?",
        alternativas: ["let", "var", "function", "const"],
        correta: 3
    },
    {
        materia: "Python",
        pergunta: "Qual comando mostra informações na tela?",
        alternativas: ["print()", "echo()", "console.log()", "display()"],
        correta: 0
    },
    {
        materia: "Python",
        pergunta: "Qual símbolo representa a multiplicação?",
        alternativas: ["+", "/", "*", "-"],
        correta: 2
    },
    {
        materia: "SQL",
        pergunta: "Qual comando consulta dados de uma tabela?",
        alternativas: ["DELETE", "SELECT", "UPDATE", "INSERT"],
        correta: 1
    },
    {
        materia: "SQL",
        pergunta: "Qual cláusula filtra registros em uma consulta?",
        alternativas: ["ORDER BY", "GROUP BY", "JOIN", "WHERE"],
        correta: 3
    }
];

let rodadaBatalha = 0;
let pontosJogador = 0;
let pontosBot = 0;
let respondeuBatalha = false;

// INICIAR PARTIDA
function iniciarBatalha() {
    rodadaBatalha = 0;
    pontosJogador = 0;
    pontosBot = 0;

    document.getElementById("battleGame").hidden = false;
    document.getElementById("battleResult").hidden = true;

    document.getElementById("battleStatus").textContent = "EM ANDAMENTO";

    atualizarPlacarBatalha();
    mostrarPerguntaBatalha();
}

// ATUALIZAR PLACAR
function atualizarPlacarBatalha() {
    document.getElementById("playerScore").textContent = pontosJogador;
    document.getElementById("botScore").textContent = pontosBot;
}

// MOSTRAR PERGUNTA
function mostrarPerguntaBatalha() {
    respondeuBatalha = false;

    const pergunta = perguntasBatalha[rodadaBatalha];

    document.getElementById("battleRound").textContent =
        `Rodada ${rodadaBatalha + 1} de ${perguntasBatalha.length}`;

    document.getElementById("battleTopic").textContent =
        pergunta.materia;

    document.getElementById("battleQuestion").textContent =
        pergunta.pergunta;

    document.getElementById("battleFeedback").textContent =
        "Escolha uma alternativa para responder.";

    document.getElementById("battleNext").hidden = true;

    document.getElementById("battleProgress").style.width =
        `${(rodadaBatalha / perguntasBatalha.length) * 100}%`;

    const areaOpcoes = document.getElementById("battleOptions");

    areaOpcoes.innerHTML = "";

    pergunta.alternativas.forEach((alternativa, indice) => {
        const botao = document.createElement("button");

        botao.type = "button";
        botao.className = "battle-option";

        botao.textContent =
            `${String.fromCharCode(65 + indice)}) ${alternativa}`;

        botao.addEventListener("click", () => {
            responderBatalha(indice);
        });

        areaOpcoes.appendChild(botao);
    });
}

// RESPONDER PERGUNTA
function responderBatalha(indice) {
    if (respondeuBatalha) return;

    respondeuBatalha = true;

    const pergunta = perguntasBatalha[rodadaBatalha];

    const opcoes = document.querySelectorAll(".battle-option");

    opcoes.forEach((botao, i) => {
        botao.disabled = true;

        if (i === pergunta.correta) {
            botao.classList.add("correct");
        }

        if (i === indice && indice !== pergunta.correta) {
            botao.classList.add("wrong");
        }
    });

    if (indice === pergunta.correta) {
        pontosJogador += 10;

        document.getElementById("battleFeedback").textContent =
            "✅ Você acertou! Ganhou 10 pontos.";
    } else {
        document.getElementById("battleFeedback").textContent =
            `❌ Resposta incorreta! A alternativa correta era ${String.fromCharCode(65 + pergunta.correta)}.`;
    }

    // RESPOSTA DO ADVERSÁRIO VIRTUAL
    // O bot escolhe uma alternativa aleatória.
    const respostaBot = Math.floor(
        Math.random() * pergunta.alternativas.length
    );

    if (respostaBot === pergunta.correta) {
        pontosBot += 10;
    }

    atualizarPlacarBatalha();

    document.getElementById("battleProgress").style.width =
        `${((rodadaBatalha + 1) / perguntasBatalha.length) * 100}%`;

    document.getElementById("battleNext").hidden = false;
}

// PRÓXIMA RODADA
function proximaRodadaBatalha() {
    if (!respondeuBatalha) return;

    if (rodadaBatalha < perguntasBatalha.length - 1) {
        rodadaBatalha++;
        mostrarPerguntaBatalha();
    } else {
        finalizarBatalha();
    }
}

// FINALIZAR PARTIDA
function finalizarBatalha() {
    document.getElementById("battleGame").hidden = true;
    document.getElementById("battleResult").hidden = false;

    document.getElementById("battleStatus").textContent = "FINALIZADA";

    let vencedor;
    let mensagem;
    let xpGanho = 0;

    if (pontosJogador > pontosBot) {
        vencedor = "🏆 Você venceu a batalha!";
        mensagem = "Parabéns! Você superou o DevBot!";
        xpGanho = 50;
    } else if (pontosBot > pontosJogador) {
        vencedor = "🤖 O DevBot venceu!";
        mensagem = "Continue praticando para melhorar sua pontuação!";
        xpGanho = 10;
    } else {
        vencedor = "🤝 Empate!";
        mensagem = "Vocês tiveram o mesmo desempenho!";
        xpGanho = 25;
    }

    document.getElementById("battleWinner").textContent = vencedor;

    document.getElementById("battleFinalScore").textContent =
        `Você: ${pontosJogador} pontos | DevBot: ${pontosBot} pontos`;

    document.getElementById("battleReward").textContent =
        `+${xpGanho} XP`;

    document.getElementById("battleFinalMessage").textContent =
        mensagem;

    // SALVAR XP
    const xpAtual = Number(localStorage.getItem("devhubXP") || 0);

    localStorage.setItem("devhubXP", xpAtual + xpGanho);
}

// INICIAR AO ABRIR A PÁGINA
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciarBatalha);
} else {
    iniciarBatalha();
}


// ESTATÍSTICAS DETALHADAS

function obterDadosEstatisticas() {
    try {
        return JSON.parse(localStorage.getItem("devhubEstatisticas")) || {
            atividades: 0,
            acertos: 0,
            desafios: 0,
            historico: []
        };
    } catch {
        return {
            atividades: 0,
            acertos: 0,
            desafios: 0,
            historico: []
        };
    }
}

// Registrar uma atividade concluída
function registrarAtividadeDevHub(tipo, pontos, acertou) {
    const dados = obterDadosEstatisticas();

    dados.atividades++;
    dados.desafios++;

    if (acertou) {
        dados.acertos++;
    }

    dados.historico.unshift({
        tipo: tipo,
        pontos: pontos,
        acertou: acertou,
        data: new Date().toLocaleDateString("pt-BR")
    });

    dados.historico = dados.historico.slice(0, 8);

    localStorage.setItem(
        "devhubEstatisticas",
        JSON.stringify(dados)
    );

    atualizarEstatisticas();
}

// Atualizar painel
function atualizarEstatisticas() {
    const dados = obterDadosEstatisticas();

    const xp = Number(localStorage.getItem("devhubXP")) || 0;

    let cursos = [];

    try {
        cursos = JSON.parse(localStorage.getItem("devhubCursos")) || [];
    } catch {
        cursos = [];
    }

    const atividades = dados.atividades;
    const acertos = dados.acertos;
    const erros = Math.max(0, atividades - acertos);

    const taxa = atividades > 0
        ? Math.round((acertos / atividades) * 100)
        : 0;

    document.getElementById("statsXP").textContent = xp;
    document.getElementById("statsAtividades").textContent = atividades;
    document.getElementById("statsAcertos").textContent = acertos;
    document.getElementById("statsTaxa").textContent = taxa + "%";

    document.getElementById("statsTaxaTexto").textContent = taxa + "%";
    document.getElementById("statsBarra").style.width = taxa + "%";

    document.getElementById("statsDesafios").textContent = dados.desafios;
    document.getElementById("statsErros").textContent = erros;

    document.getElementById("statsCursos").textContent =
        Array.isArray(cursos) ? cursos.length : 0;

    const mensagem = document.getElementById("statsMensagem");

    if (atividades === 0) {
        mensagem.textContent =
            "Comece a resolver atividades para acompanhar seu desempenho!";
    } else if (taxa >= 80) {
        mensagem.textContent =
            "Excelente desempenho! Continue evoluindo!";
    } else if (taxa >= 50) {
        mensagem.textContent =
            "Você está progredindo. Continue praticando!";
    } else {
        mensagem.textContent =
            "Cada atividade é uma oportunidade de aprender. Continue tentando!";
    }

    const historico = document.getElementById("statsHistorico");

    if (dados.historico.length === 0) {
        historico.innerHTML =
            "<p>Nenhuma atividade registrada ainda.</p>";
        return;
    }

    historico.innerHTML = dados.historico.map(item => `
        <div class="stats-history-item">
            <span>
                ${item.acertou ? "✅" : "❌"}
                ${item.tipo}
            </span>
            <small>${item.data} • ${item.pontos} XP</small>
        </div>
    `).join("");
}

// Carregar estatísticas ao abrir a página
document.addEventListener("DOMContentLoaded", atualizarEstatisticas);


/* INFORMAÇÕES DOS PROJETOS */

const informacoesProjetos = {

    portfolio: {
        categoria: "DESENVOLVIMENTO WEB",
        titulo: "Portfólio pessoal",

        descricao: "Um espaço digital para apresentar a trajetória, habilidades e trabalhos de um desenvolvedor.",

        objetivo: "Criar uma apresentação profissional na internet e compartilhar experiências e projetos.",

        funcionalidades: [
            "Apresentação pessoal",
            "Exibição de habilidades",
            "Galeria de projetos",
            "Informações de contato",
            "Design responsivo"
        ],

        tecnologias: ["HTML", "CSS", "JavaScript"]
    },

    biblioteca: {
        categoria: "BANCO DE DADOS",
        titulo: "Sistema de biblioteca",

        descricao: "Uma aplicação para organizar livros, usuários e empréstimos de uma biblioteca.",

        objetivo: "Facilitar o gerenciamento de livros e manter os registros organizados.",

        funcionalidades: [
            "Cadastro de livros",
            "Cadastro de usuários",
            "Registro de empréstimos",
            "Consulta de livros",
            "Controle de devoluções"
        ],

        tecnologias: ["SQL", "PHP", "MySQL"]
    },

    quiz: {
        categoria: "PROGRAMAÇÃO",
        titulo: "Quiz interativo",

        descricao: "Uma aplicação educativa com perguntas sobre programação e tecnologia.",

        objetivo: "Testar conhecimentos e estimular o aprendizado de maneira interativa.",

        funcionalidades: [
            "Perguntas de múltipla escolha",
            "Verificação de respostas",
            "Sistema de pontuação",
            "Resultado final",
            "Reiniciar o quiz"
        ],

        tecnologias: ["JavaScript", "HTML", "CSS"]
    }

};

function abrirProjeto(nome) {

    const projeto = informacoesProjetos[nome];

    if (!projeto) return;

    document.getElementById("modalCategory").textContent =
        projeto.categoria;

    document.getElementById("modalTitle").textContent =
        projeto.titulo;

    document.getElementById("modalDescription").textContent =
        projeto.descricao;

    document.getElementById("modalObjective").textContent =
        projeto.objetivo;

    document.getElementById("modalFeatures").innerHTML =
        projeto.funcionalidades
            .map(item => `<li>${item}</li>`)
            .join("");

    document.getElementById("modalTechnologies").innerHTML =
        projeto.tecnologias
            .map(item => `<span>${item}</span>`)
            .join("");

    document.getElementById("projectModal")
        .classList.add("active");
}

function fecharProjeto() {
    document.getElementById("projectModal")
        .classList.remove("active");
}

// Fechar clicando fora da janela
document.getElementById("projectModal").addEventListener("click", function(event) {
    if (event.target === this) {
        fecharProjeto();
    }
});

// Fechar pressionando ESC
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        fecharProjeto();
    }
});


/* QUIZ INTERATIVO DEVHUB */

const perguntasQuiz = [
    {
        pergunta: "Qual linguagem é utilizada para estruturar páginas HTML?",
        alternativas: ["CSS", "HTML", "Python", "SQL"],
        correta: 1,
        explicacao: "HTML organiza os elementos e a estrutura da página."
    },
    {
        pergunta: "Qual é a função do CSS?",
        alternativas: [
            "Armazenar dados",
            "Criar bancos de dados",
            "Estilizar páginas",
            "Executar consultas SQL"
        ],
        correta: 2,
        explicacao: "CSS controla cores, tamanhos, fontes e layouts."
    },
    {
        pergunta: "Qual comando consulta dados no SQL?",
        alternativas: ["INSERT", "DELETE", "UPDATE", "SELECT"],
        correta: 3,
        explicacao: "SELECT é utilizado para consultar informações."
    },
    {
        pergunta: "Qual símbolo representa uma variável em JavaScript?",
        alternativas: ["let", "print", "SELECT", "style"],
        correta: 0,
        explicacao: "let é uma palavra-chave usada para declarar variáveis."
    },
    {
        pergunta: "Para que serve o Git?",
        alternativas: [
            "Criar imagens",
            "Controlar versões de projetos",
            "Formatar páginas",
            "Criar tabelas HTML"
        ],
        correta: 1,
        explicacao: "Git registra e acompanha alterações no código."
    }
];

let indicePerguntaQuizProjeto = 0;
let pontosQuiz = 0;
let respondeuQuiz = false;

function abrirQuiz() {
    document.getElementById("quizModal").classList.add("active");
    reiniciarQuiz();
}

function fecharQuiz() {
    document.getElementById("quizModal").classList.remove("active");
}

function mostrarPergunta() {
    const pergunta = perguntasQuiz[perguntaAtual];

    respondeuQuiz = false;

    document.getElementById("quizArea").hidden = false;
    document.getElementById("quizResultado").hidden = true;

    document.getElementById("quizNumero").textContent =
        `Pergunta ${perguntaAtual + 1} de ${perguntasQuiz.length}`;

    document.getElementById("quizPontos").textContent =
        `${pontosQuiz} pontos`;

    document.getElementById("quizPergunta").textContent =
        pergunta.pergunta;

    document.getElementById("quizProgresso").style.width =
        `${((perguntaAtual + 1) / perguntasQuiz.length) * 100}%`;

    document.getElementById("quizFeedback").textContent =
        "Escolha uma alternativa para responder.";

    document.getElementById("quizProximo").hidden = true;

    const area = document.getElementById("quizAlternativas");
    area.innerHTML = "";

    pergunta.alternativas.forEach((alternativa, indice) => {
        const botao = document.createElement("button");

        botao.className = "quiz-alternativa";
        botao.textContent = alternativa;

        botao.onclick = () => responderQuiz(indice);

        area.appendChild(botao);
    });
}

function responderQuiz(indice) {
    if (respondeuQuiz) return;

    respondeuQuiz = true;

    const pergunta = perguntasQuiz[perguntaAtual];
    const botoes = document.querySelectorAll(".quiz-alternativa");

    botoes.forEach((botao, i) => {
        botao.disabled = true;

        if (i === pergunta.correta) {
            botao.classList.add("certa");
        }

        if (i === indice && indice !== pergunta.correta) {
            botao.classList.add("errada");
        }
    });

    const acertou = indice === pergunta.correta;

    if (acertou) {
        pontosQuiz += 20;
    }

    document.getElementById("quizPontos").textContent =
        `${pontosQuiz} pontos`;

    document.getElementById("quizFeedback").textContent =
        acertou
            ? "✅ Resposta correta! " + pergunta.explicacao
            : "❌ Resposta incorreta. " + pergunta.explicacao;

    document.getElementById("quizProximo").hidden = false;

    document.getElementById("quizProximo").textContent =
        perguntaAtual === perguntasQuiz.length - 1
            ? "Ver resultado →"
            : "Próxima pergunta →";
}

function proximaPergunta() {
    perguntaAtual++;

    if (perguntaAtual < perguntasQuiz.length) {
        mostrarPergunta();
    } else {
        finalizarQuiz();
    }
}

function finalizarQuiz() {
    document.getElementById("quizArea").hidden = true;
    document.getElementById("quizResultado").hidden = false;

    document.getElementById("quizPontuacaoFinal").textContent =
        `${pontosQuiz} de 100 pontos`;

    document.getElementById("quizMensagemFinal").textContent =
        pontosQuiz >= 80
            ? "Excelente! Você domina muitos conceitos!"
            : pontosQuiz >= 40
                ? "Bom trabalho! Continue praticando!"
                : "Continue estudando. A prática leva à evolução!";
}

function reiniciarQuiz() {
    perguntaAtual = 0;
    pontosQuiz = 0;
    mostrarPergunta();
}

// Fechar clicando fora
document.getElementById("quizModal").addEventListener("click", function(event) {
    if (event.target === this) fecharQuiz();
});


/* COMUNIDADE DEVHUB */

let communityPosts = [];

try {
    communityPosts = JSON.parse(
        localStorage.getItem("devhubCommunityPosts")
    ) || [];
} catch {
    communityPosts = [];
}

function salvarComunidade() {
    localStorage.setItem(
        "devhubCommunityPosts",
        JSON.stringify(communityPosts)
    );
}

function publicarNaComunidade() {

    const nome = document.getElementById("communityAuthor").value.trim();
    const categoria = document.getElementById("communityCategory").value;
    const texto = document.getElementById("communityText").value.trim();
    const mensagem = document.getElementById("communityMessage");

    if (!nome || !texto) {
        mensagem.textContent = "Preencha seu nome e sua publicação!";
        return;
    }

    const novaPublicacao = {
        id: Date.now().toString(),
        autor: nome,
        categoria: categoria,
        texto: texto,
        curtidas: 0,
        curtido: false,
        data: new Date().toLocaleString("pt-BR")
    };

    communityPosts.unshift(novaPublicacao);

    salvarComunidade();

    document.getElementById("communityText").value = "";

    mensagem.textContent = "Publicação adicionada com sucesso! 🎉";

    renderizarComunidade();
}

function renderizarComunidade() {

    const feed = document.getElementById("communityFeed");
    const filtro = document.getElementById("communityFilter").value;

    feed.replaceChildren();

    const publicacoes = filtro === "Todas"
        ? communityPosts
        : communityPosts.filter(post => post.categoria === filtro);

    if (publicacoes.length === 0) {
        const vazio = document.createElement("p");
        vazio.className = "community-empty";
        vazio.textContent = "Nenhuma publicação encontrada nesta categoria.";
        feed.appendChild(vazio);
    }

    publicacoes.forEach(post => {

        const card = document.createElement("article");
        card.className = "community-post";

        const topo = document.createElement("div");
        topo.className = "community-post-top";

        const autor = document.createElement("div");
        autor.className = "community-post-author";

        const avatar = document.createElement("span");
        avatar.className = "community-post-avatar";
        avatar.textContent = "👤";

        const dadosAutor = document.createElement("div");

        const nome = document.createElement("strong");
        nome.textContent = post.autor;

        const data = document.createElement("small");
        data.textContent = post.data;

        dadosAutor.append(nome, data);
        autor.append(avatar, dadosAutor);

        const categoria = document.createElement("span");
        categoria.className = "community-category";
        categoria.textContent = post.categoria;

        topo.append(autor, categoria);

        const texto = document.createElement("p");
        texto.className = "community-post-text";
        texto.textContent = post.texto;

        const acoes = document.createElement("div");
        acoes.className = "community-post-actions";

        const curtir = document.createElement("button");
        curtir.className = "community-action" +
            (post.curtido ? " liked" : "");

        curtir.textContent = `❤️ ${post.curtidas} Curtidas`;

        curtir.onclick = () => curtirPublicacao(post.id);

        acoes.appendChild(curtir);

        const excluir = document.createElement("button");
        excluir.className = "community-delete";
        excluir.textContent = "Excluir";

        excluir.onclick = () => excluirPublicacao(post.id);

        acoes.appendChild(excluir);

        card.append(topo, texto, acoes);
        feed.appendChild(card);
    });

    atualizarResumoComunidade();
}

function curtirPublicacao(id) {

    const post = communityPosts.find(item => item.id === id);

    if (!post) return;

    post.curtido = !post.curtido;

    post.curtidas += post.curtido ? 1 : -1;

    salvarComunidade();
    renderizarComunidade();
}

function excluirPublicacao(id) {

    const confirmar = confirm("Deseja excluir esta publicação?");

    if (!confirmar) return;

    communityPosts = communityPosts.filter(post => post.id !== id);

    salvarComunidade();
    renderizarComunidade();
}

function filtrarComunidade() {
    renderizarComunidade();
}

function atualizarResumoComunidade() {

    document.getElementById("communityTotalPosts").textContent =
        communityPosts.length;

    document.getElementById("communityTotalLikes").textContent =
        communityPosts.reduce((total, post) => total + post.curtidas, 0);

    document.getElementById("communityTotalDoubts").textContent =
        communityPosts.filter(post => post.categoria === "Dúvidas").length;
}

document.addEventListener("DOMContentLoaded", () => {
    renderizarComunidade();

    const nomeSalvo = localStorage.getItem("devhubNome");

    if (nomeSalvo) {
        document.getElementById("communityAuthor").value = nomeSalvo;
    }
});



/* SALA DE ESTUDOS DEVHUB */

const conteudosSalas = {
    HTML: {
        descricao: "Aprenda a estruturar páginas utilizando HTML.",
        resumo: "HTML é a linguagem de marcação utilizada para organizar os elementos de uma página web.",
        topicos: [
            "Estrutura básica: html, head e body",
            "Títulos e parágrafos",
            "Links e imagens",
            "Listas e tabelas",
            "Formulários"
        ]
    },

    CSS: {
        descricao: "Aprenda a estilizar páginas e criar layouts.",
        resumo: "CSS é utilizado para definir a aparência dos elementos HTML.",
        topicos: [
            "Seletores e propriedades",
            "Cores e fontes",
            "Margin e padding",
            "Flexbox e Grid",
            "Animações e responsividade"
        ]
    },

    JavaScript: {
        descricao: "Desenvolva funcionalidades e interatividade.",
        resumo: "JavaScript permite adicionar comportamentos e interações às páginas.",
        topicos: [
            "Variáveis e constantes",
            "Tipos de dados",
            "Condicionais",
            "Laços de repetição",
            "Funções e eventos"
        ]
    },

    Python: {
        descricao: "Explore lógica de programação com Python.",
        resumo: "Python é uma linguagem de programação utilizada em diversas aplicações.",
        topicos: [
            "Variáveis e tipos de dados",
            "Entrada e saída de dados",
            "Condicionais",
            "Laços de repetição",
            "Funções"
        ]
    },

    SQL: {
        descricao: "Aprenda a consultar e organizar bancos de dados.",
        resumo: "SQL é utilizada para criar, consultar e manipular dados em bancos de dados relacionais.",
        topicos: [
            "CREATE e INSERT",
            "SELECT e WHERE",
            "UPDATE e DELETE",
            "ORDER BY e GROUP BY",
            "JOIN"
        ]
    }
};

let salaAtual = "";

let mensagensSalas = {};

try {
    mensagensSalas = JSON.parse(
        localStorage.getItem("devhubMensagensSalas")
    ) || {};
} catch {
    mensagensSalas = {};
}

function salvarMensagensSalas() {
    localStorage.setItem(
        "devhubMensagensSalas",
        JSON.stringify(mensagensSalas)
    );
}

function filtrarSalas() {
    const pesquisa = document
        .getElementById("studySearch")
        .value.toLowerCase();

    const salas = document.querySelectorAll(".study-room");

    let encontradas = 0;

    salas.forEach(sala => {
        const nome = sala.dataset.name.toLowerCase();

        const mostrar = nome.includes(pesquisa);

        sala.style.display = mostrar ? "" : "none";

        if (mostrar) encontradas++;
    });

    document.getElementById("studyNoResults").hidden =
        encontradas > 0;
}

function entrarNaSala(nome) {
    salaAtual = nome;

    const conteudo = conteudosSalas[nome];

    document.getElementById("studyRooms").hidden = true;
    document.getElementById("studySearch").parentElement.hidden = true;
    document.getElementById("studyChat").hidden = false;

    document.getElementById("studyRoomTitle").textContent =
        "Sala " + nome;

    document.getElementById("studyRoomDescription").textContent =
        conteudo.descricao;

    document.getElementById("studyMaterialText").textContent =
        conteudo.resumo;

    const lista = document.getElementById("studyMaterialList");
    lista.replaceChildren();

    conteudo.topicos.forEach(topico => {
        const item = document.createElement("li");
        item.textContent = topico;
        lista.appendChild(item);
    });

    document.getElementById("studyFeedback").textContent = "";

    renderizarMensagensSala();
}

function sairDaSala() {
    salaAtual = "";

    document.getElementById("studyChat").hidden = true;
    document.getElementById("studyRooms").hidden = false;
    document.getElementById("studySearch").parentElement.hidden = false;
}

function enviarMensagemSala() {
    const nome = document
        .getElementById("studyStudentName").value.trim();

    const texto = document
        .getElementById("studyMessage").value.trim();

    const feedback = document.getElementById("studyFeedback");

    if (!nome || !texto) {
        feedback.textContent = "Preencha seu nome e sua mensagem.";
        return;
    }

    if (!salaAtual) return;

    if (!mensagensSalas[salaAtual]) {
        mensagensSalas[salaAtual] = [];
    }

    mensagensSalas[salaAtual].unshift({
        nome: nome,
        texto: texto,
        data: new Date().toLocaleString("pt-BR")
    });

    salvarMensagensSalas();

    document.getElementById("studyMessage").value = "";

    feedback.textContent = "Mensagem publicada com sucesso! 🎉";

    renderizarMensagensSala();
}

function renderizarMensagensSala() {
    const area = document.getElementById("studyMessages");

    area.replaceChildren();

    const mensagens = mensagensSalas[salaAtual] || [];

    if (mensagens.length === 0) {
        const vazio = document.createElement("p");
        vazio.className = "study-message-empty";
        vazio.textContent = "Ainda não existem mensagens nesta sala. Seja o primeiro a participar!";
        area.appendChild(vazio);
        return;
    }

    mensagens.forEach(mensagem => {
        const card = document.createElement("article");
        card.className = "study-message-card";

        const autor = document.createElement("strong");
        autor.textContent = "👤 " + mensagem.nome;

        const data = document.createElement("small");
        data.textContent = mensagem.data;

        const texto = document.createElement("p");
        texto.textContent = mensagem.texto;

        card.append(autor, data, texto);
        area.appendChild(card);
    });
}


/* TUTOR DE PROGRAMAÇÃO - DEVBOT */

const conhecimentoTutor = {
    HTML: [
        {
            palavras: ["variavel", "variáveis"],
            titulo: "Variáveis no HTML",
            resposta: "HTML não possui variáveis próprias como JavaScript. Ele é uma linguagem de marcação usada para estruturar o conteúdo de páginas."
        },
        {
            palavras: ["estrutura", "estrutura básica"],
            titulo: "Estrutura básica do HTML",
            resposta: "Todo documento HTML possui uma estrutura básica com as tags html, head e body.",
            codigo: "<!DOCTYPE html>\n<html>\n<head>\n    <title>Meu site</title>\n</head>\n<body>\n    <h1>Olá, mundo!</h1>\n</body>\n</html>"
        },
        {
            palavras: ["h1", "titulo", "título"],
            titulo: "Tag H1",
            resposta: "A tag h1 representa o título principal de uma página.",
            codigo: "<h1>Meu primeiro site</h1>"
        },
        {
            palavras: ["imagem", "img"],
            titulo: "Imagens no HTML",
            resposta: "A tag img permite adicionar imagens. O atributo src indica o caminho do arquivo e alt descreve a imagem.",
            codigo: '<img src="imagem.jpg" alt="Descrição da imagem">'
        },
        {
            palavras: ["link", "ancora", "âncora"],
            titulo: "Links no HTML",
            resposta: "A tag a cria links para outras páginas ou endereços.",
            codigo: '<a href="https://exemplo.com">Acessar site</a>'
        },
        {
            palavras: ["formulario", "formulário"],
            titulo: "Formulários",
            resposta: "A tag form agrupa campos que permitem ao usuário enviar informações.",
            codigo: '<form>\n    <input type="text" placeholder="Seu nome">\n    <button type="submit">Enviar</button>\n</form>'
        }
    ],

    CSS: [
        {
            palavras: ["variavel", "variáveis"],
            titulo: "Variáveis CSS",
            resposta: "O CSS permite criar variáveis usando --nome e acessá-las com var().",
            codigo: ":root {\n    --cor-principal: #7c3aed;\n}\n\nh1 {\n    color: var(--cor-principal);\n}"
        },
        {
            palavras: ["flexbox", "flex"],
            titulo: "Flexbox",
            resposta: "Flexbox organiza elementos em linhas ou colunas e facilita o alinhamento.",
            codigo: ".container {\n    display: flex;\n    justify-content: center;\n    align-items: center;\n}"
        },
        {
            palavras: ["grid"],
            titulo: "CSS Grid",
            resposta: "Grid permite criar layouts organizados em linhas e colunas.",
            codigo: ".container {\n    display: grid;\n    grid-template-columns: repeat(3, 1fr);\n    gap: 20px;\n}"
        },
        {
            palavras: ["cor", "color"],
            titulo: "Cores no CSS",
            resposta: "A propriedade color altera a cor do texto. Já background-color altera a cor do fundo.",
            codigo: "h1 {\n    color: white;\n    background-color: purple;\n}"
        },
        {
            palavras: ["margin", "padding"],
            titulo: "Margin e Padding",
            resposta: "Margin define o espaço externo de um elemento. Padding define o espaço interno entre o conteúdo e a borda."
        },
        {
            palavras: ["responsivo", "responsividade"],
            titulo: "Responsividade",
            resposta: "Um site responsivo se adapta a diferentes tamanhos de tela usando recursos como media queries.",
            codigo: "@media (max-width: 600px) {\n    .container {\n        grid-template-columns: 1fr;\n    }\n}"
        }
    ],

    JavaScript: [
        {
            palavras: ["variavel", "variáveis", "let", "const"],
            titulo: "Variáveis",
            resposta: "Variáveis armazenam informações. let permite reatribuir valores e const cria uma referência que não pode ser reatribuída.",
            codigo: "let nome = 'Maria';\nconst idade = 16;\n\nconsole.log(nome);"
        },
        {
            palavras: ["funcao", "função", "funções"],
            titulo: "Funções",
            resposta: "Funções são blocos de código que executam uma tarefa e podem ser reutilizados.",
            codigo: "function saudacao() {\n    console.log('Olá!');\n}\n\nsaudacao();"
        },
        {
            palavras: ["condicional", "if", "else"],
            titulo: "Condicionais",
            resposta: "Condicionais permitem executar diferentes comandos dependendo de uma condição.",
            codigo: "let idade = 18;\n\nif (idade >= 18) {\n    console.log('Maior de idade');\n} else {\n    console.log('Menor de idade');\n}"
        },
        {
            palavras: ["array", "lista"],
            titulo: "Arrays",
            resposta: "Arrays armazenam vários valores em uma única estrutura.",
            codigo: "const frutas = ['Maçã', 'Uva', 'Banana'];\n\nconsole.log(frutas[0]);"
        },
        {
            palavras: ["evento", "onclick", "clique"],
            titulo: "Eventos",
            resposta: "Eventos permitem executar funções quando o usuário realiza ações, como clicar em um botão.",
            codigo: "botao.addEventListener('click', function() {\n    alert('Você clicou!');\n});"
        }
    ],

    Python: [
        {
            palavras: ["variavel", "variáveis"],
            titulo: "Variáveis em Python",
            resposta: "Variáveis armazenam valores e não precisam de uma declaração de tipo explícita.",
            codigo: "nome = 'Maria'\nidade = 16\n\nprint(nome)"
        },
        {
            palavras: ["print", "mostrar"],
            titulo: "Comando print",
            resposta: "O comando print() exibe informações na tela.",
            codigo: "print('Olá, mundo!')"
        },
        {
            palavras: ["input", "entrada"],
            titulo: "Entrada de dados",
            resposta: "A função input() permite receber informações digitadas pelo usuário.",
            codigo: "nome = input('Digite seu nome: ')\nprint(nome)"
        },
        {
            palavras: ["condicional", "if", "else"],
            titulo: "Condicionais",
            resposta: "O if verifica uma condição. O else define o que acontece quando ela não é verdadeira.",
            codigo: "idade = 18\n\nif idade >= 18:\n    print('Maior de idade')\nelse:\n    print('Menor de idade')"
        },
        {
            palavras: ["for", "repeticao", "repetição", "loop"],
            titulo: "Laço de repetição",
            resposta: "O for permite repetir comandos para cada elemento de uma sequência.",
            codigo: "for numero in range(5):\n    print(numero)"
        },
        {
            palavras: ["funcao", "função"],
            titulo: "Funções em Python",
            resposta: "Funções são criadas com def e permitem reutilizar blocos de código.",
            codigo: "def saudacao():\n    print('Olá!')\n\nsaudacao()"
        }
    ],

    SQL: [
        {
            palavras: ["select", "consulta", "consultar"],
            titulo: "Comando SELECT",
            resposta: "SELECT é utilizado para consultar informações armazenadas em uma tabela.",
            codigo: "SELECT * FROM alunos;"
        },
        {
            palavras: ["insert", "inserir"],
            titulo: "Comando INSERT",
            resposta: "INSERT INTO adiciona novos registros em uma tabela.",
            codigo: "INSERT INTO alunos (nome, idade)\nVALUES ('Maria', 16);"
        },
        {
            palavras: ["update", "atualizar"],
            titulo: "Comando UPDATE",
            resposta: "UPDATE altera informações existentes. O WHERE identifica quais registros serão modificados.",
            codigo: "UPDATE alunos\nSET idade = 17\nWHERE nome = 'Maria';"
        },
        {
            palavras: ["delete", "excluir", "apagar"],
            titulo: "Comando DELETE",
            resposta: "DELETE remove registros de uma tabela. O WHERE ajuda a selecionar os registros desejados.",
            codigo: "DELETE FROM alunos\nWHERE id = 1;"
        },
        {
            palavras: ["where", "filtro", "filtrar"],
            titulo: "Cláusula WHERE",
            resposta: "WHERE filtra os registros de acordo com uma condição.",
            codigo: "SELECT * FROM alunos\nWHERE idade >= 16;"
        },
        {
            palavras: ["join"],
            titulo: "Comando JOIN",
            resposta: "JOIN combina informações de duas ou mais tabelas relacionadas.",
            codigo: "SELECT alunos.nome, cursos.nome\nFROM alunos\nINNER JOIN cursos\nON alunos.curso_id = cursos.id;"
        },
        {
            palavras: ["group by", "agrupamento"],
            titulo: "GROUP BY",
            resposta: "GROUP BY agrupa registros que possuem valores iguais em uma coluna.",
            codigo: "SELECT curso_id, COUNT(*)\nFROM alunos\nGROUP BY curso_id;"
        }
    ]
};

function normalizarPergunta(texto) {
    return texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();
}

function adicionarMensagemTutor(autor, texto, tipo, codigo = "") {
    const chat = document.getElementById("tutorChat");

    const mensagem = document.createElement("div");
    mensagem.className = "tutor-message " + tipo;

    const nome = document.createElement("strong");
    nome.textContent = autor;

    const paragrafo = document.createElement("p");
    paragrafo.textContent = texto;

    mensagem.append(nome, paragrafo);

    if (codigo) {
        const bloco = document.createElement("pre");
        bloco.textContent = codigo;
        mensagem.appendChild(bloco);
    }

    chat.appendChild(mensagem);
    chat.scrollTop = chat.scrollHeight;
}

function enviarPerguntaTutor() {
    const campo = document.getElementById("tutorQuestion");
    const pergunta = campo.value.trim();

    if (!pergunta) {
        campo.focus();
        return;
    }

    const linguagem = document.getElementById("tutorLanguage").value;
    const perguntaNormalizada = normalizarPergunta(pergunta);

    adicionarMensagemTutor("Você", pergunta, "user");

    const respostas = conhecimentoTutor[linguagem];

    const resultado = respostas.find(item =>
        item.palavras.some(palavra =>
            perguntaNormalizada.includes(normalizarPergunta(palavra))
        )
    );

    if (resultado) {
        adicionarMensagemTutor(
            "DevBot • " + linguagem,
            resultado.titulo + "\n\n" + resultado.resposta,
            "bot",
            resultado.codigo || ""
        );
    } else {
        adicionarMensagemTutor(
            "DevBot",
            "Ainda não tenho uma explicação cadastrada para essa pergunta. 😅\n\nTente perguntar sobre variáveis, funções, condicionais ou outros conceitos básicos de " + linguagem + ".",
            "bot"
        );
    }

    campo.value = "";
    campo.focus();
}

function perguntarTutor(pergunta) {
    document.getElementById("tutorQuestion").value = pergunta;
    enviarPerguntaTutor();
}

// Enviar também pressionando Ctrl + Enter
document.getElementById("tutorQuestion")
    .addEventListener("keydown", function(event) {
        if (event.key === "Enter" && event.ctrlKey) {
            enviarPerguntaTutor();
        }
    });


/* ENVIO DE PROJETOS - DEVHUB */

let projetosDevHub = [];

try {
    projetosDevHub = JSON.parse(
        localStorage.getItem("devhubProjetos")
    ) || [];
} catch {
    projetosDevHub = [];
}

// SALVAR PROJETOS
function salvarProjetosDevHub() {
    localStorage.setItem(
        "devhubProjetos",
        JSON.stringify(projetosDevHub)
    );
}

// CADASTRAR PROJETO
document.getElementById("projectForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("projectName").value.trim();
    const autor = document.getElementById("projectAuthor").value.trim();
    const tecnologia = document.getElementById("projectTechnology").value;
    const categoria = document.getElementById("projectCategory").value;
    const descricao = document.getElementById("projectDescription").value.trim();
    const link = document.getElementById("projectLink").value.trim();
    const arquivo = document.getElementById("projectFile").files[0];

    const feedback = document.getElementById("projectFeedback");

    if (!nome || !autor || !tecnologia || !categoria || !descricao) {
        feedback.textContent = "Preencha todos os campos obrigatórios.";
        return;
    }

    if (arquivo && arquivo.size > 5 * 1024 * 1024) {
        feedback.textContent = "O arquivo deve ter no máximo 5 MB.";
        return;
    }

    if (link) {
        try {
            const endereco = new URL(link);

            if (!["http:", "https:"].includes(endereco.protocol)) {
                throw new Error("Link inválido");
            }
        } catch {
            feedback.textContent = "Informe um link válido começando com https://.";
            return;
        }
    }

    const novoProjeto = {
        id: Date.now(),
        nome,
        autor,
        tecnologia,
        categoria,
        descricao,
        link,
        arquivo: arquivo ? arquivo.name : "",
        data: new Date().toLocaleDateString("pt-BR")
    };

    projetosDevHub.unshift(novoProjeto);

    salvarProjetosDevHub();
    mostrarProjetosDevHub();

    this.reset();

    feedback.textContent = "Projeto cadastrado com sucesso! 🚀";

    document.getElementById("submittedProjects").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});

// MOSTRAR PROJETOS
function mostrarProjetosDevHub() {
    const container = document.getElementById("submittedProjects");

    container.replaceChildren();

    const total = projetosDevHub.length;

    document.getElementById("projectTotal").textContent =
        total + (total === 1 ? " projeto" : " projetos");

    if (total === 0) {
        const vazio = document.createElement("p");
        vazio.className = "project-empty";
        vazio.textContent = "Nenhum projeto cadastrado ainda. Seja o primeiro! ✨";
        container.appendChild(vazio);
        return;
    }

    projetosDevHub.forEach(projeto => {
        const card = document.createElement("article");
        card.className = "submitted-project-card";

        const categoria = document.createElement("span");
        categoria.className = "project-category-tag";
        categoria.textContent = projeto.categoria;

        const titulo = document.createElement("h4");
        titulo.textContent = projeto.nome;

        const descricao = document.createElement("p");
        descricao.textContent = projeto.descricao;

        const tecnologia = document.createElement("span");
        tecnologia.className = "project-tech-tag";
        tecnologia.textContent = projeto.tecnologia;

        const autor = document.createElement("span");
        autor.className = "project-author";
        autor.textContent = "👤 " + projeto.autor;

        const data = document.createElement("span");
        data.className = "project-author";
        data.textContent = "📅 Cadastrado em " + projeto.data;

        const acoes = document.createElement("div");
        acoes.className = "project-card-actions";

        if (projeto.link) {
            const link = document.createElement("a");
            link.href = projeto.link;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.textContent = "Ver projeto ↗";
            acoes.appendChild(link);
        }

        if (projeto.arquivo) {
            const arquivo = document.createElement("span");
            arquivo.className = "project-tech-tag";
            arquivo.textContent = "📎 " + projeto.arquivo;
            acoes.appendChild(arquivo);
        }

        const excluir = document.createElement("button");
        excluir.type = "button";
        excluir.textContent = "Excluir";
        excluir.addEventListener("click", () => excluirProjetoDevHub(projeto.id));

        acoes.appendChild(excluir);

        card.append(
            categoria,
            titulo,
            descricao,
            tecnologia,
            autor,
            data,
            acoes
        );

        container.appendChild(card);
    });
}

// EXCLUIR PROJETO
function excluirProjetoDevHub(id) {
    const confirmar = confirm("Deseja realmente excluir este projeto?");

    if (!confirmar) return;

    projetosDevHub = projetosDevHub.filter(
        projeto => projeto.id !== id
    );

    salvarProjetosDevHub();
    mostrarProjetosDevHub();
}

// CARREGAR PROJETOS SALVOS
mostrarProjetosDevHub();


/* FOTO DE PERFIL */

document.addEventListener("DOMContentLoaded", function () {
    const inputFoto = document.getElementById("profilePhotoInput");
    const imagem = document.getElementById("profilePhotoPreview");
    const icone = document.getElementById("profileAvatarPlaceholder");

    if (!inputFoto || !imagem || !icone) {
        console.error("Elementos da foto não encontrados no HTML.");
        return;
    }

    const fotoSalva = localStorage.getItem("devhubFotoPerfil");

    if (fotoSalva) {
        imagem.src = fotoSalva;
        imagem.style.display = "block";
        icone.style.display = "none";
    }

    inputFoto.addEventListener("change", function () {
        const arquivo = this.files[0];

        if (!arquivo) return;

        if (!arquivo.type.startsWith("image/")) {
            alert("Escolha uma imagem válida.");
            return;
        }

        if (arquivo.size > 2 * 1024 * 1024) {
            alert("A imagem deve ter até 2 MB.");
            return;
        }

        const leitor = new FileReader();

        leitor.onload = function () {
            try {
                localStorage.setItem("devhubFotoPerfil", leitor.result);

                imagem.src = leitor.result;
                imagem.style.display = "block";
                icone.style.display = "none";

            } catch (erro) {
                alert("Não foi possível salvar a imagem. Tente uma foto menor.");
            }
        };

        leitor.readAsDataURL(arquivo);
    });
});
