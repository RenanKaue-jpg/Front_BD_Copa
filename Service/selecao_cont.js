// Service/selecao_cont.js
const SelecaoService = {
    // Simulação do banco de dados
    selecoes: [
        {
            id: 1,
            nome: "Brasil",
            flag: "🇧🇷",
            grupo: "A",
            jogadores: [
                { id: 1, nome: "Alisson", numero: 1, posicao: "Goleiro" },
                { id: 2, nome: "Marquinhos", numero: 4, posicao: "Zagueiro" },
                { id: 3, nome: "Thiago Silva", numero: 3, posicao: "Zagueiro" },
                { id: 4, nome: "Casemiro", numero: 5, posicao: "Volante" },
                { id: 5, nome: "Bruno Guimarães", numero: 8, posicao: "Meio-campo" },
                { id: 6, nome: "Rodrygo", numero: 11, posicao: "Atacante" },
                { id: 7, nome: "Vinicius Jr", numero: 7, posicao: "Atacante" },
                { id: 8, nome: "Endrick", numero: 9, posicao: "Atacante" }
            ]
        },
        {
            id: 2,
            nome: "Argentina",
            flag: "🇦🇷",
            grupo: "A",
            jogadores: [
                { id: 1, nome: "Emiliano Martínez", numero: 1, posicao: "Goleiro" },
                { id: 2, nome: "Cristian Romero", numero: 13, posicao: "Zagueiro" },
                { id: 3, nome: "Lionel Messi", numero: 10, posicao: "Atacante" },
                { id: 4, nome: "Lautaro Martínez", numero: 22, posicao: "Atacante" }
            ]
        },
        {
            id: 3,
            nome: "França",
            flag: "🇫🇷",
            grupo: "B",
            jogadores: [
                { id: 1, nome: "Kylian Mbappé", numero: 10, posicao: "Atacante" },
                { id: 2, nome: "Antoine Griezmann", numero: 7, posicao: "Meio-campo" },
                { id: 3, nome: "Hugo Lloris", numero: 1, posicao: "Goleiro" }
            ]
        },
        {
            id: 4,
            nome: "Inglaterra",
            flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
            grupo: "B",
            jogadores: [
                { id: 1, nome: "Harry Kane", numero: 9, posicao: "Atacante" },
                { id: 2, nome: "Jude Bellingham", numero: 10, posicao: "Meio-campo" }
            ]
        },
        {
            id: 5,
            nome: "Alemanha",
            flag: "🇩🇪",
            grupo: "C",
            jogadores: [
                { id: 1, nome: "Manuel Neuer", numero: 1, posicao: "Goleiro" },
                { id: 2, nome: "Jamal Musiala", numero: 10, posicao: "Meio-campo" }
            ]
        }
    ],

    async getAllSelecoes() {
        // Simula delay de rede
        await new Promise(resolve => setTimeout(resolve, 400));
        return [...this.selecoes];
    },

    async getSelecaoById(id) {
        await new Promise(resolve => setTimeout(resolve, 200));
        return this.selecoes.find(s => s.id === id);
    }
};