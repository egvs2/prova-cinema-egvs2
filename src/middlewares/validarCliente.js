export default function validarCliente(req, res, next) {
  const { nome, email } = req.body;
  if (!nome || typeof nome !== 'string' || nome.trim() === '') {
    return res.status(400).json({ erro: 'O campo nome é obrigatório.' });
  }
  if (!email || typeof email !== 'string' || !email.includes('@')) {
    return res.status(400).json({ erro: 'O campo email é inválido.' });
  }
  req.body.nome = nome.trim();
  req.body.email = email.trim().toLowerCase();
  return next();
}