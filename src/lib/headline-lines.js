// Frasi di titolo e introduzione: su desktop ognuna va sulla propria riga.
// Serve uno spazio dopo il segno, cosi' orari, decimali e domini restano uniti.
export const headlineLines = (text) => String(text || '').split(/(?<=[.?!:])(?=\s+\S)/);
