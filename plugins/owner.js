export async function handleOwner(sock, m, from, command, text, isOwner) {
    if (command !== 'owner') return;
    if (!isOwner) return sock.sendMessage(from, { text: '⛔ Este comando es exclusivo de D.E.S.N-OFC17.' }, { quoted: m });
    await sock.sendMessage(from, { text: '👑 *Panel de Owner activo.* Puedes reiniciar o gestionar el bot desde Termux.' }, { quoted: m });
}
