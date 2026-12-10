
// Dados comuns

var universidade = "EUNICE partner university";

var fotos = [
    "https://images.unsplash.com/photo-1687451055938-6d43210735df?w=800",
    "https://images.unsplash.com/photo-1600714480856-dc99b28892eb?w=800",
    "https://images.unsplash.com/photo-1681590749674-7361828f31f2?w=800",
    "https://images.unsplash.com/photo-1598801945504-5b879cad1804?w=800",
    "https://images.unsplash.com/photo-1552847335-9cc3a32ea986?w=800",
    "https://images.unsplash.com/photo-1667802790725-c9ad3b988bc4?w=800",
    "https://images.unsplash.com/photo-1721441905204-ea1b56b9d7d3?w=800",
    "https://images.unsplash.com/photo-1544928938-6852c1925194?w=800",
    "https://images.unsplash.com/photo-1666558889375-798fa96b559a?w=800"
];

// Criar uma atividade

function atividade(titulo, categoria, ano, escola, foto, competencias, descricao, formato, data) {
    return {
        titulo: titulo,
        categoria: categoria,
        ano: ano,
        universidade: escola,
        foto: fotos[foto],
        competencias: competencias,
        descricao: descricao,
        formato: formato,
        data: data
    };
}

// Lista de atividades

var atividades = [
    atividade("International Women's Day", "cultura", 2026, universidade, 0,
        ["communication", "global-intercultural-competence", "cognitive-flexibility"],
        "This shared celebration highlighted women's achievements, equality and inclusive participation across the EUNICE university community.", "In person", "2026"),

    atividade("Football Tournament", "desporto", 2026, "UMONS", 6,
        ["teamworking", "self-management", "communication"],
        "Students connected through friendly football competition, active participation and team spirit within the wider EUNICE community.", "In person", "2026"),

    atividade("Celebration of Earth Day", "voluntariado", 2026, universidade, 2,
        ["global-intercultural-competence", "teamworking", "self-management"],
        "This collaborative Earth Day initiative raised environmental awareness and encouraged responsible action and sustainable choices throughout the EUNICE alliance.", "In person", "2026"),

    atividade("EUNICE Odyssey", "jogos", 2026, universidade, 4,
        ["problem-solving", "teamworking", "communication"],
        "This interactive alliance-wide journey brought students together to tackle challenges, explore new perspectives and collaborate across university communities.", "In person", "2026"),

    atividade("Palio 2026", "desporto", 2026, universidade, 1,
        ["teamworking", "communication", "global-intercultural-competence"],
        "This spirited university tradition brought students together through friendly competition, shared identity and intercultural exchange.", "In person", "2026"),

    atividade("EUNICE Running Day", "desporto", 2026, universidade, 1,
        ["self-management", "teamworking", "global-intercultural-competence"],
        "This community running initiative promoted movement, wellbeing and connection among students across the EUNICE alliance.", "In person", "2026"),

    atividade("EUNICE Playlist", "musica", 2026, universidade, 3,
        ["cognitive-flexibility", "communication", "global-intercultural-competence"],
        "Students shared meaningful music and explored different cultures.", "In person", "2026"),

    atividade("Volunteering Camp — Green Makers", "voluntariado", 2026, universidade, 7,
        ["global-intercultural-competence", "teamworking", "self-management"],
        "Students developed sustainable community projects.", "In person", "2026"),

    atividade("Volunteering Camp — Community Action", "voluntariado", 2026, universidade, 2,
        ["teamworking", "global-intercultural-competence", "communication"],
        "Students participated in local volunteering projects.", "In person", "2026"),

    atividade("Week of Languages", "cultura", 2026, universidade, 0,
        ["global-intercultural-competence", "communication", "cognitive-flexibility"],
        "Celebrating languages and cultural exchange.", "In person", "2026"),

    atividade("World Food Day", "cultura", 2026, universidade, 0,
        ["communication", "global-intercultural-competence", "problem-solving"],
        "Exploring food, culture and sustainability.", "In person", "2026"),

    atividade("E-Sports", "jogos", 2026, universidade, 4,
        ["digital-competence", "technical-competence", "teamworking", "problem-solving"],
        "Online gaming and friendly competition.", "Online", "2026"),

    atividade("Alliance Games 2026", "desporto", 2026, universidade, 1,
        ["teamworking", "self-management", "communication"],
        "Sporting challenges between EUNICE students.", "In person", "2026"),

    atividade("International Day of People with Disabilities", "ciencia", 2026, universidade, 5,
        ["global-intercultural-competence", "communication", "technical-competence", "problem-solving"],
        "Promoting accessibility and inclusion.", "In person", "2026"),

    atividade("Alliance Games 2025", "desporto", 2025, universidade, 1,
        ["teamworking", "communication", "self-management"],
        "Students participated in sporting competitions.", "In person", "2025"),

    atividade("EUNICE and Music Concert", "musica", 2025, universidade, 3,
        ["cognitive-flexibility", "teamworking", "communication"],
        "Celebrating music and cultural exchange.", "In person", "2025"),

    atividade("EUNICE On Route — Escape Room", "jogos", 2025, universidade, 4,
        ["problem-solving", "teamworking", "communication"],
        "Teams solved clues and challenges together.", "In person", "2025"),

    atividade("Day of Languages", "cultura", 2025, universidade, 0,
        ["global-intercultural-competence", "communication", "cognitive-flexibility"],
        "Discovering languages and different cultures.", "In person", "2025"),

    atividade("E-Chess", "jogos", 2025, universidade, 4,
        ["problem-solving", "digital-competence", "communication"],
        "Online chess matches between students.", "Online", "2025"),

    atividade("Wall of Femme 2025", "cultura", 2025, universidade, 0,
        ["cognitive-flexibility", "communication", "global-intercultural-competence"],
        "Promoting women's perspectives and creative expression.", "In person", "2025"),

    atividade("Volunteering Camp 2025", "voluntariado", 2025, universidade, 2,
        ["global-intercultural-competence", "self-management", "teamworking"],
        "Students worked together on community projects.", "In person", "2025"),

    atividade("Palio 2025", "desporto", 2025, universidade, 1,
        ["teamworking", "communication", "global-intercultural-competence"],
        "Friendly university sporting competition.", "In person", "2025"),

    atividade("Virtual Escape Room 2024", "jogos", 2024, universidade, 4,
        ["problem-solving", "teamworking", "digital-competence"],
        "Students solved virtual challenges together.", "Online", "2024"),

    atividade("Alliance Games 2024", "desporto", 2024, universidade, 1,
        ["teamworking", "communication", "self-management"],
        "International sporting activities.", "In person", "2024"),

    atividade("EUNICE Week", "ciencia", 2023, universidade, 5,
        ["communication", "cognitive-flexibility", "global-intercultural-competence"],
        "A week of cultural and educational activities.", "In person", "2023"),

    atividade("E-Chess Tournament", "jogos", 2023, universidade, 4,
        ["problem-solving", "digital-competence", "communication"],
        "International online chess competition.", "Online", "2023"),

    atividade("Film Club", "cultura", 2024, "UC", 0,
        ["problem-solving", "communication", "cognitive-flexibility"],
        "European films and student discussions.", "In person", "Monthly · 2024/25"),

    atividade("Entrepreneurship Week", "ciencia", 2024, "PUT", 8,
        ["self-management", "cognitive-flexibility", "digital-competence", "technical-competence"],
        "Developing creative business ideas and projects.", "In person", "7–11 October 2024")
];

