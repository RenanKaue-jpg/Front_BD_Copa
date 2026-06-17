// Controller/jogadores_cont.js
const JogadoresController = {
    // Por enquanto só repassa do service (pode expandir depois)
    async carregarJogadoresDaSelecao(selecaoId) {
        const selecao = await SelecaoService.getSelecaoById(selecaoId);
        return selecao ? selecao.jogadores : [];
    }
};