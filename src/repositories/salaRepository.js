import prisma from '../prisma.js';

export async function criar(dados) {
  return prisma.sala.create({
    data: { nome: dados.nome, complexo: dados.complexo },
  });
}

export async function listarTodas() {
  return prisma.sala.findMany();
}

export async function buscarPorId(id) {
  return prisma.sala.findUnique({ where: { id: Number(id) } });
}