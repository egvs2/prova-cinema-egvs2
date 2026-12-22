export default function validarSala(req, res, next) {
  const { nome, complexo } = req.body;
  if (!nome || typeof nome !== 'string' || nome.trim() === '') {
    return res.status(400).json({ erro: 'O campo nome é obrigatório.' });
  }
  if (!complexo || typeof complexo !== 'string' || complexo.trim() === '') {
    return res.status(400).json({ erro: 'O campo complexo é obrigatório.' });
  }
  req.body.nome = nome.trim();
  req.body.complexo = complexo.trim();
  return next();
}