import prisma from '../prisma.js';

export async function criar(dados) {
  return prisma.sessao.create({
    data: {
      filme: dados.filme,
      data: dados.data,
      lotacao: Number(dados.lotacao),
      salaId: Number(dados.salaId),
    },
    include: { sala: true },
  });
}

export async function listarTodas() {
  return prisma.sessao.findMany({
    include: { sala: true },
  });
}

export async function buscarPorId(id) {
  return prisma.sessao.findUnique({
    where: { id: Number(id) },
    include: { sala: true, ingressos: { include: { cliente: true } } },
  });
}