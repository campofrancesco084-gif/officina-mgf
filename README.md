# Sito vetrina riutilizzabile

Sito di una pagina sola, fatto con HTML, CSS e JavaScript semplice.
Non serve installare niente: si apre con doppio clic su `index.html`.

## File

| File | A cosa serve | Va modificato? |
|---|---|---|
| `data.js` | Tutti i dati dell'attività (nome, indirizzo, telefono, email, WhatsApp, orari, servizi) | **Sì, solo questo** |
| `index.html` | Struttura della pagina | No |
| `style.css` | Colori e grafica (i colori sono in cima, in `:root`) | Solo se vuoi cambiare colori |
| `script.js` | Prende i dati da `data.js` e riempie la pagina | No |

## Riusarlo per un altro cliente

1. Copia l'intera cartella e rinominala (es. `pizzeria-rossi`).
2. Apri `data.js` con un editor di testo (Blocco note va bene, meglio VS Code).
3. Cambia i valori tra virgolette. Regole:
   - Non cancellare virgolette, virgole e parentesi.
   - **Telefono**: `mostrato` è il numero come si legge (`095 123 4567`), `chiamata` è con il prefisso e senza spazi (`+390951234567`).
   - **WhatsApp**: solo cifre con `39` davanti, es. `"393331234567"`. Se lo lasci vuoto `""`, il pulsante resta un segnaposto che non funziona.
   - **Orari**: ogni giorno ha una lista di fasce. `[["09:00", "13:00"]]` = solo mattina; `[]` = chiuso.
   - **Servizi**: aggiungi o togli righe `{ titolo: ..., descrizione: ..., icona: ... }`. Icone disponibili: `chiave`, `motore`, `ruota`, `batteria`, `generico`.
   - Se un dato non è certo, scrivi `"[DA CONFERMARE]"`: nella pagina comparirà evidenziato in giallo.
4. Salva e ricarica `index.html` nel browser per controllare.
5. Per cambiare colori, modifica le righe `--accento`, `--grafite` ecc. in cima a `style.css`.

## Da anteprima a sito ufficiale

Quando il titolare approva e tutti i `[DA CONFERMARE]` sono stati sostituiti:

1. In `data.js` metti `anteprima: false` (sparisce la fascia gialla in alto).
2. In `index.html` **togli** la riga `<meta name="robots" content="noindex, nofollow">`, altrimenti Google non lo mostra.

Finché è un'anteprima lascia entrambe le cose come sono.

## Screenshot automatici (facoltativo)

Serve Node.js. Dalla cartella del progetto, in un primo terminale avvia un server locale (lascialo aperto):

```
npx -y http-server . -p 8124 -c-1
```

In un secondo terminale:

```
npx -y playwright install chromium
npx -y playwright screenshot --full-page --viewport-size=1366,800 http://localhost:8124 screenshot-desktop.png
npx -y playwright screenshot --full-page --device="Pixel 7" http://localhost:8124 screenshot-mobile.png
```

Nota: la scritta "Aperto ora / Chiuso ora" e la riga "oggi" negli orari dipendono dall'ora in cui fai lo screenshot.

## Screenshot a mano (senza programmi)

In Chrome o Edge:

1. Apri `index.html`, premi **F12**.
2. Premi **Ctrl+Shift+M** per la vista telefono e scegli un modello in alto (es. iPhone 12 Pro).
3. Premi **Ctrl+Shift+P**, scrivi `screenshot` e scegli **Capture full size screenshot**.
4. Per la versione PC, premi di nuovo **Ctrl+Shift+M** per tornare normale e ripeti il punto 3.

## Pubblicare gratis su GitHub Pages (solo dopo l'ok del titolare)

1. Crea un account gratuito su github.com.
2. In alto a destra **+ → New repository**. Nome, es. `officina-mgf`. Visibilità **Public** (Pages gratis richiede repository pubblico). Clicca **Create repository**.
3. Nella pagina del repository clicca **uploading an existing file**, trascina **il contenuto** della cartella (`index.html`, `style.css`, `script.js`, `data.js`; il README è facoltativo, gli screenshot non servono) e clicca **Commit changes**.
4. Vai su **Settings → Pages**. In *Build and deployment*, *Source*: **Deploy from a branch**; *Branch*: **main**, cartella **/ (root)**. **Save**.
5. Dopo 1-2 minuti il sito è su `https://TUO-NOME-UTENTE.github.io/officina-mgf/`.
6. Per aggiornarlo: apri il file nel repository, icona matita, modifica, **Commit changes**.

Nota: il repository pubblico rende visibili a chiunque i file. Non metterci nulla di riservato.
Un dominio proprio (es. `officinamgf.it`) si può collegare dopo da **Settings → Pages → Custom domain**; il dominio si paga a parte.