// Categorias

var categorias = {
    cultura: "Culture &amp; Arts",
    desporto: "Sports &amp; Competition",
    voluntariado: "Volunteering &amp; Community",
    musica: "Music &amp; Media",
    jogos: "Games &amp; Technology",
    ciencia: "Science &amp; Entrepreneurship"
};

var chavesCategorias = [
    "cultura", "desporto", "voluntariado",
    "musica", "jogos", "ciencia"
];

// Competências

var competencias = {
    "teamworking": "Teamworking",
    "communication": "Communication",
    "self-management": "Self-management",
    "cognitive-flexibility": "Cognitive flexibility",
    "global-intercultural-competence": "Global intercultural competency",
    "problem-solving": "Problem solving",
    "digital-competence": "Digital competency",
    "technical-competence": "Technical competency"
};

// Estado inicial

var anosSelecionados = [false, false, false, false];
var categoriaSelecionada = "";
var limite = 6;
var botaoAnterior = null;

// Filtros

function escolherAno(ano) {
    if (ano == 0) {
        anosSelecionados = [false, false, false, false];
    } else {
        anosSelecionados[ano - 2023] = !anosSelecionados[ano - 2023];
    }

    reiniciarLista();
}

function escolherCategoria(categoria) {
    categoriaSelecionada = categoria;
    reiniciarLista();
}

function reiniciarLista() {
    limite = 6;
    fecharDetalhes();
    atualizarAtividades();
}

function mostrarMais() {
    limite = limite + 6;
    atualizarAtividades();
}

// Ordenação

function compararAtividades(a, b) {
    var ordem = document.getElementById("sort").value;

    if (ordem == "az") {
        if (a.titulo.toLowerCase() < b.titulo.toLowerCase()) return -1;
        if (a.titulo.toLowerCase() > b.titulo.toLowerCase()) return 1;
        return 0;
    }

    if (ordem == "za") {
        if (a.titulo.toLowerCase() > b.titulo.toLowerCase()) return -1;
        if (a.titulo.toLowerCase() < b.titulo.toLowerCase()) return 1;
        return 0;
    }

    return b.ano - a.ano;
}

// Criar etiquetas das competências

function criarEtiquetas(a) {
    var etiquetas = "";

    for (var i = 0; i < a.competencias.length; i++) {
        var chave = a.competencias[i];
        etiquetas += '<li class="' + chave + '">' +
            competencias[chave] + '</li>';
    }

    return etiquetas;
}

// Criar cartão

