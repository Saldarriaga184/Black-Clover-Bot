export async function autoReaccion(sock, m, body) {
    const text = body.toLowerCase();
    let emoji = null;
    if (text.includes('jaja') || text.includes('xd')) emoji = '😂';
    else if (text.includes('black clover') || text.includes('asta')) emoji = '🍀';
    else if (text.includes('gracias') || text.includes('buen bot')) emoji = '❤️';
    else if (text.includes('fuego') || text.includes('épico') || text.includes('free fire')) emoji = '🔥';
    else if (text.includes('triste') || text.includes('llorar')) emoji = '😢';

    if (emoji) {
        await sock.sendMessage(m.key.remoteJid, { react: { text: emoji, key: m.key } });
    }
}
