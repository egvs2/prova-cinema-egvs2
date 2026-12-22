export default function criarClienteService(clienteRepository) {
  return {
    async criarCliente(dados) {
      const existente = await clienteRepository.buscarPorEmail(dados.email);
      if (existente) {
        const erro = new Error('E-mail já cadastrado.');
        erro.status = 409;
        throw erro;
      }
      return clienteRepository.criar(dados);
    },
  };
}