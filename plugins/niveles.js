import fs from 'fs';

const dbPath = './niveles.json';
if (!fs.existsSync(dbPath)) fs.writeFileSync(dbPath, JSON.stringify({}));

function getDB() {
    return JSON.parse(fs.readFileSync(dbPath, 'utf-8'));
}

export async function addXP(sock, from, sender, m) {
    const db = getDB();
    if (!db[sender]) db[sender] = { xp: 0, level: 1 };
    db[sender].xp += Math.floor(Math.random() * 10) + 5;

    const needed = db[sender].level * 100;
    if (db[sender].xp >= needed) {
        db[sender].level += 1;
        await sock.sendMessage(from, {
            text: `🎉 ¡Felicidades @${sender.split('@')[0]}! Subiste al *Nivel ${db[sender].level}* en *Black Clover* 🍀`,
            mentions: [sender]
        }, { quoted: m });
    }
    fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
}

export async function handleNiveles(sock, m, from, sender, command) {
    const db = getDB();
    if (command === 'nivel') {
        const user = db[sender] || { xp: 0, level: 1 };
        await sock.sendMessage(from, {
            text: `📊 *Tu progreso:*\nUsuario: @${sender.split('@')[0]}\nNivel: *${user.level}*\nXP: *${user.xp}*`,
            mentions: [sender]
        }, { quoted: m });
    } else if (command === 'top') {
        const sorted = Object.entries(db).sort((a, b) => b[1].xp - a[1].xp).slice(0, 10);
        let text = '🏆 *TOP 10 NIVELES - BLACK CLOVER* 🏆\n\n';
        const mentions = [];
        sorted.forEach(([id, data], i) => {
            text += `${i + 1}. @${id.split('@')[0]} — Nivel ${data.level} (${data.xp} XP)\n`;
            mentions.push(id);
        });
        await sock.sendMessage(from, { text, mentions }, { quoted: m });
    }
}
