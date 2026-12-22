export default function criarSalaService(salaRepository) {
  return {
    async criarSala(dados) {
      return salaRepository.criar(dados);
    },
    async listarSalas() {
      return salaRepository.listarTodas();
    },
  };
}