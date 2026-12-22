export default function criarIngressoService(
  ingressoRepository,
  clienteRepository,
  sessaoRepository
) {
  return {
    async venderIngresso({ clienteId, sessaoId }) {
      const cliente = await clienteRepository.buscarPorId(clienteId);
      if (!cliente) {
        const erro = new Error('Cliente não encontrado.');
        erro.status = 404;
        throw erro;
      }
      const sessao = await sessaoRepository.buscarPorId(sessaoId);
      if (!sessao) {
        const erro = new Error('Sessão não encontrada.');
        erro.status = 404;
        throw erro;
      }
      const jaExiste = await ingressoRepository.buscarPorPar(clienteId, sessaoId);
      if (jaExiste) {
        const erro = new Error('Cliente já possui ingresso para esta sessão.');
        erro.status = 409;
        throw erro;
      }
      const vendidos = await ingressoRepository.contarPorSessao(sessaoId);
      if (vendidos >= sessao.lotacao) {
        const erro = new Error('Sessão lotada.');
        erro.status = 422;
        throw erro;
      }
      return ingressoRepository.criar(clienteId, sessaoId);
    },
  };
}