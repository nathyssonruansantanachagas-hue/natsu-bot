const express = require('express');
const app = express();
app.use(express.json());

console.log('🤖 Natsu-Bot está online!');

const comandos = {
  '/start': '✅ Bot ativado! Use /ajuda para ver os comandos.',
  '/ajuda': `📋 Comandos disponíveis:
/start - Iniciar bot
/ajuda - Mostrar ajuda
/regras - Regras do grupo
/info - Sobre o bot`,
  '/regras': `📜 Regras:
✅ Respeite os membros
🚫 Sem spam
🚫 Sem conteúdo inadequado`,
  '/info': '🤖 Natsu-Bot • Versão 1.0'
};

app.post('/webhook', (req, res) => {
  const texto = req.body.message?.text || '';
  const resposta = comandos[texto.toLowerCase()] || null;
  
  if (resposta) {
    console.log(`Comando recebido: ${texto}`);
  }
  res.sendStatus(200);
});

const PORTA = process.env.PORT || 3000;
app.listen(PORTA, () => {
  console.log(`🚀 Servidor rodando na porta ${PORTA}`);
});
