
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

var categorias = [
    "Sports & Competition",
    "Volunteering & Community",
    "Music & Media",
    "Games & Technology",
    "Culture & Arts",
    "Science & Entrepreneurship"
];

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

// Fotografias

var fotos = [
    "https://images.unsplash.com/photo-1687451055938-6d43210735df?w=800",
    "https://images.unsplash.com/photo-1600714480856-dc99b28892eb?w=800",
    "https://images.unsplash.com/photo-1681590749674-7361828f31f2?w=800",
    "https://images.unsplash.com/photo-1598801945504-5b879cad1804?w=800",
    "https://images.unsplash.com/photo-1552847335-9cc3a32ea986?w=800",
    "https://images.unsplash.com/photo-1667802790725-c9ad3b988bc4?w=800",
    "https://images.unsplash.com/photo-1721441905204-ea1b56b9d7d3?w=800",
    "https://images.unsplash.com/photo-1544928938-6852c1925194?w=800"
];

// Lista das atividades

var atividades = [
    {titulo: "International Women's Day", categoria: 4, ano: 2026, foto: 0},
    {titulo: "Football Tournament", categoria: 0, ano: 2026, foto: 6},
    {titulo: "Celebration of Earth Day", categoria: 1, ano: 2026, foto: 2},
    {titulo: "EUNICE Odyssey", categoria: 3, ano: 2026, foto: 4},
    {titulo: "Palio 2026", categoria: 0, ano: 2026, foto: 1},
    {titulo: "EUNICE Running Day", categoria: 0, ano: 2026, foto: 1},
    {titulo: "EUNICE Playlist", categoria: 2, ano: 2026, foto: 3},
    {titulo: "Volunteering Camp — Green Makers", categoria: 1, ano: 2026, foto: 7},
    {titulo: "Volunteering Camp — Community Action", categoria: 1, ano: 2026, foto: 2},

    {titulo: "Alliance Games 2025", categoria: 0, ano: 2025, foto: 1},
    {titulo: "EUNICE and Music Concert", categoria: 2, ano: 2025, foto: 3},
    {titulo: "EUNICE On Route — Escape Room", categoria: 3, ano: 2025, foto: 4},
    {titulo: "Day of Languages", categoria: 4, ano: 2025, foto: 0},
    {titulo: "E-Chess", categoria: 3, ano: 2025, foto: 4},
    {titulo: "Wall of Femme 2025", categoria: 4, ano: 2025, foto: 0},
    {titulo: "Volunteering Camp 2025", categoria: 1, ano: 2025, foto: 2},
    {titulo: "Palio 2025", categoria: 0, ano: 2025, foto: 1},

    {titulo: "Virtual Escape Room 2024", categoria: 3, ano: 2024, foto: 4},
    {titulo: "Alliance Games 2024", categoria: 0, ano: 2024, foto: 1},

    {titulo: "EUNICE Week", categoria: 5, ano: 2023, foto: 5}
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
            categorias[categoriaEscolhida];

        document.getElementById("match-description").innerHTML =
            descricoes[categoriaEscolhida];

        document.getElementById("match-icon").innerHTML =
            simbolos[categoriaEscolhida];
    }

    mostrarAtividades(categoriaEscolhida);
}

// Criar cartão de atividade

function criarCartao(a) {

    var universidade = "EUNICE partner university";
    var formato = "In person";

    if (a.titulo == "Football Tournament") {
        universidade = "UMONS";
    }

    if (a.titulo == "E-Chess" ||
        a.titulo == "Virtual Escape Room 2024") {

        formato = "Online";
    }

    return '<article class="activity-card">' +
        '<div class="card-photo">' +
        '<img src="' + fotos[a.foto] + '" alt="">' +
        '</div>' +
        '<div class="card-content">' +
        '<p class="card-category">' +
        categorias[a.categoria] + '</p>' +
        '<h3>' + a.titulo + '</h3>' +
        '<p class="card-date">' + a.ano + ' · ' + formato + '</p>' +
        '<p class="card-university">' + universidade + '</p>' +
        '</div>' +
        '</article>';
}

// Mostrar as atividades recomendadas

function mostrarAtividades(categoriaEscolhida) {

    var html = "";
    var quantidade = 0;

    for (var i = 0; i < atividades.length; i++) {

        var a = atividades[i];

        if (categoriaEscolhida == a.categoria) {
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
