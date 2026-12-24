const linkRegex = /chat\.whatsapp\.com\/(?:invite\/)?([0-9A-Za-z]{20,24})/i;

export async function antilinkHandler(sock, m, from, sender, body) {
    if (!linkRegex.test(body)) return false;
    try {
        const groupMetadata = await sock.groupMetadata(from);
        const isAdmin = groupMetadata.participants.find(p => p.id === sender)?.admin;
        if (isAdmin) return false; // No borra a admins

        await sock.sendMessage(from, { delete: m.key });
        await sock.sendMessage(from, { text: `⚠️ @${sender.split('@')[0]}, los enlaces de otros grupos están prohibidos en *Black Clover*.`, mentions: [sender] });
        return true;
    } catch {
        return false;
    }
}
