/*
 * ============================================================
 *  DATI DELL'ATTIVITÀ — è l'UNICO file da modificare
 *  per riusare il sito con un altro cliente.
 *  Dove un dato non è ancora certo lascia "[DA CONFERMARE]":
 *  il sito lo evidenzia in giallo così non sfugge.
 * ============================================================
 */
window.SITE_DATA = {
  // Mostra la fascia "Anteprima dimostrativa" in alto.
  // Metti false solo quando il titolare ha approvato e il sito diventa ufficiale.
  anteprima: true,

  nome: "M.G.F. Riparazioni Auto",
  categoria: "Officina di riparazione auto",   // riga sotto il nome
  citta: "Catania",

  indirizzo: {
    via: "Via S. Giuseppe alla Rena 128",
    cap: "95121",
    citta: "Catania",
  },

  // Telefono: "mostrato" è come si legge, "chiamata" è il numero per il tasto (con +39).
  telefono: {
    mostrato: "095 723 2089",
    chiamata: "+390957232089",
  },

  // WhatsApp: solo cifre con prefisso internazionale, es. "393331234567".
  // Finché resta vuoto, il pulsante appare come segnaposto e non funziona.
  whatsapp: "", // [DA SOSTITUIRE: il numero va confermato dal titolare]
  whatsappMessaggio: "Buongiorno, vi scrivo dal sito per un'informazione.",

  email: "mgfriparazione@tiscali.it",

  partitaIva: "[DA CONFERMARE]",

  // Orari: per ogni giorno una lista di fasce ["apertura", "chiusura"].
  // Lista vuota [] = chiuso.
  orari: [
    { giorno: "Lunedì",    fasce: [["09:30", "12:30"], ["15:30", "18:00"]] },
    { giorno: "Martedì",   fasce: [["09:30", "12:30"], ["15:30", "18:00"]] },
    { giorno: "Mercoledì", fasce: [["09:30", "12:30"], ["15:30", "18:00"]] },
    { giorno: "Giovedì",   fasce: [["09:30", "12:30"], ["15:30", "18:00"]] },
    { giorno: "Venerdì",   fasce: [["09:30", "12:30"], ["15:30", "18:00"]] },
    { giorno: "Sabato",    fasce: [] },
    { giorno: "Domenica",  fasce: [] },
  ],

  // Servizi: icona a scelta tra "chiave", "motore", "ruota", "batteria", "generico".
  servizi: [
    { titolo: "Riparazione auto", descrizione: "", icona: "chiave" },
    { titolo: "[DA CONFERMARE]", descrizione: "Servizio da indicare con il titolare.", icona: "generico" },
    { titolo: "[DA CONFERMARE]", descrizione: "Servizio da indicare con il titolare.", icona: "generico" },
    { titolo: "[DA CONFERMARE]", descrizione: "Servizio da indicare con il titolare.", icona: "generico" },
  ],
};
