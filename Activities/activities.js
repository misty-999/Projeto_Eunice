// Estado inicial dos filtros

var anosSelecionados = [false, false, false, false];
var categoriaSelecionada = "";
var limite = 6;

// Selecionar ano

function escolherAno(ano) {
    if (ano == 0) {
        anosSelecionados = [false, false, false, false];
    } else {
        anosSelecionados[ano - 2023] = !anosSelecionados[ano - 2023];
    }

    reiniciarLista();
}

// Selecionar categoria

function escolherCategoria(categoria) {
    categoriaSelecionada = categoria;
    reiniciarLista();
}

// Reiniciar lista

function reiniciarLista() {
    limite = 6;
    fecharDetalhes();
    atualizarAtividades();
}

// Mostrar mais atividades

function mostrarMais() {
    limite = limite + 6;
    atualizarAtividades();
}

// Ordenar atividades

function compararAtividades(a, b) {
    var ordem = document.getElementById("sort").value;

    if (ordem == "az") {
        if (a.titulo.toLowerCase() < b.titulo.toLowerCase()) {
            return -1;
        }

        if (a.titulo.toLowerCase() > b.titulo.toLowerCase()) {
            return 1;
        }

        return 0;
    }

    if (ordem == "za") {
        if (a.titulo.toLowerCase() > b.titulo.toLowerCase()) {
            return -1;
        }

        if (a.titulo.toLowerCase() < b.titulo.toLowerCase()) {
            return 1;
        }

        return 0;
    }

    return b.ano - a.ano;
}

// Criar etiquetas das competências

function criarEtiquetas(a) {
    var etiquetas = "";

    for (var i = 0; i < a.competencias.length; i++) {
        var chave = a.competencias[i];

        etiquetas = etiquetas + '<li class="' + chave + '">' +
            competencias[chave] + '</li>';
    }

    return etiquetas;
}

// Criar cartão de uma atividade

function criarCartao(a, indice) {
    return '<article class="activity-card" onclick="abrirDetalhes(' + indice + ')">' +
        '<div class="card-photo">' +
        '<img src="' + a.foto + '" alt="">' +
        '</div>' +
        '<div class="card-content">' +
        '<p class="card-category">' + categorias[a.categoria] + '</p>' +
        '<h2><button class="card-title">' + a.titulo + '</button></h2>' +
        '<p class="card-date">' + a.ano + ' · ' + a.formato + '</p>' +
        '<p class="card-university">' + a.universidade + '</p>' +
        '<ul class="card-tags">' + criarEtiquetas(a) + '</ul>' +
        '</div></article>';
}

// Abrir popup

function abrirDetalhes(indice) {
    var a = atividades[indice];

    document.getElementById("detail-photo").src = a.foto;
    document.getElementById("detail-photo").alt = a.titulo;
    criarBotoesFotos(indice);

    document.getElementById("detail-category").innerHTML =
        categorias[a.categoria];

    document.getElementById("detail-title").innerHTML = a.titulo;

    document.getElementById("detail-meta").innerHTML =
        a.ano + " · " + a.formato + " · " + a.universidade;

    document.getElementById("detail-description").innerHTML =
        a.descricao;

    document.getElementById("detail-tags").innerHTML =
        criarEtiquetas(a);

    document.getElementById("activity-detail").style.display = "flex";
}

// Criar um botão para cada imagem da atividade.
function criarBotoesFotos(indice) {
    var titulo = atividades[indice].titulo;
    var quantidade = galerias[titulo].quantidade;
    var html = "";

    if (quantidade > 1) {
        for (var numero = 1; numero <= quantidade; numero++) {
            html = html + '<button type="button" class="pill" onclick="mudarFoto(' +
                indice + ', ' + numero + ')">Photo ' + numero + '</button>';
        }
    }

    document.getElementById("botoes-fotos").innerHTML = html;
}

function mudarFoto(indice, numero) {
    var titulo = atividades[indice].titulo;
    document.getElementById("detail-photo").src = fotoAtividade(titulo, numero);
}

// Fechar popup

function fecharDetalhes() {
    document.getElementById("activity-detail").style.display = "none";
}

// Atualizar atividades

function atualizarAtividades() {
    var texto = document.getElementById("search").value.toLowerCase();
    var resultados = [];
    var contagens = [0, 0, 0, 0, 0, 0];
    var total = 0;
    var todosAnos = true;

    // Atualizar os botões dos anos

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

    // Atualizar os números das categorias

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

    // Ordenar os resultados

    resultados.sort(compararAtividades);

    // Apresentar os cartões

    var html = "";
    var quantidade = 0;

    for (var i = 0; i < resultados.length && i < limite; i++) {
        var indice = atividades.indexOf(resultados[i]);

        html = html + criarCartao(resultados[i], indice);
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

    // Mostrar ou esconder elementos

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

// Apresentar atividades quando a página abre

atualizarAtividades();
