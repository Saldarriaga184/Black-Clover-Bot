import fs from 'fs';
import { downloadContentFromMessage } from '@whiskeysockets/baileys';
import { Sticker, StickerTypes } from 'wa-sticker-formatter';
import { config } from '../config.js';

export async function handleStickers(sock, m, from, command) {
    if (command !== 's' && command !== 'sticker') return;

    const quoted = m.message?.extendedTextMessage?.contextInfo?.quotedMessage || m.message;
    const isImage = quoted?.imageMessage;
    const isVideo = quoted?.videoMessage;

    if (!isImage && !isVideo) {
        return sock.sendMessage(from, { text: 'Responde a una *foto* o *video* (máx 10s) con `.s` para crear tu sticker.' }, { quoted: m });
    }

    try {
        const mediaType = isImage ? 'image' : 'video';
        const stream = await downloadContentFromMessage(isImage || isVideo, mediaType);
        let buffer = Buffer.from([]);
        for await (const chunk of stream) buffer = Buffer.concat([buffer, chunk]);

        const sticker = new Sticker(buffer, {
            pack: `${config.botName} • ${config.createdDate}`,
            author: config.creator,
            type: StickerTypes.FULL,
            quality: 70
        });

        await sock.sendMessage(from, await sticker.toMessage(), { quoted: m });

        // Enviar sonido al crear el sticker si existe el archivo
        if (fs.existsSync('./media/sticker_sfx.mp3')) {
            await sock.sendMessage(from, {
                audio: fs.readFileSync('./media/sticker_sfx.mp3'),
                mimetype: 'audio/mp4',
                ptt: true
            });
        }
    } catch {
        await sock.sendMessage(from, { text: 'Error al crear el sticker. Asegúrate de tener instalado ffmpeg en Termux.' }, { quoted: m });
    }
}
