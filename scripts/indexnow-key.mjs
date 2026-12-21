// Chiave IndexNow (non è un segreto: dimostra solo che il sito che la invia
// è lo stesso che ospita il file <chiave>.txt alla radice — per questo sta
// anche in `public/` ed è nel repo). Rigenerarla invalida il file pubblicato:
// se mai serve cambiarla, aggiornare insieme questa costante e il file in
// `public/`, poi ripubblicare.
export const INDEXNOW_KEY = 'f08ef46e92e0d7c63bbb686d2d9660f4';
export const INDEXNOW_KEY_LOCATION = `https://rush-ai.it/${INDEXNOW_KEY}.txt`;
