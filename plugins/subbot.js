import { config } from '../config.js';

export async function handleSubBot(sock, m, from, command) {
    if (command !== 'serbot' && command !== 'jadibot') return;
    await sock.sendMessage(from, {
        text: `🤖 *SISTEMA SUB-BOT (${config.botName})*\n\nPara vincularte como Sub-Bot:\n1. En Termux, clona el repositorio oficial de *${config.creator}*.\n2. Ejecuta \`npm start\` en una carpeta nueva.\n3. Escanea el código QR desde tu WhatsApp -> *Dispositivos vinculados*.`
    }, { quoted: m });
}
