import makeWASocket, { useMultiFileAuthState, DisconnectReason, fetchLatestBaileysVersion } from '@whiskeysockets/baileys';
import pino from 'pino';
import fs from 'fs';
import chalk from 'chalk';
import qrcode from 'qrcode-terminal';
import { config } from './config.js';

// Importación de plugins
import { antilinkHandler } from './plugins/antilink.js';
import { autoReaccion } from './plugins/autoreaccion.js';
import { handleSubBot } from './plugins/subbot.js';
import { handleStickers } from './plugins/stickers.js';
import { handleFrases } from './plugins/frases.js';
import { handleOwner } from './plugins/owner.js';
import { handleDiversion } from './plugins/diversion.js';
import { handleNiveles, addXP } from './plugins/niveles.js';
import { handleGrupo } from './plugins/grupo.js';
import { handleUtilidades } from './plugins/utilidades.js';
import { handleDescargas } from './plugins/descargas.js';
import { handleInfoCreador } from './plugins/info_creador.js';

async function startBot() {
    const { state, saveCreds } = await useMultiFileAuthState('./session');
    const { version } = await fetchLatestBaileysVersion();

    const sock = makeWASocket({
        version,
        logger: pino({ level: 'silent' }),
        printQRInTerminal: false,
        auth: state,
        browser: ['Black Clover Bot', 'Chrome', '1.0.0']
    });

    sock.ev.on('creds.update', saveCreds);

    sock.ev.on('connection.update', (update) => {
        const { connection, lastDisconnect, qr } = update;
        if (qr) {
            console.log(chalk.cyan('\n📲 Escanea este código QR con tu WhatsApp:\n'));
            qrcode.generate(qr, { small: true });
        }
        if (connection === 'close') {
            const shouldReconnect = lastDisconnect?.error?.output?.statusCode !== DisconnectReason.loggedOut;
            console.log(chalk.yellow('Conexión cerrada. Reconectando...'), shouldReconnect);
            if (shouldReconnect) startBot();
        } else if (connection === 'open') {
            console.log(chalk.green(`\n✅ ¡${config.botName} conectado con éxito! Creador: ${config.creator}\n`));
        }
    });

    // Bienvenida y Despedida con Audio de Anime
    sock.ev.on('group-participants.update', async (anu) => {
        const { id, participants, action } = anu;
        for (let user of participants) {
            const tag = `@${user.split('@')[0]}`;
            if (action === 'add') {
                const msg = `👋 ¡Bienvenid@ ${tag}!\nHas entrado al grupo con la protección de *${config.botName}* 🍀\nCreador: *${config.creator}*\nFecha: ${config.createdDate}`;
                await sock.sendMessage(id, { text: msg, mentions: [user] });
                if (fs.existsSync('./media/bienvenida.mp3')) {
                    await sock.sendMessage(id, { audio: fs.readFileSync('./media/bienvenida.mp3'), mimetype: 'audio/mp4', ptt: true });
                }
            } else if (action === 'remove') {
                const msg = `👋 Adiós ${tag}, ¡ojalá regreses pronto a la orden de *${config.botName}*!`;
                await sock.sendMessage(id, { text: msg, mentions: [user] });
                if (fs.existsSync('./media/adios.mp3')) {
                    await sock.sendMessage(id, { audio: fs.readFileSync('./media/adios.mp3'), mimetype: 'audio/mp4', ptt: true });
                }
            }
        }
    });

    // Manejador de mensajes
    sock.ev.on('messages.upsert', async ({ messages }) => {
        const m = messages[0];
        if (!m.message || m.key.fromMe) return;

        const from = m.key.remoteJid;
        const sender = m.key.participant || from;
        const body = m.message.conversation || m.message.extendedTextMessage?.text || m.message.imageMessage?.caption || m.message.videoMessage?.caption || '';
        const isGroup = from.endsWith('@g.us');

        // 1. Auto-reacciones y sistema de XP/Niveles
        await autoReaccion(sock, m, body);
        if (isGroup && body.length > 0) await addXP(sock, from, sender, m);

        // 2. Antilink (solo en grupos)
        if (isGroup) {
            const blocked = await antilinkHandler(sock, m, from, sender, body);
            if (blocked) return;
        }

        if (!body.startsWith(config.prefix)) return;

        const args = body.slice(config.prefix.length).trim().split(/ +/);
        const command = args.shift().toLowerCase();
        const text = args.join(' ');
        const isOwner = config.ownerNumbers.includes(sender.split('@')[0]);

        // Menú principal con foto del bot
        if (command === 'menu' || command === 'help' || command === 'start') {
            const menuText = `🍀 *${config.botName.toUpperCase()} BOT* 🍀
👤 *Creador:* ${config.creator}
📅 *Creado:* ${config.createdDate}
🎂 *Cumpleaños del Creador:* ${config.birthday}

Hola @${sender.split('@')[0]}, ¡bienvenid@ a ${config.botName}!
${config.reglas}

━━━━━━━━━━━━━━━━
📥 *DESCARGAS*
• ${config.prefix}yt <link/texto>
• ${config.prefix}tiktok <link>
• ${config.prefix}ig <link>
• ${config.prefix}fb <link>

🎨 *STICKERS Y FRASES*
• ${config.prefix}s (Responde a foto/video -> crea sticker con audio)
• ${config.prefix}frase (Frase motivadora con imagen)

🎮 *DIVERSIÓN Y NIVELES*
• ${config.prefix}chiste
• ${config.prefix}adivinanza
• ${config.prefix}acertijo
• ${config.prefix}amor (¿Quién es el amor de mi vida?)
• ${config.prefix}nivel / ${config.prefix}top

🤖 *IA Y UTILIDADES*
• ${config.prefix}ia <pregunta>
• ${config.prefix}clima <ciudad>
• ${config.prefix}serbot (Conviértete en Sub-Bot)

👥 *GRUPOS*
• ${config.prefix}tagall / ${config.prefix}todos
• ${config.prefix}abrir / ${config.prefix}cerrar

👑 *CREADOR Y DONACIONES*
• ${config.prefix}creador (Redes, Free Fire, Donaciones Pichincha/PayPal)
• ${config.prefix}owner (Comandos exclusivos)
━━━━━━━━━━━━━━━━`;

            const imgPath = './media/logo.jpg';
            if (fs.existsSync(imgPath)) {
                await sock.sendMessage(from, { image: fs.readFileSync(imgPath), caption: menuText, mentions: [sender] }, { quoted: m });
            } else {
                await sock.sendMessage(from, { text: menuText, mentions: [sender] }, { quoted: m });
            }
            return;
        }

        // Ejecutar plugins
        await handleDescargas(sock, m, from, command, text);
        await handleStickers(sock, m, from, command);
        await handleFrases(sock, m, from, command);
        await handleDiversion(sock, m, from, command);
        await handleNiveles(sock, m, from, sender, command);
        await handleGrupo(sock, m, from, sender, command, text, isGroup);
        await handleUtilidades(sock, m, from, command, text);
        await handleSubBot(sock, m, from, command);
        await handleInfoCreador(sock, m, from, command);
        await handleOwner(sock, m, from, command, text, isOwner);
    });
}

startBot();
