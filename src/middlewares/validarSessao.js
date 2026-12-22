export default function validarSessao(req, res, next) {
  const { filme, data, lotacao, salaId } = req.body;
  const regexData = /^\d{4}-\d{2}-\d{2}$/;

  if (!filme || typeof filme !== 'string' || filme.trim() === '') {
    return res.status(400).json({ erro: 'O campo filme é obrigatório.' });
  }
  if (!data || typeof data !== 'string' || !regexData.test(data.trim())) {
    return res.status(400).json({ erro: 'O campo data deve estar no formato AAAA-MM-DD.' });
  }
  if (!Number.isInteger(lotacao) || lotacao <= 0) {
    return res.status(400).json({ erro: 'O campo lotacao deve ser um número inteiro maior que zero.' });
  }
  if (!Number.isInteger(salaId) || salaId <= 0) {
    return res.status(400).json({ erro: 'O campo salaId deve ser um inteiro válido.' });
  }

  req.body.filme = filme.trim();
  req.body.data = data.trim();
  return next();
}