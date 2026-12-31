import { config } from '../config.js';

export async function handleInfoCreador(sock, m, from, command) {
    if (command !== 'creador' && command !== 'donar') return;
    const msg = `👑 *INFO DEL CREADOR* 👑
• *Nombre:* ${config.creator}
• *Cumpleaños:* ${config.birthday}
• *Bot:* ${config.botName} (Creado el ${config.createdDate})

🌐 *REDES SOCIALES*
• Instagram: ${config.redes.instagram}
• TikTok: ${config.redes.tiktok}
• Facebook: ${config.redes.facebook}
• YouTube: ${config.redes.youtube}
• Free Fire ID: ${config.redes.freefireID}

💸 *DONACIONES Y APOYO*
• ${config.donaciones.pichincha}
• PayPal: ${config.donaciones.paypal}

🙏 ¡Muchísimas gracias por apoyar el proyecto *${config.botName}*!`;
    await sock.sendMessage(from, { text: msg }, { quoted: m });
}
