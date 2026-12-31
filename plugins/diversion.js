import { config } from '../config.js';

const chistes = [
    "—¿Por qué los pájaros no usan Facebook? —Porque ya tienen Twitter.",
    "—Oye, ¿cuál es tu plato favorito y por qué? —Pues el hondo, porque cabe más comida.",
    "—¿Qué le dice un semáforo a otro? —¡No me mires que me estoy cambiando!",
    "—Mamá, en el colegio me dicen distraído. —Juanito, tú vives en la casa de al lado."
];

const adivinanzas = [
    "Blanca por dentro, verde por fuera. Si quieres que te lo diga, espera. *(La pera)*",
    "Tiene agujas pero no pincha, da vueltas pero no se marea. *(El reloj)*",
    "Vuelo de noche, duermo en el día y nunca verás plumas en el ala mía. *(El murciélago)*"
];

const acertijos = [
    "¿Qué cosa es que cuanto más le quitas, más grande se vuelve? *(Un agujero)*",
    "Si me nombras, desaparezco. ¿Qué soy? *(El silencio)*"
];

export async function handleDiversion(sock, m, from, command) {
    if (command === 'chiste') {
        const pick = chistes[Math.floor(Math.random() * chistes.length)];
        await sock.sendMessage(from, { text: `🤣 *CHISTE:*\n${pick}` }, { quoted: m });
    } else if (command === 'adivinanza') {
        const pick = adivinanzas[Math.floor(Math.random() * adivinanzas.length)];
        await sock.sendMessage(from, { text: `🤔 *ADIVINANZA:*\n${pick}` }, { quoted: m });
    } else if (command === 'acertijo') {
        const pick = acertijos[Math.floor(Math.random() * acertijos.length)];
        await sock.sendMessage(from, { text: `🧩 *ACERTIJO:*\n${pick}` }, { quoted: m });
    } else if (command === 'amor') {
        await sock.sendMessage(from, { text: `💖 *El amor de mi vida²⁰:*\n${config.loveOfMyLife}` }, { quoted: m });
    }
}
