const frases = [
    "No importa cuántas veces caigas, lo importante es cuántas veces te levantas. ¡Supera tus límites!",
    "Tu único límite eres tú mismo. Cree en tu magia.",
    "El éxito es la suma de pequeños esfuerzos repetidos día tras día.",
    "No dejes que el miedo decida tu futuro. ¡Atrévete a brillar!",
    "Cada día es una nueva oportunidad para ser mejor que ayer."
];

export async function handleFrases(sock, m, from, command) {
    if (command !== 'frase' && command !== 'motivacion') return;
    const randomFrase = frases[Math.floor(Math.random() * frases.length)];
    await sock.sendMessage(from, {
        image: { url: 'https://picsum.photos/600/400' },
        caption: `✨ *FRASE MOTIVADORA* ✨\n\n"${randomFrase}"`
    }, { quoted: m });
}
