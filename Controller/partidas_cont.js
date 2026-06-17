// Controller/partidas_cont.js
const PartidasController = {
    async carregarPartidas() {
        try {
            return await PartidasService.getAllPartidas();
        } catch (error) {
            console.error("Erro ao carregar partidas:", error);
            return [];
        }
    }
};