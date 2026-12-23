import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

import * as salaRepository from './src/repositories/salaRepository.js';
import * as sessaoRepository from './src/repositories/sessaoRepository.js';
import * as clienteRepository from './src/repositories/clienteRepository.js';
import * as ingressoRepository from './src/repositories/ingressoRepository.js';

import criarSalaService from './src/services/salaService.js';
import criarSessaoService from './src/services/sessaoService.js';
import criarClienteService from './src/services/clienteService.js';
import criarIngressoService from './src/services/ingressoService.js';

import validarSala from './src/middlewares/validarSala.js';
import validarSessao from './src/middlewares/validarSessao.js';
import validarCliente from './src/middlewares/validarCliente.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const salaService = criarSalaService(salaRepository);
const sessaoService = criarSessaoService(sessaoRepository, salaRepository);
const clienteService = criarClienteService(clienteRepository);
const ingressoService = criarIngressoService(
  ingressoRepository,
  clienteRepository,
  sessaoRepository
);

const app = express();
app.use(express.json());
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'src', 'views'));

// === NÚCLEO: API JSON ===
app.post('/api/salas', validarSala, async (req, res) => {
  try {
    const sala = await salaService.criarSala(req.body);
    return res.status(201).json(sala);
  } catch (err) {
    return res.status(err.status || 500).json({ erro: err.message });
  }
});

app.get('/api/salas', async (req, res) => {
  const salas = await salaService.listarSalas();
  return res.status(200).json(salas);
});

app.post('/api/sessoes', validarSessao, async (req, res) => {
  try {
    const sessao = await sessaoService.criarSessao(req.body);
    return res.status(201).json(sessao);
  } catch (err) {
    return res.status(err.status || 500).json({ erro: err.message });
  }
});

app.get('/api/sessoes', async (req, res) => {
  const sessoes = await sessaoService.listarSessoes();
  return res.status(200).json(sessoes);
});

// === NÚCLEO: TELA EJS ===
app.get('/', (req, res) => res.redirect('/sessoes'));

app.get('/sessoes', async (req, res) => {
  const sessoes = await sessaoService.listarSessoes();
  return res.render('sessoes', { sessoes });
});

// === BÔNUS: API JSON (N-N) ===
app.post('/api/clientes', validarCliente, async (req, res) => {
  try {
    const cliente = await clienteService.criarCliente(req.body);
    return res.status(201).json(cliente);
  } catch (err) {
    return res.status(err.status || 500).json({ erro: err.message });
  }
});

app.post('/api/ingressos', async (req, res) => {
  try {
    const ingresso = await ingressoService.venderIngresso(req.body);
    return res.status(201).json(ingresso);
  } catch (err) {
    return res.status(err.status || 500).json({ erro: err.message });
  }
});

app.get('/api/sessoes/:id/clientes', async (req, res) => {
  try {
    const clientes = await sessaoService.listarClientesDaSessao(req.params.id);
    return res.status(200).json(clientes);
  } catch (err) {
    return res.status(err.status || 500).json({ erro: err.message });
  }
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor rodando em http://localhost:${PORT}`));