// Service/partidas_cont.js
const PartidasService = {
    partidas: [
        {
            id: 1,
            team1: { nome: "Brasil", flag: "🇧🇷" },
            team2: { nome: "Argentina", flag: "🇦🇷" },
            data: "2026-07-15",
            horario: "20:00",
            estadio: "Estádio do Maracanã"
        },
        {
            id: 2,
            team1: { nome: "França", flag: "🇫🇷" },
            team2: { nome: "Inglaterra", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿" },
            data: "2026-07-16",
            horario: "17:00",
            estadio: "Estádio Beira-Rio"
        },
        {
            id: 3,
            team1: { nome: "Alemanha", flag: "🇩🇪" },
            team2: { nome: "Brasil", flag: "🇧🇷" },
            data: "2026-07-18",
            horario: "21:00",
            estadio: "Arena Corinthians"
        }
    ],

    async getAllPartidas() {
        await new Promise(resolve => setTimeout(resolve, 300));
        return [...this.partidas];
    }
};