# Portfolio — Riccardo Bibbò

Sito statico (HTML + CSS + JavaScript puro, nessuna dipendenza, nessun build). Il sito vive nella cartella `docs/`.

## Provarlo in locale con VS Code
1. Apri questa cartella in VS Code (`File > Apri cartella`).
2. Installa l'estensione **Live Server** (te la suggerisce VS Code).
3. Tasto destro su `docs/index.html` > **Open with Live Server**.

## Modificare i contenuti
Tutto è in **`docs/js/data.js`**: contatti, stack, percorso formativo, testi IT/EN.
- `github` / `linkedin`: compila i campi e i pulsanti compaiono da soli.
- `PROGETTI`: aggiungi i tuoi lavori (c'è un esempio nel file) e la sezione compare da sola.
- Foto: `docs/assets/riccardo.jpg` · CV: `docs/assets/CV_Riccardo_Bibbo.pdf`.

## Pubblicare con GitHub Pages (GitHub Desktop)
1. GitHub Desktop > `File > Add local repository…` > scegli questa cartella > se chiede di creare il repository, conferma.
2. In basso a sinistra scrivi un messaggio (es. "Primo commit") > **Commit to main**.
3. **Publish repository**: togli la spunta da "Keep this code private" (Pages gratuito richiede un repository pubblico) > Publish.
4. Su github.com apri il repository > `Settings > Pages` > "Build and deployment": Source **Deploy from a branch**, Branch **main**, cartella **/docs** > Save.
5. Dopo 1–2 minuti il sito è su `https://TUO-UTENTE.github.io/NOME-REPOSITORY/`.

Per un indirizzo più corto, chiama il repository `TUO-UTENTE.github.io`: il sito sarà su `https://TUO-UTENTE.github.io/`.

Per aggiornare: modifica i file, poi in GitHub Desktop **Commit to main** e **Push origin**.

## Sicurezza e protezione
- Attiva l'autenticazione a due fattori sul tuo account GitHub.
- Il sito ha una Content-Security-Policy nel codice e non usa cookie, tracker o servizi esterni.
- GitHub Pages non permette header personalizzati: non è possibile impedire l'incorporamento del sito in altri siti né il collegamento diretto a immagini e font. Il sito resta protetto da licenza "tutti i diritti riservati" (`LICENSE`).
- Il codice di un sito è comunque sempre visibile nel browser: nessuna tecnica lo impedisce davvero.
