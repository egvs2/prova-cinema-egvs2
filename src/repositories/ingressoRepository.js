import prisma from '../prisma.js';

export async function criar(clienteId, sessaoId) {
  return prisma.ingresso.create({
    data: { clienteId: Number(clienteId), sessaoId: Number(sessaoId) },
  });
}

export async function buscarPorPar(clienteId, sessaoId) {
  return prisma.ingresso.findUnique({
    where: {
      clienteId_sessaoId: {
        clienteId: Number(clienteId),
        sessaoId: Number(sessaoId),
      },
    },
  });
}

export async function contarPorSessao(sessaoId) {
  return prisma.ingresso.count({
    where: { sessaoId: Number(sessaoId) },
  });
}