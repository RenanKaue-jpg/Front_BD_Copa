// Controller/selecao_cont.js
const SelecaoController = {
    async carregarSelecoes() {
        try {
            return await SelecaoService.getAllSelecoes();
        } catch (error) {
            console.error("Erro ao carregar seleções:", error);
            return [];
        }
    },

    async buscarSelecao(id) {
        try {
            return await SelecaoService.getSelecaoById(id);
        } catch (error) {
            console.error("Erro ao buscar seleção:", error);
            return null;
        }
    }
};