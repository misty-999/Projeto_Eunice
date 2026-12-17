// Fotografias por título da atividade. A primeira imagem é a capa.
var galerias = {
    "EUNICE Week": {
        "pasta": "2023/eunice-week",
        "quantidade": 2
    },
    "Alliance Games 2024": {
        "pasta": "2024/alliance-games",
        "quantidade": 4
    },
    "Virtual Escape Room 2024": {
        "pasta": "2024/virtual-escape-room",
        "quantidade": 1
    },
    "Alliance Games 2025": {
        "pasta": "2025/alliance-games",
        "quantidade": 4
    },
    "Day of Languages": {
        "pasta": "2025/day-of-languages",
        "quantidade": 1
    },
    "E-Chess": {
        "pasta": "2025/e-chess",
        "quantidade": 1
    },
    "EUNICE and Music Concert": {
        "pasta": "2025/eunice-and-music-concert",
        "quantidade": 2
    },
    "EUNICE On Route — Escape Room": {
        "pasta": "2025/eunice-on-route",
        "quantidade": 4
    },
    "Palio 2025": {
        "pasta": "2025/palio",
        "quantidade": 3
    },
    "Volunteering Camp 2025": {
        "pasta": "2025/volunteering-camp",
        "quantidade": 3
    },
    "Wall of Femme 2025": {
        "pasta": "2025/wall-of-femme",
        "quantidade": 3
    },
    "Celebration of Earth Day": {
        "pasta": "2026/earth-day",
        "quantidade": 3
    },
    "EUNICE Odyssey": {
        "pasta": "2026/eunice-odyssey",
        "quantidade": 2
    },
    "EUNICE Playlist": {
        "pasta": "2026/eunice-playlist",
        "quantidade": 1
    },
    "Football Tournament": {
        "pasta": "2026/football-tournament",
        "quantidade": 3
    },
    "International Women's Day": {
        "pasta": "2026/international-womens-day",
        "quantidade": 4
    },
    "Palio 2026": {
        "pasta": "2026/palio",
        "quantidade": 2
    },
    "EUNICE Running Day": {
        "pasta": "2026/running-day",
        "quantidade": 3
    },
    "Volunteering Camp — Green Makers": {
        "pasta": "2026/green-makers",
        "quantidade": 4
    },
    "Volunteering Camp — Community Action": {
        "pasta": "2026/community-action",
        "quantidade": 3
    }
};

function fotoAtividade(titulo, numero) {
    return "../Imagens/" + galerias[titulo].pasta + "/" + numero + ".jpg";
}
