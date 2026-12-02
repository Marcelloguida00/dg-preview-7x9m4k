(() => {
  'use strict';

  const CONSENT_KEY = 'dg_cookie_consent_v1';

  const FONTS_CSS_HREF = 'https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Lora:ital,wght@0,500;0,600;0,700;1,500&display=swap';
  let fontsLoaded = false;

  function loadGoogleFonts() {
    if (fontsLoaded) return;
    if (document.querySelector('link[data-dg-fonts="1"]')) {
      fontsLoaded = true;
      return;
    }
    const pre1 = document.createElement('link');
    pre1.rel = 'preconnect';
    pre1.href = 'https://fonts.googleapis.com';
    pre1.setAttribute('data-dg-fonts', '1');
    const pre2 = document.createElement('link');
    pre2.rel = 'preconnect';
    pre2.href = 'https://fonts.gstatic.com';
    pre2.crossOrigin = 'anonymous';
    pre2.setAttribute('data-dg-fonts', '1');
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = FONTS_CSS_HREF;
    link.setAttribute('data-dg-fonts', '1');
    document.head.appendChild(pre1);
    document.head.appendChild(pre2);
    document.head.appendChild(link);
    fontsLoaded = true;
  }

  function applyFontsConsent(fontsAllowed) {
    if (fontsAllowed) loadGoogleFonts();
  }
  const SITE_DOCS = {"privacy":{"kicker":"Documentazione Legale · GDPR","title":"Informativa sulla Privacy","meta":"Ai sensi del Regolamento (UE) 2016/679 (GDPR) · Dott. Donatino Gravina","blocks":[{"t":"p","c":"Ultimo aggiornamento: 17/08/2026. La presente informativa descrive le modalità di trattamento dei dati personali degli utenti che visitano questo sito web, in conformità al Regolamento (UE) 2016/679 (GDPR) e al D.Lgs. 196/2003 (Codice in materia di protezione dei dati personali), come modificato dal D.Lgs. 101/2018. L'informativa è resa ai sensi dell'art. 13 del GDPR."},{"t":"h2","c":"Titolare del Trattamento"},{"t":"p","c":"Titolare del trattamento è Dott. Donatino Gravina, Biologo Nutrizionista, con studio in Via Guglielmo Sagrera, 9, 80129 Napoli (NA). Iscritto all'Ordine dei Biologi della Campania e del Molise, N° AA_101973. P.IVA: 11105791211. Contatti: email gravina.donato@gmail.com — telefono 335 720 4529."},{"t":"h3","c":"Tipologie di Dati Trattati"},{"t":"p","c":"Nel corso della normale navigazione, il sito può trattare dati di navigazione raccolti automaticamente dai sistemi (indirizzo IP, tipo di browser, pagine visitate, orari di accesso), utilizzati in forma aggregata a fini statistici; dati forniti volontariamente da chi contatta lo studio tramite il modulo contatti del sito, WhatsApp, telefono o email per richiedere informazioni o prenotare una visita (nome, recapito telefonico, indirizzo email, eventuale messaggio); e cookie e tecnologie simili, come descritto nella sezione dedicata."},{"t":"h2","c":"Dati Raccolti e Finalità"},{"t":"p","c":"I dati di contatto forniti tramite il modulo contatti del sito, WhatsApp, telefono o email vengono trattati al solo fine di rispondere alle richieste ricevute e organizzare gli appuntamenti presso lo studio. La base giuridica di questo trattamento è l'esecuzione di misure precontrattuali richieste dall'interessato (art. 6, par. 1, lett. b GDPR). Questo sito non utilizza i dati di contatto per newsletter, promozioni o altre comunicazioni di marketing: tali invii, se in futuro attivati, avverranno solo previo consenso libero, specifico e revocabile dell'interessato (art. 6, par. 1, lett. a GDPR), raccolto con una richiesta separata e non obbligatoria rispetto alla presa in carico della richiesta di informazioni o di appuntamento. Il conferimento dei dati è facoltativo, ma il rifiuto comporta l'impossibilità di dare seguito alla richiesta."},{"t":"h2","c":"Dati Sanitari (Categoria Particolare)"},{"t":"p","c":"Durante le visite nutrizionali svolte presso lo studio (non tramite questo sito) vengono raccolti dati relativi alla salute — anamnesi, misure antropometriche, composizione corporea, abitudini alimentari — che l'art. 9 del GDPR qualifica come categoria particolare di dati. Tali dati sono trattati solo previo consenso esplicito e scritto raccolto in sede di visita, nel rispetto del segreto professionale e del Codice Deontologico dell'Ordine dei Biologi. Le modalità specifiche sono descritte in un'informativa e in un modulo di consenso informato separati, sottoscritti al primo appuntamento. Questo sito web non raccoglie dati sanitari tramite moduli online."},{"t":"h3","c":"Modalità del Trattamento e Sicurezza"},{"t":"p","c":"Il trattamento è svolto con strumenti informatici e/o cartacei, con logiche strettamente correlate alle finalità indicate e, comunque, in modo da garantire la sicurezza e la riservatezza dei dati, adottando misure tecniche e organizzative adeguate a prevenire perdita, uso illecito o accesso non autorizzato ai dati."},{"t":"h3","c":"Destinatari dei Dati e Trasferimenti"},{"t":"p","c":"I dati possono essere comunicati a soggetti terzi che forniscono servizi strumentali all'attività dello studio, quali fornitori di hosting e infrastruttura web, Google LLC (gestione della casella email gravina.donato@gmail.com) e la piattaforma di messaggistica WhatsApp (Meta Platforms Ireland Ltd.), nella loro qualità di responsabili del trattamento o titolari autonomi secondo i rispettivi termini di servizio. Tali fornitori hanno sede o server negli Stati Uniti; il trasferimento avviene sulla base di clausole contrattuali standard approvate dalla Commissione Europea o di analoghe garanzie adeguate previste dall'art. 46 GDPR."},{"t":"h3","c":"Periodo di Conservazione"},{"t":"p","c":"I dati di contatto forniti tramite il modulo contatti del sito, WhatsApp, telefono o email sono conservati per il tempo necessario a gestire la richiesta e, in assenza di seguito, per un periodo massimo di 24 mesi. In caso di instaurazione di un rapporto professionale, la corrispondenza e la documentazione amministrativa/fiscale correlata (es. fatture, ricevute) sono conservate per 10 anni ai sensi dell'art. 2220 del Codice Civile. I dati sanitari raccolti in sede di visita (anamnesi, misure, piani alimentari) sono conservati secondo i termini previsti dalla normativa e dalla documentazione di studio (indicativamente fino a 10 anni per la documentazione sanitaria, salvo obblighi diversi) dalla fine del percorso, nel rispetto del principio di minimizzazione e del Codice Deontologico dell'Ordine dei Biologi."},{"t":"h2","c":"Cookie"},{"t":"p","c":"Questo sito utilizza cookie tecnici, necessari al corretto funzionamento delle pagine e alla memorizzazione della tua scelta di consenso, che non richiedono consenso preventivo. Con il tuo consenso espresso tramite banner o Preferenze Cookie, il sito può caricare servizi di terze parti non tecnici: (i) la mappa interattiva di Google Maps nella sezione Contatti; (ii) l’agenda di prenotazione Google Calendar nella sezione Prenota; (iii) i caratteri tipografici Google Fonts, come descritto nella sezione «Font e servizi di terze parti». Google Fonts e Google Maps non sono cookie tecnici. Al momento non risultano attivi cookie analitici o di profilazione distinti da questi servizi. Puoi modificare o revocare le preferenze in qualsiasi momento dal banner, dalle Preferenze Cookie o dalle impostazioni del browser. Per le modalità di Google: policies.google.com/privacy."},{"t":"h2","c":"Diritti dell'Interessato"},{"t":"p","c":"Ai sensi degli articoli 15-22 del GDPR, hai il diritto di chiedere in qualsiasi momento l'accesso ai tuoi dati personali, la rettifica o la cancellazione degli stessi, la limitazione del trattamento, la portabilità dei dati e di opporti al trattamento (oltre al diritto di revocare il consenso, ove prestato, senza pregiudicare la liceità del trattamento precedente). Puoi esercitare questi diritti scrivendo a gravina.donato@gmail.com. Hai inoltre diritto di proporre reclamo all'Autorità Garante per la protezione dei dati personali (www.garanteprivacy.it), qualora ritenga che il trattamento dei tuoi dati violi la normativa vigente."},{"t":"h3","c":"Modifiche alla Presente Informativa"},{"t":"p","c":"Il Titolare si riserva il diritto di modificare o aggiornare, in tutto o in parte, la presente informativa. Si invita a consultare periodicamente questa pagina per essere informati su eventuali modifiche."},{"t":"p","c":"335 720 4529"},{"t":"p","c":"gravina.donato@gmail.com"},{"t":"p","c":"Via Guglielmo Sagrera, 9 — Napoli"},{"t":"p","c":"Prenota una visita"},{"t":"h2","c":"Messaggi su WhatsApp e canali di contatto"},{"t":"p","c":"Ti invitiamo a non inviare dati clinici sensibili (diagnosi, referti, terapie) via WhatsApp o email non cifrate. Per informazioni sulla salute preferisci la visita in studio o i canali indicati dal professionista."},{"t":"h2","c":"Font e servizi di terze parti"},{"t":"p","c":"I caratteri tipografici di Google Fonts (fonts.googleapis.com / fonts.gstatic.com) vengono caricati solo dopo il tuo consenso espresso tramite il banner o le preferenze cookie. Fino a quel momento il sito usa esclusivamente font già disponibili sul tuo dispositivo (font di sistema). Se acconsenti, l'indirizzo IP e dati tecnici di connessione possono essere trasmessi a Google LLC, con possibile trasferimento verso Paesi terzi alle condizioni indicate nella sezione «Destinatari dei Dati e Trasferimenti». Puoi revocare il consenso in qualsiasi momento dalle Preferenze Cookie: in tal caso non verranno effettuati nuovi caricamenti da Google Fonts in quella sessione di navigazione."}]},"terms":{"kicker":"Documentazione Legale","title":"Termini e Condizioni","meta":"Condizioni di utilizzo del sito web · Dott. Donatino Gravina","blocks":[{"t":"p","c":"Ultimo aggiornamento: 17/08/2026. Il presente documento disciplina l'utilizzo del sito web e dei canali di contatto (WhatsApp, telefono, email) messi a disposizione da Dott. Donatino Gravina, Biologo Nutrizionista. L'accesso e la navigazione sul sito, così come l'invio di una richiesta tramite i canali indicati, comportano l'accettazione integrale dei presenti termini."},{"t":"h2","c":"Natura del Servizio"},{"t":"p","c":"Il sito ha finalità esclusivamente informativa e promozionale dell'attività professionale di Dott. Donatino Gravina, Biologo Nutrizionista, iscritto all'Ordine dei Biologi della Campania e del Molise, N° AA_101973. I contenuti pubblicati (testi, articoli, percorsi nutrizionali, blog) hanno carattere divulgativo e non costituiscono in alcun modo diagnosi, prescrizione o consulenza nutrizionale personalizzata. Ogni piano alimentare è definito esclusivamente nell'ambito di una visita individuale con il professionista."},{"t":"h3","c":"Destinatari e Requisiti d'Uso"},{"t":"p","c":"I contenuti del sito sono rivolti a utenti maggiorenni. I minori possono accedere ai servizi professionali offerti solo tramite un genitore o un tutore legale che si assuma la relativa responsabilità."},{"t":"h2","c":"Prenotazioni"},{"t":"p","c":"Le richieste di appuntamento inviate tramite WhatsApp, telefono o email non costituiscono prenotazione automatica: la visita si considera confermata solo dopo riscontro diretto da parte dello studio. Le tariffe non sono pubblicate sul sito e vengono comunicate direttamente da Dott. Donatino Gravina su richiesta. Le condizioni di cancellazione o riprogrammazione della visita vengono comunicate direttamente dallo studio al momento della prenotazione."},{"t":"h2","c":"Proprietà Intellettuale"},{"t":"p","c":"Tutti i contenuti presenti sul sito — testi, immagini, loghi, grafiche e materiali informativi — sono di proprietà di Dott. Donatino Gravina o vengono utilizzati con relativa autorizzazione, e sono protetti dalla normativa vigente in materia di diritto d'autore e proprietà intellettuale. È vietata la riproduzione, distribuzione o modifica dei contenuti, anche parziale, senza previa autorizzazione scritta del Titolare."},{"t":"h3","c":"Link a Siti Terzi"},{"t":"p","c":"Il sito può contenere collegamenti a siti web o servizi gestiti da terze parti (es. WhatsApp, social network). Dott. Donatino Gravina non è responsabile dei contenuti, delle politiche sulla privacy o delle pratiche di tali siti terzi, che restano disciplinati dai rispettivi termini."},{"t":"h2","c":"Limitazione di Responsabilità"},{"t":"p","c":"Nei limiti consentiti dalla legge applicabile, Dott. Donatino Gravina non potrà essere ritenuto responsabile per danni diretti o indiretti derivanti dall'utilizzo o dall'impossibilità di utilizzare il sito, da interruzioni tecniche del servizio, o dall'uso improprio delle informazioni divulgative presenti sul sito, che non sostituiscono in alcun caso una valutazione clinica personalizzata."},{"t":"h3","c":"Modifiche ai Presenti Termini"},{"t":"p","c":"Il Titolare si riserva il diritto di modificare in qualsiasi momento i presenti termini, pubblicando la versione aggiornata su questa pagina. L'uso continuato del sito successivo alla pubblicazione delle modifiche comporta l'accettazione delle stesse."},{"t":"h2","c":"Legge Applicabile"},{"t":"p","c":"I presenti termini sono regolati e interpretati in conformità alla legge italiana. Per qualsiasi controversia relativa alla loro interpretazione o esecuzione sarà competente il Foro di Napoli, salve le norme inderogabili a tutela del consumatore, ove applicabili."},{"t":"p","c":"Per qualsiasi domanda relativa ai presenti termini è possibile scrivere a gravina.donato@gmail.com."},{"t":"p","c":"335 720 4529"},{"t":"p","c":"gravina.donato@gmail.com"},{"t":"p","c":"Via Guglielmo Sagrera, 9 — Napoli"},{"t":"p","c":"Prenota una visita"}]},"blog-bowl":{"kicker":"Ricette · Approfondimento","title":"Bowl proteico post-allenamento: ricetta in 15 minuti","meta":"2 Luglio 2026 · 4 min di lettura · Dott. Donatino Gravina","image":"assets/img/blog-bowl.jpg","blocks":[{"t":"p","c":"Dopo l’allenamento il corpo ha bisogno di proteine per la riparazione muscolare e di carboidrati per ricostituire le riserve di glicogeno. Questo bowl unisce entrambi in un piatto pronto in un quarto d’ora."},{"t":"h2","c":"Ingredienti per una porzione"},{"t":"p","c":"150 g di petto di pollo alla piastra (o 150 g di tofu marinato), 80 g di riso basmati o quinoa già cotti, 70 g di avocado (circa mezzo frutto), 50 g di edamame sgusciati, 40 g di carote a julienne e 40 g di yogurt greco con succo di mezzo limone ed erba cipollina."},{"t":"h2","c":"Come comporlo"},{"t":"p","c":"Disponete la base di cereali sul fondo della bowl, aggiungete la fonte proteica e le verdure (carote a julienne), completate con la salsa. Semplice, veloce e bilanciato tra macronutrienti."},{"t":"p","c":"‹ Alimentazione e performance: cosa dice la scienza"},{"t":"p","c":"Come leggere le etichette alimentari senza sbagliare ›"},{"t":"p","c":"335 720 4529"},{"t":"p","c":"gravina.donato@gmail.com"},{"t":"p","c":"Via Guglielmo Sagrera, 9 — Napoli"},{"t":"p","c":"Prenota una visita"}]},"blog-metabolica":{"kicker":"Nutrizione · Approfondimento","title":"Sindrome metabolica: i criteri da conoscere","meta":"10 Giugno 2026 · 5 min di lettura · Dott. Donatino Gravina","image":"assets/img/blog-metabolica.jpg","blocks":[{"t":"p","c":"La sindrome metabolica non arriva all'improvviso: è il risultato di squilibri che si accumulano nel tempo. Circonferenza addominale, pressione, glicemia, trigliceridi e colesterolo HDL bassi sono i criteri usati in clinica: presi singolarmente possono sembrare poco preoccupanti, ma insieme definiscono il quadro (Alberti et al., 2009)."},{"t":"h2","c":"Come si individua in pratica"},{"t":"p","c":"Nella maggior parte dei casi la sindrome metabolica non dà sintomi tipici: si scopre misurando circonferenza addominale e pressione e con esami del sangue (glicemia, trigliceridi, colesterolo HDL). I criteri armonizzati richiedono la presenza di almeno 3 dei 5 fattori (Alberti et al., Circulation 2009), incluso l'HDL basso."},{"t":"h2","c":"Cosa fare adesso"},{"t":"p","c":"Il primo passo è parlarne con il medico di famiglia, che valuta gli esami da fare. Poi si costruisce il percorso nutrizionale."},{"t":"p","c":"Tre piatti in stile mediterraneo, facili da preparare ›"},{"t":"p","c":"335 720 4529"},{"t":"p","c":"gravina.donato@gmail.com"},{"t":"p","c":"Via Guglielmo Sagrera, 9 — Napoli"},{"t":"p","c":"Prenota una visita"}]},"blog-ricette":{"kicker":"Ricette · Approfondimento","title":"Tre piatti in stile mediterraneo, facili da preparare","meta":"22 Maggio 2026 · 6 min di lettura · Dott. Donatino Gravina","image":"assets/img/blog-ricette.jpg","blocks":[{"t":"p","c":"Tre piatti in linea con un modello alimentare di tipo mediterraneo: semplici, ricchi di fibre e adatti alla cucina di tutti i giorni. Nessun piatto singolo «riduce l'infiammazione»: conta il pattern alimentare nel tempo."},{"t":"h2","c":"1. Vellutata di zucca, curcuma e zenzero"},{"t":"p","c":"Un filo d'olio e una macinata di pepe nero completano il piatto."},{"t":"h2","c":"2. Insalata di quinoa, broccoli al vapore e semi di zucca"},{"t":"p","c":"Il piatto è ricco di fibre. Per un apporto utile di omega-3 vegetali (ALA) aggiungi noci o semi di lino macinati."},{"t":"h2","c":"3. Salmone al forno con verdure colorate"},{"t":"p","c":"Peperoni, zucchine e carote tagliate a listarelle, cotte in forno insieme al salmone con erbe aromatiche fresche. Un piatto completo tra proteine, grassi buoni e antiossidanti."},{"t":"p","c":"‹ Sindrome metabolica: i criteri da conoscere"},{"t":"p","c":"Alimentazione e performance: cosa dice la scienza ›"},{"t":"p","c":"335 720 4529"},{"t":"p","c":"gravina.donato@gmail.com"},{"t":"p","c":"Via Guglielmo Sagrera, 9 — Napoli"},{"t":"p","c":"Prenota una visita"}]},"blog-performance":{"kicker":"Benessere & Sport · Approfondimento","title":"Alimentazione e performance: cosa dice la scienza","meta":"14 Aprile 2026 · 7 min di lettura · Dott. Donatino Gravina","image":"assets/img/blog-performance.jpg","blocks":[{"t":"p","c":"Molti sportivi amatoriali concentrano tutta l’attenzione sulle proteine, trascurando altri fattori che incidono in modo altrettanto importante sulla performance: il timing dei pasti, l’idratazione e l’apporto di micronutrienti specifici."},{"t":"h2","c":"Il timing conta quanto la quantità"},{"t":"p","c":"Un pasto ricco di carboidrati complessi 2-3 ore prima dell’allenamento fornisce l’energia necessaria senza appesantire. Nel post-workout, la finestra utile per il recupero muscolare si estende oltre i famosi “30 minuti”: ciò che conta di più è la qualità complessiva della giornata alimentare."},{"t":"h2","c":"Micronutrienti spesso dimenticati"},{"t":"p","c":"Una carenza di ferro, magnesio o vitamina D può aumentare la stanchezza. Se c'è il sospetto, il medico prescrive gli esami."},{"t":"p","c":"‹ Tre piatti in stile mediterraneo, facili da preparare"},{"t":"p","c":"Bowl proteico post-allenamento: ricetta in 15 minuti ›"},{"t":"p","c":"335 720 4529"},{"t":"p","c":"gravina.donato@gmail.com"},{"t":"p","c":"Via Guglielmo Sagrera, 9 — Napoli"},{"t":"p","c":"Prenota una visita"}]},"blog-etichette":{"kicker":"Nutrizione · Approfondimento","title":"Come leggere le etichette alimentari senza sbagliare","meta":"5 Marzo 2026 · 5 min di lettura · Dott. Donatino Gravina","image":"assets/img/blog-etichette.jpg","blocks":[{"t":"p","c":"Leggere un’etichetta alimentare in modo corretto è una competenza che si costruisce con la pratica, ma alcune regole di base permettono di evitare gli errori più comuni fin da subito."},{"t":"h2","c":"L’ordine degli ingredienti non è casuale"},{"t":"p","c":"Gli ingredienti sono elencati in ordine decrescente di quantità (Reg. UE 1169/2011). «Senza zuccheri aggiunti» non vuol dire senza zuccheri: frutta, latte o succhi possono contenerne di naturali. Controlla la voce «di cui zuccheri» nella tabella nutrizionale. Un prodotto che elenca zucchero tra gli ingredienti non può usare quel claim (Reg. 1924/2006)."},{"t":"h2","c":"Attenzione ai nomi alternativi dello zucchero"},{"t":"p","c":"Le maltodestrine non sono zuccheri in senso tecnico (non rientrano tra mono e disaccaridi della voce «zuccheri» della tabella), ma vengono digerite rapidamente e alzano la glicemia in modo simile."},{"t":"p","c":"‹ Bowl proteico post-allenamento: ricetta in 15 minuti"},{"t":"p","c":"335 720 4529"},{"t":"p","c":"gravina.donato@gmail.com"},{"t":"p","c":"Via Guglielmo Sagrera, 9 — Napoli"},{"t":"p","c":"Prenota una visita"}]},"blog-intestino":{"kicker":"Approfondimento · Nutrizione","title":"Gonfiore e colon irritabile: cosa può fare la nutrizione","meta":"2 Dic 2026 · 6 min · Dott. Donatino Gravina","image":"assets/img/blog-intestino.jpg","blocks":[{"t":"p","c":"Gonfiore, irregolarità e discomfort digestivo sono tra i motivi più frequenti di consulto nutrizionale. Non tutti i sintomi «intestinali» sono uguali: alcuni rientrano nei disturbi funzionali (come il sospetto colon irritabile), altri richiedono una valutazione medica. Il percorso nutrizionale affianca il gastroenterologo quando servono esami o una diagnosi, e non li sostituisce."},{"t":"h2","c":"Cosa si osserva in visita"},{"t":"p","c":"Si parte dall'anamnesi: pasti, fibre, liquidi, timing, tolleranze individuali, stress e ritmo sonno-veglia. Dove utile si affianca la lettura degli esami e la valutazione della composizione corporea (BIA), perché idratazione e massa magra aiutano a contestualizzare i sintomi."},{"t":"h2","c":"Cosa si può modificare a tavola"},{"t":"li","c":"Distribuire i pasti e ridurre i «carichi» di fibre o grassi poco tollerati in un unico momento."},{"t":"li","c":"Introdurre fibre solubili e insolubili in modo graduale, non a tappe forzate."},{"t":"li","c":"Individuare alimenti che, nella tua routine, correlano con gonfiore o irregolarità — senza diete eliminatorie infinite."},{"t":"li","c":"Curare idratazione e ritmo dei pasti nei giorni di lavoro."},{"t":"h2","c":"Limiti onesti del percorso"},{"t":"p","c":"La nutrizione non cura da sola una patologia gastroenterologica né sostituisce terapie mediche o endoscopie. Se compaiono segnali di allarme (sangue nelle feci, dimagrimento non intenzionale, febbre, dolore notturno) va contattato il medico. L'obiettivo del percorso è rendere l'alimentazione uno strumento concreto di gestione quotidiana, con controlli periodici."},{"t":"p","c":"Se ti riconosci in questo quadro, puoi prenotare una prima visita: lavoriamo su abitudini sostenibili, non su promesse miracolose."}]},"attest-narrativa":{"kicker":"Attestato · Formazione","title":"Medicina Narrativa nella pratica del Nutrizionista","meta":"Professione Nutrizionista — Secondo Livello · Corso di formazione avanzata","image":"assets/img/attestati/medicina-narrativa.jpg","blocks":[{"t":"p","c":"Attestato di partecipazione al Corso di Formazione Avanzata «Medicina Narrativa nella pratica del Nutrizionista», percorso Professione Nutrizionista — Secondo Livello. Direttore del corso: Dott.ssa Cristiana Di Giacomo. Responsabile scientifico: Dott.ssa Patrizia Zuliani."}]},"corso-dic-2026":{"kicker":"Formazione · Coming soon","title":"Corso in programma — 11–12 dicembre 2026","meta":"Coming soon · Relatrici Dott.ssa Cristiana Di Giacomo e Dott.ssa Patrizia Zuliani","blocks":[{"t":"p","c":"Corso in programma l’11 e 12 dicembre 2026, con le relatrici Dott.ssa Cristiana Di Giacomo e Dott.ssa Patrizia Zuliani."},{"t":"p","c":"Coming soon: titolo completo e materiali saranno aggiornati dopo conferma. Non è l’attestato di Medicina Narrativa già consultabile in elenco."}]},"attest-zoe":{"kicker":"Attestato · Formazione","title":"ZOÈ · Modulo 4 — Assetto ormonale e vitamine","meta":"Referto Lab Experience — 14/11/2026 · Associazione Zoè A.P.S., Napoli","image":"assets/img/attestati/zoe-modulo4.jpg","blocks":[{"t":"p","c":"Attestato di partecipazione all'evento Referto Lab Experience (Modulo 4 — Assetto ormonale e vitamine), Associazione Zoè A.P.S., Napoli."}]},"attest-padelness":{"kicker":"Evento · Sport","title":"Presenza a Padelness — fiera, Spazio Salute","meta":"Napoli · consulenze di nutrizione in contesto fieristico","image":"assets/img/padelness-fiera.jpg","blocks":[{"t":"p","c":"Il Dott. Donatino Gravina ha partecipato a Padelness (fiera del padel) nello Spazio Salute con consulenze nutrizionali. Non è un corso formativo: è un evento fieristico. Branding di terzi visibile in foto (es. Pontino Sermoneta) a soli fini di contesto."},{"t":"p","c":"Approfondisci l'evento su padelness.it."}]}};

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getConsent() {
    try {
      const raw = localStorage.getItem(CONSENT_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function saveConsent(mapsAllowed, fontsAllowed, calendarAllowed) {
    const prev = getConsent() || {};
    const fonts = typeof fontsAllowed === 'boolean' ? fontsAllowed : Boolean(prev.fonts);
    const calendar =
      typeof calendarAllowed === 'boolean' ? calendarAllowed : Boolean(prev.calendar);
    const payload = {
      technical: true,
      maps: Boolean(mapsAllowed),
      fonts: fonts,
      calendar: calendar,
      updatedAt: new Date().toISOString()
    };
    try {
      localStorage.setItem(CONSENT_KEY, JSON.stringify(payload));
    } catch {}
    applyMapConsent(payload.maps);
    applyFontsConsent(payload.fonts);
    applyGcalConsent(payload.calendar);
    hideBanner();
    return payload;
  }

  function getGcalSrc() {
    const box = document.getElementById('gcalBox');
    const raw = (box && box.getAttribute('data-gcal-src')) || '';
    return raw.trim();
  }

  function applyGcalConsent(calendarAllowed) {
    const box = document.getElementById('gcalBox');
    const placeholder = document.getElementById('gcalPlaceholder');
    const note = document.getElementById('gcalConfigNote');
    if (!box) return;

    const src = getGcalSrc();
    const existing = box.querySelector('iframe');

    if (note) note.hidden = Boolean(src);

    if (!src) {
      if (existing) existing.remove();
      if (placeholder) placeholder.style.display = '';
      return;
    }

    if (calendarAllowed) {
      if (!existing) {
        const iframe = document.createElement('iframe');
        iframe.title = 'Agenda prenotazioni Google Calendar — Dott. Donatino Gravina';
        iframe.loading = 'lazy';
        iframe.referrerPolicy = 'no-referrer-when-downgrade';
        iframe.src = src;
        if (placeholder) placeholder.style.display = 'none';
        box.appendChild(iframe);
      } else {
        existing.src = src;
        if (placeholder) placeholder.style.display = 'none';
      }
    } else {
      if (existing) existing.remove();
      if (placeholder) placeholder.style.display = '';
    }
  }

  function getActiveSedeOption() {
    const selector = document.getElementById('sedeSelector');
    if (!selector) return null;
    return (
      selector.querySelector('.sede-option.is-active[role="radio"]') ||
      selector.querySelector('.sede-option[aria-checked="true"]') ||
      selector.querySelector('.sede-option[data-sede="napoli"]')
    );
  }

  function buildMapEmbedUrl(query) {
    const q = query || 'Via+Guglielmo+Sagrera+9,+Napoli';
    return 'https://www.google.com/maps?q=' + q + '&output=embed';
  }

  function readSedeMapState(opt) {
    const el = opt || getActiveSedeOption();
    if (!el) {
      return {
        sede: 'napoli',
        address: 'Via Guglielmo Sagrera, 9 — 80129 Napoli',
        mapH3: 'Via Guglielmo Sagrera, 9 — 80129 Napoli',
        mapQuery: 'Via+Guglielmo+Sagrera+9,+Napoli',
        mapTitle: 'Mappa Google: Studio Napoli, Via Guglielmo Sagrera 9'
      };
    }
    return {
      sede: el.getAttribute('data-sede') || 'napoli',
      address: el.getAttribute('data-address') || '',
      mapH3: el.getAttribute('data-map-h3') || el.getAttribute('data-address') || '',
      mapQuery: el.getAttribute('data-map-query') || 'Via+Guglielmo+Sagrera+9,+Napoli',
      mapTitle: el.getAttribute('data-map-title') || 'Mappa studio Dott. Donatino Gravina'
    };
  }

  function syncSedeUi(opt) {
    const state = readSedeMapState(opt);
    const selector = document.getElementById('sedeSelector');
    const addressValue = document.querySelector('#sedeActiveAddress .sede-selector__address-value');
    const mapTitleEl = document.getElementById('mapPlaceholderTitle');
    const mapBox = document.getElementById('mapBox');

    if (selector) selector.setAttribute('data-sede-active', state.sede);
    if (addressValue) addressValue.textContent = state.address;
    if (mapTitleEl) mapTitleEl.textContent = state.mapH3;
    if (mapBox) mapBox.setAttribute('data-sede', state.sede);

    const iframe = mapBox && mapBox.querySelector('iframe');
    if (iframe) {
      iframe.src = buildMapEmbedUrl(state.mapQuery);
      iframe.title = state.mapTitle;
    }
  }

  function applyMapConsent(mapsAllowed) {
    const mapBox = document.getElementById('mapBox');
    const mapPlaceholder = document.getElementById('mapPlaceholder');
    if (!mapBox) return;

    const state = readSedeMapState();
    const existingIframe = mapBox.querySelector('iframe');

    if (mapsAllowed) {
      if (!existingIframe) {
        const iframe = document.createElement('iframe');
        iframe.title = state.mapTitle;
        iframe.loading = 'lazy';
        iframe.referrerPolicy = 'no-referrer-when-downgrade';
        iframe.src = buildMapEmbedUrl(state.mapQuery);
        if (mapPlaceholder) mapPlaceholder.style.display = 'none';
        mapBox.appendChild(iframe);
      } else {
        existingIframe.src = buildMapEmbedUrl(state.mapQuery);
        existingIframe.title = state.mapTitle;
        if (mapPlaceholder) mapPlaceholder.style.display = 'none';
      }
    } else {
      if (existingIframe) existingIframe.remove();
      if (mapPlaceholder) mapPlaceholder.style.display = '';
      const mapTitleEl = document.getElementById('mapPlaceholderTitle');
      if (mapTitleEl) mapTitleEl.textContent = state.mapH3;
    }
  }

  /* ------------------------------------------------------------------------
     Inject Internal Reader Modal + GDPR Cookie Banner DOM
     ------------------------------------------------------------------------ */
  const modal = document.createElement('div');
  modal.className = 'site-modal';
  modal.id = 'siteModal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-hidden', 'true');
  modal.innerHTML = `
    <div class="site-modal__dialog">
      <div class="site-modal__head">
        <span class="site-modal__kicker" id="siteModalKicker"></span>
        <button type="button" class="site-modal__close" id="siteModalClose" aria-label="Chiudi finestra">&times;</button>
      </div>
      <div class="site-modal__body" id="siteModalBody"></div>
    </div>
  `;
  document.body.appendChild(modal);

  const banner = document.createElement('aside');
  banner.className = 'cookie-banner';
  banner.id = 'cookieBanner';
  banner.setAttribute('role', 'region');
  banner.setAttribute('aria-label', 'Informativa Cookie');
  banner.innerHTML = `
    <div class="cookie-banner__top">
      <h2 class="cookie-banner__title">Informativa sui Cookie</h2>
      <button type="button" class="cookie-banner__close" id="ckCloseX" aria-label="Chiudi e mantieni solo i cookie tecnici">&times;</button>
    </div>
    <p class="cookie-banner__text">
      Questo sito utilizza cookie tecnici necessari al funzionamento e, solo previo tuo consenso, servizi di terze parti: Google Maps (mappa), Google Calendar (prenotazioni) e Google Fonts (tipografia). Chiudendo con la <strong>X</strong> o cliccando su <em>Rifiuta non necessari</em> restano solo i cookie tecnici. Puoi consultare in ogni momento la
      <button type="button" data-modal="privacy">Privacy Policy</button> e le
      <button type="button" data-modal="cookie-prefs">Preferenze Cookie</button>.
    </p>
    <div class="cookie-banner__actions">
      <button type="button" class="ck-btn ck-btn--outline" id="ckRejectBtn">Rifiuta non necessari</button>
      <button type="button" class="ck-btn ck-btn--outline" id="ckCustomizeBtn">Personalizza</button>
      <button type="button" class="ck-btn ck-btn--primary" id="ckAcceptBtn">Accetta tutti</button>
    </div>
  `;
  document.body.appendChild(banner);

  const modalKicker = document.getElementById('siteModalKicker');
  const modalBody = document.getElementById('siteModalBody');
  const modalClose = document.getElementById('siteModalClose');

  function showBanner() {
    banner.classList.add('is-visible');
  }

  function hideBanner() {
    banner.classList.remove('is-visible');
  }

  function closeModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  function openCookiePrefs() {
    const current = getConsent();
    const mapsChecked = current ? Boolean(current.maps) : false;
    const calendarChecked = current ? Boolean(current.calendar) : false;
    modalKicker.textContent = 'Cookie Policy · Reg. UE 2016/679';
    modalBody.innerHTML = `
      <h2>Preferenze Cookie</h2>
      <p class="site-modal__meta">Gestisci il tuo consenso in conformità alle Linee guida del Garante per la protezione dei dati personali.</p>
      <p>Puoi scegliere quali categorie di cookie autorizzare. Le impostazioni possono essere modificate o revocate in qualsiasi momento dal link <strong>Preferenze Cookie</strong> nel footer del sito.</p>

      <div class="ck-pref-row">
        <div>
          <strong>Cookie tecnici e funzionali (sempre attivi)</strong>
          <span>Indispensabili per il corretto funzionamento del sito e per memorizzare la tua scelta relativa al consenso cookie. Non richiedono consenso preventivo.</span>
        </div>
        <label class="ck-switch" aria-label="Cookie tecnici sempre attivi">
          <input type="checkbox" checked disabled>
          <span class="ck-switch__slider"></span>
        </label>
      </div>

      <div class="ck-pref-row">
        <div>
          <strong>Cookie di terze parti — Google Maps</strong>
          <span>Permettono di visualizzare la mappa interattiva dello studio direttamente nella sezione Contatti.</span>
        </div>
        <label class="ck-switch" aria-label="Consenso Google Maps">
          <input type="checkbox" id="ckMapsToggle" ${mapsChecked ? 'checked' : ''}>
          <span class="ck-switch__slider"></span>
        </label>
      </div>

      <div class="ck-pref-row">
        <div>
          <strong>Cookie di terze parti — Google Calendar (prenotazioni)</strong>
          <span>Caricano l’agenda di prenotazione nella sezione Prenota. Google può impostare cookie e trattare i dati della richiesta di appuntamento.</span>
        </div>
        <label class="ck-switch" aria-label="Consenso Google Calendar prenotazioni">
          <input type="checkbox" id="ckCalendarToggle" ${calendarChecked ? 'checked' : ''}>
          <span class="ck-switch__slider"></span>
        </label>
      </div>

      <div class="ck-pref-row">
        <div>
          <strong>Google Fonts (caratteri tipografici)</strong>
          <span>Carica i font DM Sans e Lora da Google. Senza consenso restano i font di sistema. L’indirizzo IP può essere trasmesso a Google LLC.</span>
        </div>
        <label class="ck-switch" aria-label="Consenso Google Fonts">
          <input type="checkbox" id="ckFontsToggle" ${current && current.fonts ? 'checked' : ''}>
          <span class="ck-switch__slider"></span>
        </label>
      </div>

      <div class="site-modal__cta">
        <button type="button" class="ck-btn ck-btn--outline" id="ckModalReject">Solo tecnici</button>
        <div style="display:flex; gap:0.55rem; flex-wrap:wrap;">
          <button type="button" class="ck-btn ck-btn--outline" id="ckModalSave">Salva preferenze</button>
          <button type="button" class="ck-btn ck-btn--primary" id="ckModalAcceptAll">Accetta tutti</button>
        </div>
      </div>
    `;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    modalBody.scrollTop = 0;

    document.getElementById('ckModalReject').addEventListener('click', () => {
      saveConsent(false, false, false);
      closeModal();
    });
    document.getElementById('ckModalSave').addEventListener('click', () => {
      const mapsOn = document.getElementById('ckMapsToggle').checked;
      const fontsOn = document.getElementById('ckFontsToggle').checked;
      const calendarOn = document.getElementById('ckCalendarToggle').checked;
      saveConsent(mapsOn, fontsOn, calendarOn);
      closeModal();
    });
    document.getElementById('ckModalAcceptAll').addEventListener('click', () => {
      saveConsent(true, true, true);
      closeModal();
    });
  }

  function openDocModal(docKey) {
    if (docKey === 'cookie-prefs') {
      openCookiePrefs();
      return;
    }
    const doc = SITE_DOCS[docKey];
    if (!doc) return;

    modalKicker.textContent = doc.kicker;
    let html = '';
    if (doc.image) {
      const imgClass = docKey.startsWith('attest-') ? 'site-modal__hero site-modal__hero--doc' : 'site-modal__hero';
      html += `<img class="${imgClass}" src="${escapeHtml(doc.image)}" alt="${escapeHtml(doc.title)}">`;
    }
    html += `<h2>${escapeHtml(doc.title)}</h2>`;
    if (doc.meta) {
      html += `<p class="site-modal__meta">${escapeHtml(doc.meta)}</p>`;
    }

    let inList = false;
    for (const b of doc.blocks) {
      if (b.t === 'li') {
        if (!inList) { html += '<ul>'; inList = true; }
        html += `<li>${escapeHtml(b.c)}</li>`;
      } else {
        if (inList) { html += '</ul>'; inList = false; }
        const tag = ['h2', 'h3', 'p'].includes(b.t) ? b.t : 'p';
        html += `<${tag}>${escapeHtml(b.c)}</${tag}>`;
      }
    }
    if (inList) html += '</ul>';

    if (docKey.startsWith('blog-')) {
      html += `
        <div class="site-modal__cta">
          <span style="font-size:0.86rem; color:#525b55;">Vuoi un piano alimentare calibrato sul tuo quadro clinico?</span>
          <a class="ck-btn ck-btn--primary" href="#prenota" id="modalBookCta" style="text-decoration:none">Prenota la visita</a>
        </div>
      `;
    } else if (docKey.startsWith('attest-')) {
      let extra = '';
      if (docKey === 'attest-padelness') {
        extra = `<a class="ck-btn ck-btn--outline" href="https://www.padelness.it" target="_blank" rel="noopener noreferrer" style="text-decoration:none">Sito Padelness</a>`;
      }
      html += `
        <div class="site-modal__cta">
          ${extra}
          <button type="button" class="ck-btn ck-btn--primary" id="modalDoneBtn">Chiudi</button>
        </div>
      `;
    } else {
      html += `
        <div class="site-modal__cta">
          <button type="button" class="ck-btn ck-btn--outline" data-modal="cookie-prefs">Gestisci Preferenze Cookie</button>
          <button type="button" class="ck-btn ck-btn--primary" id="modalDoneBtn">Chiudi</button>
        </div>
      `;
    }

    modalBody.innerHTML = html;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    modalBody.scrollTop = 0;

    const bookCta = document.getElementById('modalBookCta');
    if (bookCta) bookCta.addEventListener('click', closeModal);
    const doneBtn = document.getElementById('modalDoneBtn');
    if (doneBtn) doneBtn.addEventListener('click', closeModal);
  }

  /* Global delegated handler for internal [data-modal] links & buttons */
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-modal]');
    if (!trigger) return;
    e.preventDefault();
    openDocModal(trigger.getAttribute('data-modal'));
  });

  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
  });

  /* Banner buttons */
  document.getElementById('ckAcceptBtn').addEventListener('click', () => saveConsent(true, true, true));
  document.getElementById('ckRejectBtn').addEventListener('click', () => saveConsent(false, false, false));
  document.getElementById('ckCloseX').addEventListener('click', () => saveConsent(false, false, false));
  document.getElementById('ckCustomizeBtn').addEventListener('click', openCookiePrefs);

  function setActiveSede(opt, { focus } = { focus: false }) {
    const selector = document.getElementById('sedeSelector');
    if (!selector || !opt) return;
    const options = Array.from(selector.querySelectorAll('.sede-option[role="radio"]'));
    options.forEach((btn) => {
      const on = btn === opt;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-checked', on ? 'true' : 'false');
      btn.tabIndex = on ? 0 : -1;
      const base =
        btn.getAttribute('data-sede') === 'napoli' ? 'Studio Napoli' : 'Studio Saviano';
      btn.setAttribute('aria-label', on ? base + ', selezionato' : base);
    });
    syncSedeUi(opt);
    if (focus) opt.focus();
  }

  function initSedeSelector() {
    const selector = document.getElementById('sedeSelector');
    if (!selector) return;
    const options = Array.from(selector.querySelectorAll('.sede-option[role="radio"]'));
    if (!options.length) return;

    options.forEach((btn) => {
      btn.addEventListener('click', () => setActiveSede(btn, { focus: true }));
    });

    selector.addEventListener('keydown', (e) => {
      const current = getActiveSedeOption() || options[0];
      const idx = options.indexOf(current);
      if (idx < 0) return;
      let next = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        next = options[(idx + 1) % options.length];
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        next = options[(idx - 1 + options.length) % options.length];
      } else if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        setActiveSede(current, { focus: true });
        return;
      } else {
        return;
      }
      e.preventDefault();
      setActiveSede(next, { focus: true });
    });

    const initial =
      options.find((b) => b.classList.contains('is-active')) ||
      options.find((b) => b.getAttribute('data-sede') === 'napoli') ||
      options[0];
    setActiveSede(initial, { focus: false });
  }

  initSedeSelector();

  /* Intercept inline Map Load button so it also stores explicit consent */
  const loadMapBtn = document.getElementById('loadMapBtn');
  if (loadMapBtn) {
    loadMapBtn.addEventListener('click', () => {
      const prev = getConsent() || {};
      saveConsent(true, Boolean(prev.fonts), Boolean(prev.calendar));
    });
  }

  const loadGcalBtn = document.getElementById('loadGcalBtn');
  if (loadGcalBtn) {
    loadGcalBtn.addEventListener('click', () => {
      const prev = getConsent() || {};
      saveConsent(Boolean(prev.maps), Boolean(prev.fonts), true);
    });
  }

  /* Initial consent check */
  const existing = getConsent();
  if (existing) {
    applyMapConsent(existing.maps);
    applyFontsConsent(Boolean(existing.fonts));
    applyGcalConsent(Boolean(existing.calendar));
  } else {
    applyGcalConsent(false);
    // Wait until 3D intro finishes (or show promptly if skipped)
    const intro = document.getElementById('intro3d');
    const waitAndShow = () => {
      if (!intro || intro.classList.contains('is-done')) {
        showBanner();
      } else {
        setTimeout(waitAndShow, 300);
      }
    };
    setTimeout(waitAndShow, 400);
  }
})();