function criarCartao(a, indice) {
    return '<article class="activity-card" onclick="abrirDetalhes(' + indice + ')">' +
        '<div class="card-photo">' +
        '<img src="' + a.foto + '" alt="">' +
        '</div>' +
        '<div class="card-content">' +
        '<p class="card-category">' + categorias[a.categoria] + '</p>' +
        '<h2><button class="card-title" id="cartao-' + indice + '">' +
        a.titulo + '</button></h2>' +
        '<p class="card-date">' + a.data + ' · ' + a.formato + '</p>' +
        '<p class="card-university">' + a.universidade + '</p>' +
        '<ul class="card-tags">' + criarEtiquetas(a) + '</ul>' +
        '</div></article>';
}

// Abrir popup

function abrirDetalhes(indice) {
    var a = atividades[indice];

    document.getElementById("detail-photo").src = a.foto;
    document.getElementById("detail-photo").alt = a.titulo;

    document.getElementById("detail-category").innerHTML =
        categorias[a.categoria];

    document.getElementById("detail-title").innerHTML = a.titulo;

    document.getElementById("detail-meta").innerHTML =
        a.data + " · " + a.formato + " · " + a.universidade;

    document.getElementById("detail-description").innerHTML =
        a.descricao;

    document.getElementById("detail-tags").innerHTML =
        criarEtiquetas(a);

    document.getElementById("activity-detail").style.display = "flex";

    document.body.style.overflow = "hidden";

    botaoAnterior = document.getElementById("cartao-" + indice);
    document.getElementById("close-detail").focus();
}

// Fechar popup

function fecharDetalhes() {
    document.getElementById("activity-detail").style.display = "none";
    document.body.style.overflow = "";

    if (botaoAnterior != null) {
        botaoAnterior.focus();
        botaoAnterior = null;
    }
}

// Fechar ao clicar no fundo

function clicarFundo(evento) {
    if (evento.target == document.getElementById("activity-detail")) {
        fecharDetalhes();
    }
}

// Controlar o teclado no popup

function teclaPopup(evento) {
    if (evento.key == "Escape") {
        fecharDetalhes();
    }

    if (evento.key == "Tab") {
        evento.preventDefault();
        document.getElementById("close-detail").focus();
    }
}

// Atualizar as atividades

function atualizarAtividades() {
    var texto = document.getElementById("search").value.toLowerCase();
    var resultados = [];
    var contagens = [0, 0, 0, 0, 0, 0];
    var total = 0;
    var todosAnos = true;

    for (var i = 0; i < 4; i++) {
        var botao = document.getElementById("year-" + (2023 + i));
        botao.className = "";

        if (anosSelecionados[i]) {
            botao.className = "active";
            todosAnos = false;
        }
    }

    document.getElementById("all-years").className = "";

    if (todosAnos) {
        document.getElementById("all-years").className = "active";
    }

    // Pesquisa e filtros

    for (var i = 0; i < atividades.length; i++) {
        var a = atividades[i];
        var palavras = a.titulo + " " + a.descricao + " " + a.universidade;

        if ((todosAnos || anosSelecionados[a.ano - 2023]) &&
            palavras.toLowerCase().indexOf(texto) != -1) {

            total++;

            for (var j = 0; j < chavesCategorias.length; j++) {
                if (chavesCategorias[j] == a.categoria) {
                    contagens[j]++;
                }
            }

            if (categoriaSelecionada == "" || categoriaSelecionada == a.categoria) {
                resultados.push(a);
            }
        }
    }

    // Atualizar números das categorias

    document.getElementById("count-all").innerHTML = total;
    document.getElementById("all-categories").className = "";

    if (categoriaSelecionada == "") {
        document.getElementById("all-categories").className = "active";
    }

    for (var i = 0; i < chavesCategorias.length; i++) {
        var categoria = chavesCategorias[i];
        var botao = document.getElementById("category-" + categoria);

        document.getElementById("count-" + categoria).innerHTML = contagens[i];
        botao.className = "";

        if (categoriaSelecionada == categoria) {
            botao.className = "active";
        }
    }

    // Apresentar os cartões

    resultados.sort(compararAtividades);

    var html = "";
    var quantidade = 0;

    for (var i = 0; i < resultados.length && i < limite; i++) {
        var indice = atividades.indexOf(resultados[i]);
        html += criarCartao(resultados[i], indice);
        quantidade++;
    }

    document.getElementById("cards").innerHTML = html;

    document.getElementById("results-count").innerHTML =
        resultados.length + " activities";

    if (resultados.length == 1) {
        document.getElementById("results-count").innerHTML = "1 activity";
    }

    document.getElementById("visible-count").innerHTML =
        "Showing " + quantidade + " of " + resultados.length;

    document.getElementById("empty").style.display = "none";
    document.getElementById("load-more").style.display = "none";

    if (quantidade == 0) {
        document.getElementById("empty").style.display = "block";
    }

    if (quantidade < resultados.length) {
        document.getElementById("load-more").style.display = "block";
    }
}

// Menu para telemóveis

function abrirMenu() {
    var menu = document.getElementById("main-nav");

    if (menu.style.display == "flex") {
        menu.style.display = "";
    } else {
        menu.style.display = "flex";
    }
}

// Apresentar as primeiras seis atividades

atualizarAtividades();
