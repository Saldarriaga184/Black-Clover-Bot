import axios from 'axios';

export async function handleUtilidades(sock, m, from, command, text) {
    if (command === 'clima') {
        if (!text) return sock.sendMessage(from, { text: 'Ejemplo: `.clima Quinindé`' }, { quoted: m });
        try {
            const res = await axios.get(`https://wttr.in/${encodeURIComponent(text)}?format=3`);
            await sock.sendMessage(from, { text: `🌤️ *Clima actual:* ${res.data}` }, { quoted: m });
        } catch {
            await sock.sendMessage(from, { text: 'No se pudo obtener el clima en este momento.' }, { quoted: m });
        }
    } else if (command === 'ia') {
        if (!text) return sock.sendMessage(from, { text: 'Ejemplo: `.ia ¿Qué es Black Clover?`' }, { quoted: m });
        await sock.sendMessage(from, { text: `🤖 *Black Clover IA:* Procesando tu pregunta: "${text}"\n*(Conecta aquí tu API key gratuita de Gemini o Pollinations para respuestas dinámicas)*` }, { quoted: m });
    }
}
