export default function criarSessaoService(sessaoRepository, salaRepository) {
  return {
    async criarSessao(dados) {
      const sala = await salaRepository.buscarPorId(dados.salaId);
      if (!sala) {
        const erro = new Error('Sala não encontrada.');
        erro.status = 404;
        throw erro;
      }
      return sessaoRepository.criar(dados);
    },
    async listarSessoes() {
      return sessaoRepository.listarTodas();
    },
    async listarClientesDaSessao(sessaoId) {
      const sessao = await sessaoRepository.buscarPorId(sessaoId);
      if (!sessao) {
        const erro = new Error('Sessão não encontrada.');
        erro.status = 404;
        throw erro;
      }
      return sessao.ingressos.map((ing) => ing.cliente);
    },
  };
}