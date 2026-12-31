export async function handleGrupo(sock, m, from, sender, command, text, isGroup) {
    if (!isGroup) return;
    if (command === 'tagall' || command === 'todos') {
        const meta = await sock.groupMetadata(from);
        const mentions = meta.participants.map(p => p.id);
        let msg = `📢 *MENCIÓN GENERAL*\n${text ? `Mensaje: ${text}\n\n` : '\n'}`;
        mentions.forEach(id => { msg += `• @${id.split('@')[0]}\n`; });
        await sock.sendMessage(from, { text: msg, mentions }, { quoted: m });
    } else if (command === 'abrir') {
        await sock.groupSettingUpdate(from, 'not_announcement');
        await sock.sendMessage(from, { text: '🔓 *Grupo abierto.* Todos pueden escribir.' }, { quoted: m });
    } else if (command === 'cerrar') {
        await sock.groupSettingUpdate(from, 'announcement');
        await sock.sendMessage(from, { text: '🔒 *Grupo cerrado.* Solo administradores pueden escribir.' }, { quoted: m });
    }
}
