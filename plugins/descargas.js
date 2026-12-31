export async function handleDescargas(sock, m, from, command, text) {
    const valid = ['yt', 'tiktok', 'ig', 'fb'];
    if (!valid.includes(command)) return;
    if (!text) return sock.sendMessage(from, { text: `Envía el enlace o nombre. Ejemplo: \`.${command} <url>\`` }, { quoted: m });

    await sock.sendMessage(from, {
        text: `⏳ Descargando desde *${command.toUpperCase()}*: ${text}\n*(Nota: Las APIs públicas de descarga cambian seguido; añade tu endpoint o usa yt-dlp en Termux para descargas sin límite)*`
    }, { quoted: m });
}
