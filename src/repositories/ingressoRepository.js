import prisma from '../prisma.js';

export async function criar(dados) {
  return prisma.cliente.create({
    data: { nome: dados.nome, email: dados.email },
  });
}

export async function buscarPorEmail(email) {
  return prisma.cliente.findUnique({ where: { email } });
}

export async function buscarPorId(id) {
  return prisma.cliente.findUnique({ where: { id: Number(id) } });
}