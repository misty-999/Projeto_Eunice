
// Perguntas do questionário

var perguntas = [
    "Do you enjoy challenges and competitions?",
    "Does community action interest you?",
    "Do you listen to music, radio or podcasts every day?",
    "Do you enjoy games, puzzles or technology?",
    "Are you interested in art, film, books or traditions?",
    "Are you interested in science, new ideas or creating your own projects?"
];

// Categorias correspondentes às perguntas

var categoriasQuiz = [
    "Sports & Competition",
    "Volunteering & Community",
    "Music & Media",
    "Games & Technology",
    "Culture & Arts",
    "Science & Entrepreneurship"
];

var categoriasQuizChaves = ["desporto", "voluntariado", "musica", "jogos", "cultura", "ciencia"];

// Descrições dos resultados

var descricoes = [
    "These activities encouraged teamwork, sporting challenges and friendly competition.",
    "These activities encouraged community action, volunteering and social responsibility.",
    "These activities offered opportunities to explore music, creativity and cultural exchange.",
    "These activities encouraged problem solving, technology and collaborative challenges.",
    "These activities offered fresh perspectives on art, stories and European traditions.",
    "These activities encouraged innovation, scientific curiosity and the development of new ideas."
];

// Símbolos das categorias

var simbolos = [
    "⚽",
    "♥",
    "♫",
    "🎮",
    "🎨",
    "⚛"
];

// Estado inicial

var perguntaAtual = 0;
var respostas = [];

// Mostrar pergunta atual

function mostrarPergunta() {
    document.getElementById("question").innerHTML =
        perguntas[perguntaAtual];

    atualizarProgresso();
}

// Guardar resposta e passar à pergunta seguinte

function responder(resposta) {
    respostas[perguntaAtual] = resposta;

    perguntaAtual++;

    if (perguntaAtual < perguntas.length) {
        mostrarPergunta();
    } else {
        mostrarResultado();
    }
}

// Atualizar barra de progresso

function atualizarProgresso() {

    var percentagem = perguntaAtual * 20;

    document.getElementById("progress-fill").style.width =
        percentagem + "%";

    for (var i = 0; i < perguntas.length; i++) {

        var ponto = document.getElementById("step-" + i);

        ponto.className = "step";
        ponto.innerHTML = "";

        if (i < perguntaAtual) {
            ponto.className = "step completed";
        }

        if (i == perguntaAtual) {
            ponto.className = "step current";
            ponto.innerHTML = "➤";
        }
    }
}

// Apresentar resultado

function mostrarResultado() {

    var categoriaEscolhida = -1;

    // Encontrar a primeira categoria selecionada

    for (var i = 0; i < respostas.length; i++) {

        if (respostas[i] == true && categoriaEscolhida == -1) {
            categoriaEscolhida = i;
        }
    }

    document.getElementById("quiz").style.display = "none";

    document.getElementById("result").style.display = "block";

    // Caso o utilizador responda No a tudo

    if (categoriaEscolhida == -1) {

        document.getElementById("match-title").innerHTML =
            "Explore EUNICE";

        document.getElementById("match-description").innerHTML =
            "Discover different activities and find new interests.";

        document.getElementById("match-icon").innerHTML = "★";

    } else {

        document.getElementById("match-title").innerHTML =
            categoriasQuiz[categoriaEscolhida];

        document.getElementById("match-description").innerHTML =
            descricoes[categoriaEscolhida];

        document.getElementById("match-icon").innerHTML =
            simbolos[categoriaEscolhida];
    }

    mostrarAtividades(categoriaEscolhida);
}

// Criar cartão de atividade

function criarCartao(a) {

    return '<article class="activity-card">' +
        '<div class="card-photo">' +
        '<img src="' + a.foto + '" alt="">' +
        '</div>' +
        '<div class="card-content">' +
        '<p class="card-category">' +
        categorias[a.categoria] + '</p>' +
        '<h3>' + a.titulo + '</h3>' +
        '<p class="card-date">' + a.ano + ' · ' + a.formato + '</p>' +
        '<p class="card-university">' + a.universidade + '</p>' +
        '</div>' +
        '</article>';
}

// Mostrar as atividades recomendadas

function mostrarAtividades(categoriaEscolhida) {

    var html = "";
    var quantidade = 0;

    for (var i = 0; i < atividades.length; i++) {

        var a = atividades[i];

        if (categoriasQuizChaves[categoriaEscolhida] == a.categoria) {
            html = html + criarCartao(a);
        }

        if (categoriaEscolhida == -1 && quantidade < 6) {
            html = html + criarCartao(a);
            quantidade++;
        }
    }

    document.getElementById("recommended-cards").innerHTML = html;
}

// Repetir questionário

function reiniciar() {

    perguntaAtual = 0;
    respostas = [];

    document.getElementById("result").style.display = "none";

    document.getElementById("quiz").style.display = "block";

    document.getElementById("recommended-cards").innerHTML = "";

    mostrarPergunta();
}

// Mostrar primeira pergunta

mostrarPergunta();
