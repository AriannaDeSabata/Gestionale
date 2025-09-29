# Gestionale CRM

## Descrizione
Gestionale CRM è un'applicazione web che permette di tenere traccia dei clienti e dei progetti collegati ad essi.  
L'obiettivo è fornire uno strumento semplice ed efficiente per gestire le informazioni dei clienti, monitorare lo stato dei progetti e migliorare l'organizzazione del lavoro.

> ⚠️ **Attenzione:** questo progetto è attualmente in fase di sviluppo e nuove funzionalità saranno aggiunte progressivamente.

## Tecnologie utilizzate
- **Backend:** Node.js + Express  
- **Frontend:** React + Bootstrap + React Router DOM  
- **Database:** MongoDB  
- **Librerie:** axios

## Funzionalità principali
- Gestione clienti: creazione, modifica, cancellazione  
- Gestione progetti associati a ciascun cliente: creazione, modifica, cancellazione  
- Visualizzazione dettagli cliente e progetto  
- Dashboard con quadro generale dello stato dei progetti  
- Login statico basato su credenziali salvate in variabili d’ambiente (frontend)  
  - Username e password configurati tramite variabili d’ambiente (`VITE_USERNAME_LOGIN`, `VITE_PASSWORD_LOGIN`)  
  - Accesso protetto per accedere alla dashboard

## Roadmap - Funzionalità future
- Implementazione di un sistema di autenticazione completo con backend (login, registrazione, ruoli utente)  
- Pannello email integrato per inviare e monitorare le email inviate e ricevute direttamente dall’applicazione.
- Pannello impostazioni per personalizzare l’app, inclusa la possibilità di cambiare tema (modalità chiaro/scuro)  
- Gestione avanzata degli utenti con ruoli e permessi  
- Integrazione con API esterne per migliorare funzionalità CRM (es. calendario)  


## Installazione e avvio

### Prerequisiti
- Node.js (versione 16 o superiore)  
- MongoDB installato e in esecuzione  

Per avviare il backend, apri il terminale, spostati nella cartella `backend` con `cd backend`, 
poi esegui `npm install` per installare le dipendenze. 
Crea un file `.env` basandoti su `.env.example` inserendo le variabili necessarie (ad esempio `DB_URI=tuo_uri_mongodb` e `PORT=5000`).
Avvia il server backend con `npm start`.  

Per il frontend, apri un nuovo terminale, spostati nella cartella `frontend` con `cd frontend`, 
installa le dipendenze con `npm install`, crea un file `.env` inserendo le credenziali di login (`VITE_USERNAME_LOGIN` e `VITE_PASSWORD_LOGIN`) e avvia il frontend con `npm start`.  

Dopo aver avviato backend e frontend, apri il browser su `http://localhost:3000` (o la porta frontend configurata) per usare l'applicazione.
