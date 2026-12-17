var ordemCompetencias = [
    "cognitive-flexibility",
    "communication",
    "digital-competence",
    "global-intercultural-competence",
    "problem-solving",
    "self-management",
    "teamworking",
    "technical-competence"
];

var filtroAtual = "";
var limite = 6;

function temCompetencia(atividade, filtro) {
    if (filtro === "") {
        return true;
    }

    for (var i = 0; i < atividade.competencias.length; i++) {
        if (atividade.competencias[i] === filtro) {
            return true;
        }
    }

    return false;
}

function criarFiltro(filtro, nome) {
    var total = 0;
    var classe = "";
    var ponto = "";
    var ativo = filtro === filtroAtual;

    for (var i = 0; i < atividades.length; i++) {
        if (temCompetencia(atividades[i], filtro)) {
            total++;
        }
    }

    if (ativo) {
        classe = "active";
    }

    if (filtro !== "") {
        ponto = '<span class="ponto-competencia ' + filtro + '" aria-hidden="true"></span>';
    }

    return '<button type="button" class="' + classe + '" aria-pressed="' + ativo +
        '" onclick="filtrar(\'' + filtro + '\')">' + ponto + nome +
        ' <span class="count">' + total + '</span></button>';
}

function criarFiltros() {
    var html = criarFiltro("", "View all");

    for (var i = 0; i < ordemCompetencias.length; i++) {
        var chave = ordemCompetencias[i];
        html = html + criarFiltro(chave, competencias[chave]);
    }

    document.getElementById("filtros").innerHTML = html;
}

function criarCartao(atividade) {
    var etiquetas = "";

    for (var i = 0; i < atividade.competencias.length; i++) {
        var chave = atividade.competencias[i];
        etiquetas = etiquetas + '<li class="' + chave + '">' + competencias[chave] + '</li>';
    }

    return '<article class="activity-card">' +
        '<div class="card-photo"><img src="' + atividade.foto + '" alt="" loading="lazy"></div>' +
        '<div class="card-content">' +
        '<p class="card-category">' + categorias[atividade.categoria] + '</p>' +
        '<h3>' + atividade.titulo + '</h3>' +
        '<p class="card-date">' + atividade.ano + ' · ' + atividade.formato + '</p>' +
        '<p class="card-university">' + atividade.universidade + '</p>' +
        '<ul class="card-tags">' + etiquetas + '</ul></div></article>';
}

function mostrarResultados() {
    var titulo = "All activities";
    var palavra = "activities";
    var total = 0;
    var visiveis = 0;
    var html = "";

    if (filtroAtual !== "") {
        titulo = competencias[filtroAtual];
    }

    for (var i = 0; i < atividades.length; i++) {
        if (temCompetencia(atividades[i], filtroAtual)) {
            total++;

            if (visiveis < limite) {
                html = html + criarCartao(atividades[i]);
                visiveis++;
            }
        }
    }

    if (total === 1) {
        palavra = "activity";
    }

    document.getElementById("titulo-resultados").innerHTML = titulo;
    document.getElementById("total-resultados").innerHTML = total + " " + palavra;
    document.getElementById("cartoes").innerHTML = html;
    document.getElementById("quantidade-visivel").innerHTML = "Showing " + visiveis + " of " + total;

    document.getElementById("sem-resultados").style.display = "none";
    document.getElementById("quantidade-visivel").style.display = "block";
    document.getElementById("mostrar-mais").style.display = "none";

    if (total === 0) {
        document.getElementById("sem-resultados").style.display = "block";
        document.getElementById("quantidade-visivel").style.display = "none";
    }

    if (visiveis < total) {
        document.getElementById("mostrar-mais").style.display = "inline-block";
    }
}

function filtrar(filtro) {
    filtroAtual = filtro;
    limite = 6;
    criarFiltros();
    mostrarResultados();
}

function mostrarMais() {
    limite = limite + 6;
    mostrarResultados();
}

function abrirMenu() {
    var menu = document.getElementById("main-nav");

    if (menu.style.display === "flex") {
        menu.style.display = "";
    } else {
        menu.style.display = "flex";
    }
}

criarFiltros();
mostrarResultados();
