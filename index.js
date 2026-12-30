const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('🤖 Natsu-Bot está online!');
});

console.log('🤖 Natsu-Bot está online!');

const comandos = {
  '/start': '✅ Bot ativado! Use /ajuda para ver os comandos',
  '/ajuda': `📋 Comandos disponíveis:
/start - Iniciar bot
/ajuda - Mostrar ajuda
/regras - Regras do grupo
/info - Sobre o bot`,
  '/regras': `📜 Regras:
✅ Respeite os membros
❌ Sem spam
❌ Sem conteúdo inadequado`,
  '/info': '🤖 Natsu-Bot • Versão 1.0'
};

const PORTA = process.env.PORT || 3000;
app.listen(PORTA, '0.0.0.0', () => {
  console.log(`Rodando na porta ${PORTA}`);
});
