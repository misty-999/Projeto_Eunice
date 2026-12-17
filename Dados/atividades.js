// Dados comuns das atividades

var universidade = "EUNICE partner university";

// Criar uma atividade

function atividade(titulo, categoria, ano, escola, competencias, descricao, formato) {
    return {
        titulo: titulo,
        categoria: categoria,
        ano: ano,
        universidade: escola,
        foto: fotoAtividade(titulo, 1),
        competencias: competencias,
        descricao: descricao,
        formato: formato
    };
}

// Lista das atividades

var atividades = [

    // Atividades de 2026

    atividade("International Women's Day", "cultura", 2026, universidade,
        ["communication", "global-intercultural-competence", "cognitive-flexibility"],
        "This shared celebration highlighted women's achievements, equality and inclusive participation across the EUNICE university community.", "In person"),

    atividade("Football Tournament", "desporto", 2026, "UMONS",
        ["teamworking", "self-management", "communication"],
        "Students connected through friendly football competition, active participation and team spirit within the wider EUNICE community.", "In person"),

    atividade("Celebration of Earth Day", "voluntariado", 2026, universidade,
        ["global-intercultural-competence", "teamworking", "self-management"],
        "This collaborative Earth Day initiative raised environmental awareness and encouraged responsible action and sustainable choices throughout the EUNICE alliance.", "In person"),

    atividade("EUNICE Odyssey", "jogos", 2026, universidade,
        ["problem-solving", "teamworking", "communication"],
        "This interactive alliance-wide journey brought students together to tackle challenges, explore new perspectives and collaborate across university communities.", "In person"),

    atividade("Palio 2026", "desporto", 2026, universidade,
        ["teamworking", "communication", "global-intercultural-competence"],
        "This spirited university tradition brought students together through friendly competition, shared identity and intercultural exchange.", "In person"),

    atividade("EUNICE Running Day", "desporto", 2026, universidade,
        ["self-management", "teamworking", "global-intercultural-competence"],
        "This community running initiative promoted movement, wellbeing and connection among students across the EUNICE alliance.", "In person"),

    atividade("EUNICE Playlist", "musica", 2026, universidade,
        ["cognitive-flexibility", "communication", "global-intercultural-competence"],
        "Students shared meaningful music and explored different cultures.", "In person"),

    atividade("Volunteering Camp — Green Makers", "voluntariado", 2026, universidade,
        ["global-intercultural-competence", "teamworking", "self-management"],
        "Students developed sustainable community projects.", "In person"),

    atividade("Volunteering Camp — Community Action", "voluntariado", 2026, universidade,
        ["teamworking", "global-intercultural-competence", "communication"],
        "Students participated in local volunteering projects.", "In person"),

    // Atividades de 2025

    atividade("Alliance Games 2025", "desporto", 2025, universidade,
        ["teamworking", "communication", "self-management"],
        "Students participated in sporting competitions.", "In person"),

    atividade("EUNICE and Music Concert", "musica", 2025, universidade,
        ["cognitive-flexibility", "teamworking", "communication"],
        "Celebrating music and cultural exchange.", "In person"),

    atividade("EUNICE On Route — Escape Room", "jogos", 2025, universidade,
        ["problem-solving", "teamworking", "communication"],
        "Teams solved clues and challenges together.", "In person"),

    atividade("Day of Languages", "cultura", 2025, universidade,
        ["global-intercultural-competence", "communication", "cognitive-flexibility"],
        "Discovering languages and different cultures.", "In person"),

    atividade("E-Chess", "jogos", 2025, universidade,
        ["problem-solving", "digital-competence", "communication"],
        "Online chess matches between students.", "Online"),

    atividade("Wall of Femme 2025", "cultura", 2025, universidade,
        ["cognitive-flexibility", "communication", "global-intercultural-competence"],
        "Promoting women's perspectives and creative expression.", "In person"),

    atividade("Volunteering Camp 2025", "voluntariado", 2025, universidade,
        ["global-intercultural-competence", "self-management", "teamworking"],
        "Students worked together on community projects.", "In person"),

    atividade("Palio 2025", "desporto", 2025, universidade,
        ["teamworking", "communication", "global-intercultural-competence"],
        "Friendly university sporting competition.", "In person"),

    // Atividades de 2024

    atividade("Virtual Escape Room 2024", "jogos", 2024, universidade,
        ["problem-solving", "teamworking", "digital-competence"],
        "Students solved virtual challenges together.", "Online"),

    atividade("Alliance Games 2024", "desporto", 2024, universidade,
        ["teamworking", "communication", "self-management"],
        "International sporting activities.", "In person"),

    // Atividades de 2023

    atividade("EUNICE Week", "ciencia", 2023, universidade,
        ["communication", "cognitive-flexibility", "global-intercultural-competence"],
        "A week of cultural and educational activities.", "In person")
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

