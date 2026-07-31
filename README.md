# React Ricette

Progetto realizzato per l'esame finale del corso IFTS su React.

Un'applicazione web che permette di sfogliare un ricettario, visualizzando le ricette disponibili con ingredienti e procedimento, ordinandole in ordine alfabetico.

---

## Funzionalità

- **Home page** di benvenuto con collegamento rapido al ricettario
- **Elenco ricette** caricato dinamicamente da un'API esterna
- **Ordinamento** delle ricette per titolo (A-Z / Z-A)
- **Dettagli espandibili** per ogni ricetta: ingredienti (con badge per intolleranze/preferenze alimentari: vegano, vegetariano, senza glutine, senza lattosio) e procedimento passo-passo
- **Gestione stati di caricamento ed errore** durante il fetch dei dati
- **Pagina 404** personalizzata per rotte non esistenti
- **Routing** tra le pagine con React Router
- **Interfaccia responsive** basata su Bootstrap

---

## Tecnologie utilizzate

- [React](https://react.dev/)
- [React Router](https://reactrouter.com/)
- [Bootstrap 5](https://getbootstrap.com/)
- [Vite](https://vitejs.dev/) (build tool)

---

## Struttura del progetto

```text
react-ricette/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── Footer.jsx
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── Recipes.jsx
│   │   └── PageNotFound.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .gitignore
├── LICENSE
└── README.md
```

---

## Installazione e avvio in locale

1. Clona il repository
```bash
   git clone https://github.com/jacopo-nesti/React_Ricette
   cd react-ricette
```

2. Installa le dipendenze
```bash
   npm install
```

3. Avvia il server di sviluppo
```bash
   npm run dev
```

4. Apri il browser all'indirizzo indicato dal terminale (di solito `http://localhost:5173`)

---

## Note

Le ricette vengono recuperate da un'API esterna al momento del caricamento della pagina; è quindi necessaria una connessione internet attiva per visualizzarle correttamente.

---

## Autore

Progetto sviluppato per l'esame "React" IFTS Software Developer - Jacopo Nesti