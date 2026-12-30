
const express = require('express');
const qrcode = require('qrcode-terminal');

const app = express();

app.get('/', (req, res) => {
  res.send('🤖 Natsu-Bot está online!');
});

const PORTA = process.env.PORT || 3000;

app.listen(PORTA, '0.0.0.0', () => {
  console.log('🤖 Natsu-Bot está online!');
});

async function iniciarBot() {
  const {
    default: makeWASocket,
    useMultiFileAuthState,
    DisconnectReason
  } = await import('@whiskeysockets/baileys');

  const { state, saveCreds } =
    await useMultiFileAuthState('./auth_info_baileys');

  const sock = makeWASocket({
    auth: state,
    printQRInTerminal: false
  });

  sock.ev.on('creds.update', saveCreds);

  sock.ev.on('connection.update', (update) => {
    const { connection, qr, lastDisconnect } = update;

    if (qr) {
      console.log('📱 ESCANEIE O QR CODE:');
      qrcode.generate(qr, { small: true });
    }

    if (connection === 'open') {
      console.log('✅ WhatsApp conectado!');
    }

    if (connection === 'close') {
      const status = lastDisconnect?.error?.output?.statusCode;

      if (status !== DisconnectReason.loggedOut) {
        console.log('Reconectando...');
        setTimeout(iniciarBot, 5000);
      } else {
        console.log('Sessão desconectada. Será necessário autenticar novamente.');
      }
    }
  });

  sock.ev.on('messages.upsert', async ({ messages }) => {
    const msg = messages[0];

    if (!msg.message || msg.key.fromMe) return;

    const grupo = msg.key.remoteJid;

    if (!grupo.endsWith('@g.us')) return;

    const texto =
      msg.message.conversation ||
      msg.message.extendedTextMessage?.text ||
      '';

    const comandos = {
      '/start': '✅ Natsu-Bot ativado! Use /ajuda.',
      '/ajuda': `📋 COMANDOS:
      
/start - Iniciar bot
/ajuda - Mostrar ajuda
/regras - Regras do grupo
/info - Sobre o bot`,

      '/regras': `📜 REGRAS DO GRUPO:

✅ Respeite os membros
❌ Sem spam
❌ Sem conteúdo inadequado`,

      '/info': '🤖 Natsu-Bot • Versão 1.0'
    };

    if (comandos[texto.trim()]) {
      await sock.sendMessage(grupo, {
        text: comandos[texto.trim()]
      });
    }
  });
}

iniciarBot().catch(console.error);
