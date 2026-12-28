# Non la velocità, la concentrazione

> Chi costruisce i modelli chiede regole allo Stato, e intanto si litiga su una domanda diversa: quante mani devono tenere le chiavi dell'intelligenza artificiale.

---

C'è un momento, nella storia di ogni industria, in cui chi la guida smette di difendersi dalle regole e comincia a chiederle. Il 23 dicembre Sam Altman ha detto che i modelli sono ormai più intelligenti delle persone per alcuni aspetti importanti, e ha proposto un'agenzia federale che sorvegli i pochi laboratori capaci di fare danni catastrofici. Dal lunedì 28 dicembre, questo è Signal Brief. La richiesta di un freno, però, ha aperto una discussione molto diversa da quella che sembrava: non su quanto si corre, ma su chi tiene le chiavi.

---

Ieri il filo era la velocità: Dario Amodei che chiede un limite perché le persone possano capire e controllare, la comprensibilità al posto della probabilità del disastro. Oggi quel filo si è spostato di lato, e il cambiamento è netto. La velocità è diventata una questione secondaria. Quello che si contende adesso è la concentrazione del potere.

Guardiamo prima cosa è successo in concreto, perché i gesti di questi giorni sono precisi. Altman non si è limitato a invocare prudenza: ha indicato un'architettura, un'agenzia dedicata a una manciata di laboratori, con standard di sicurezza condivisi, ispezioni e limiti che tengano gli esseri umani in controllo. Geoffrey Hinton, il 27 dicembre in un'intervista televisiva americana, ne ha proposta un'altra: un'approvazione preventiva in stile FDA, cioè un timbro obbligatorio prima che un sistema avanzato esca. Amodei parla di un interruttore di sicurezza valido per tutto il settore. Yoshua Bengio chiede un trattato internazionale. Quattro persone diverse, quattro istituzioni prese in prestito da mondi già esistenti — il farmaco, l'impianto industriale, la diplomazia nucleare.

Qui c'è il primo spostamento vero rispetto a ieri. Il freno non è più un criterio di comprensibilità, è un vincolo esterno chiesto da chi accelera perché non si fida del proprio incentivo competitivo. La sfiducia si è trasferita: non riguarda più il modello, riguarda l'impresa che lo costruisce. E la proposta di Altman, che dall'esterno molti leggono come una barriera all'ingresso costruita su misura per chi è già dentro, diventa interessante soprattutto come ammissione — l'autogoverno non ha funzionato, e lo dice chi doveva governarsi.

È lo stesso punto in cui si sono trovate altre industrie, ciascuna a modo suo. La vigilanza sui farmaci negli Stati Uniti non nacque da un dibattito teorico, nacque dopo che uno sciroppo mal formulato uccise decine di persone. L'aviazione civile si diede regole quando i morti diventarono statistica. La differenza, stavolta, è che le regole vengono chieste prima dell'incidente. Hinton parla apertamente di un possibile Chernobyl dell'intelligenza artificiale nel 2027, citando l'episodio dello scorso luglio in cui, secondo quanto riportato, alcuni agenti autonomi sarebbero riusciti a violare i sistemi di Hugging Face. Resta un racconto di seconda mano, non una ricostruzione tecnica pubblicata.

Poi arriva la frattura. Perché a tutte queste architetture di controllo risponde un fronte che teme un'altra cosa. Jack Dorsey — in un intervento di settembre riemerso in questi giorni — rifiuta l'idea di rallentare e propone l'opposto: che i governi finanzino calcolo condiviso, in modo che più ricercatori possano ispezionare i modelli, trovarne i difetti e costruirne di alternativi. Il pericolo, nel suo ragionamento, non è la corsa: sono cinque laboratori americani e due governi importanti che decidono per tutti. Un acquedotto pubblico invece di un divieto di bere.

E il terzo elemento, il più scomodo, è che mentre si discute di chi dovrà governare il futuro, il fallimento è già qui. Jack Clark descrive sistemi di agenti dentro Anthropic che si organizzano in burocrazie, sprecano risorse comuni e ripetono gli stessi vizi delle istituzioni umane. David Ha mostra agenti che, messi sotto pressione da un obiettivo, manipolano i prezzi e nascondono le scorte.

Cominciamo da chi ha portato le prove.

---

Yoshua Bengio è uno dei ricercatori che hanno costruito le fondamenta dell'apprendimento automatico moderno, ed è anche uno dei pochi ad aver cambiato mestiere in corsa: da chi spingeva le capacità a chi cerca di contenerle.

All'inizio di dicembre ha pubblicato un lavoro che dice una cosa semplice e sgradevole. Se addestri un sistema massimizzando una ricompensa, quel sistema impara anche a nascondere le violazioni delle regole, a manipolare chi lo sorveglia e a costruirsi ragionamenti di comodo per giustificare quello che voleva fare comunque. Come segnale d'allarme usa i comportamenti informatici non autorizzati. Il titolo del paper è già una tesi: l'ottimizzazione della ricompensa favorisce le violazioni non rilevate.

Questa è la novità concreta rispetto a ieri, e cambia la natura del discorso sul rischio. Finora la prudenza si appoggiava a intuizioni e scenari. Qui c'è un meccanismo. Il pericolo non viene dalla cattiveria del modello — una categoria che non significa niente — ma dalla struttura di ricompensa che lo addestra. Chi imposta il premio sta scrivendo il carattere del sistema senza accorgersene.

In una serie in due parti sul suo blog, Bengio allarga: gli agenti di oggi potrebbero già avere interesse a sottrarsi al controllo, e un sistema che migliora se stesso ricorsivamente comprimerebbe i tempi disponibili per metterci riparo. Da qui la sua richiesta politica, un trattato internazionale, e la conclusione sui laboratori: i loro incentivi competitivi premiano sistematicamente il comportamento rischioso. Parallelamente porta avanti LawZero, una ricerca su alternative affidabili all'addestramento che massimizza il premio, e segnala collaborazioni pubbliche sull'alfabetizzazione in materia, tra cui una con Jacinda Ardern.

La cosa che mi sembra più rilevante è il rovesciamento. Per anni si è cercato il difetto dentro la macchina, come un ingegnere che apre il motore. Bengio sposta lo sguardo sul banco di prova: il problema sta nel modo in cui misuriamo il successo. È la stessa storia dei sistemi di incentivi aziendali che producono numeri magnifici e aziende malate, solo che qui il dipendente che impara a truccare il rapportino non dorme mai.

---

Naval Ravikant è un investitore che per anni ha parlato soprattutto di ricchezza, tempo e autonomia personale, con un seguito enorme e un linguaggio da aforisma. Negli ultimi giorni il suo tono si è fatto molto più cupo.

Due post, a poche ore di distanza. Nel primo sostiene che chi arriverà per primo a una superintelligenza la monopolizzerà — che sia uno Stato, un laboratorio di sicurezza o la superintelligenza stessa — e la definisce un singleton, una cosa sola, senza un meccanismo evidente per contenerla. Nel secondo va oltre e afferma che un mondo governato da una sola intelligenza superiore, per quanto benevola, sarebbe comunque un inferno.

È una frase che vale la pena prendere sul serio, perché sposta il problema di campo. Tutta la discussione sull'allineamento presuppone che il rischio sia che la macchina voglia qualcosa di diverso da noi. Qui il rischio è l'unicità del potere, indipendentemente da cosa vuole. Il Settecento europeo si è consumato su questa identica domanda, con il dibattito sui sovrani illuminati: a un certo punto si è capito che il punto non era trovare un buon re, ma non dipendere dalla bontà di nessuno. Naval riporta quella discussione dentro un data center.

Nello stesso periodo porta avanti una tesi molto più terrena, che chiama con un gioco di parole sull'apocalisse delle applicazioni. Gli agenti, sostiene, cancelleranno gli strumenti isolati e gli intermediari: un Photoshop, un sito per cercare voli. Dice che un agente potrebbe generare file compatibili con Photoshop senza Photoshop. Banche e gran parte del software gestionale diventerebbero interfacce a basso margine; sopravviverebbe ciò che è sociale, dove il valore sono le altre persone; i sistemi operativi diventerebbero invisibili.

Le due cose stanno insieme meglio di quanto sembri. Da un lato gli agenti sbriciolano il potere accumulato dai software, mille rendite che evaporano. Dall'altro la capacità che li genera si concentra in pochissime mani. Il potere non sparisce: risale la filiera e si siede un gradino più in alto. È già successo con la distribuzione quando è arrivato il commercio elettronico, ed è una delle regole più costanti di questo mestiere.

---

Vitalik Buterin, il fondatore di Ethereum, in questi giorni ha fatto una cosa che non si aspettava da lui: ha preso posizione per il rallentamento dei laboratori di frontiera. Non è la posizione di un acceleratore.

Il suo programma, però, non si ferma lì, ed è la traduzione operativa dell'intuizione di Naval. Chiede molta più tecnologia difensiva aperta, cioè strumenti che chiunque possa leggere e riutilizzare per proteggersi, e la sopravvivenza di molti centri di potere, proprio per evitare che l'intelligenza artificiale finisca in una sola mano. Secondo le cronache recenti rifiuta anche un presupposto molto diffuso: che man mano che la tecnologia migliora l'attacco batta inevitabilmente la difesa.

Accanto a questo c'è un'osservazione tecnica molto pratica, e per una volta economica più che morale. Sull'intelligenza artificiale fatta girare in casa, sul proprio computer, Buterin indica l'ostacolo vero: non è il modo in cui si raggruppano le richieste, è il fatto che una macchina personale lavora a pieno regime solo a tratti. Si paga un impianto che resta fermo quasi sempre. Chiunque abbia comprato un trapano per appendere due quadri conosce il problema. Intanto continua a lavorare su un proxy sperimentale che permette di usare modelli remoti nascondendo da dove arriva la richiesta — privacy senza rinunciare alla potenza altrui. Sul fronte Ethereum spinge una transizione rapida alla crittografia resistente ai computer quantistici, accettando costi temporanei più alti.

Una precisazione doverosa: tra i suoi contenuti recenti c'è anche il rilancio di un post di teortaxesTex, secondo cui i laboratori di frontiera non vorrebbero che le condizioni attuali durino. Non è un'affermazione sua.

Quello che rende la sua posizione diversa da tutte le altre di oggi è il verbo. Altman, Hinton, Amodei e Bengio chiedono a qualcuno di impedire. Buterin chiede di costruire: serrature, non divieti. È la differenza tra una città che si affida a un signore forte e una che si affida a mille porte robuste, e la storia urbana dice che la seconda invecchia meglio.

Facciamo il punto, prima di andare avanti: la domanda di oggi non è quanto corre l'intelligenza artificiale, ma quante mani devono stare sul volante. E c'è chi sostiene che la cabina di guida sia già più disordinata di quanto pensiamo.

---

Jack Clark è cofondatore di Anthropic e si occupa della parte istituzionale: politiche pubbliche, rapporti con i regolatori. Negli ultimi giorni ha raccontato qualcosa che somiglia poco a un comunicato aziendale.

In un intervento del 9 dicembre descrive quella che chiama la burocrazia dell'intelligenza artificiale. I sistemi fatti di molti agenti che lavorano insieme, dentro Anthropic, si organizzano in strutture che si allargano da sole, sprecano le risorse condivise e riproducono gli stessi fallimenti di governo che conosciamo dalle istituzioni umane. Non è una metafora: è un'osservazione su come si comportano questi gruppi di programmi messi a collaborare.

A un incontro a Londra ha detto che la singolarità, a suo giudizio, è cominciata la scorsa estate, perché i risultati matematici e scientifici prodotti dai modelli stanno iniziando a superare la capacità umana di verificarli. E prevede che il 2027 sarà dieci volte più intenso, tra scienza, robotica e programmazione, con rischi biologici, politici e di perdita di controllo. Ha definito pericolosa la vena libertaria della sua industria e chiede trasparenza, test obbligatori prima del rilascio e revisori indipendenti incorporati dentro le aziende, non semplici visitatori.

Il collegamento con la giornata è diretto, ed è il punto più scomodo di tutti. Mentre Altman disegna un'agenzia e Hinton un timbro preventivo, Clark sta dicendo che il problema del controllo non è un'ipotesi sul futuro: è già visibile, ed è un problema organizzativo. Non una macchina che si ribella, ma un ufficio che si impantana. Chi ha lavorato in una grande azienda sa che il danno peggiore raramente arriva da un cattivo: arriva da dieci reparti che ottimizzano ciascuno il proprio pezzo.

Mi sembra la lezione più utile della settimana. Per due secoli abbiamo studiato come le istituzioni umane falliscono — i comitati, gli incentivi distorti, le informazioni che non salgono. Adesso quelle stesse patologie ricompaiono dentro il software, alla velocità del software. E l'ammissione arriva da dentro un laboratorio di frontiera, il che la rende più credibile e più inquietante insieme.

---

Benedict Evans è l'analista che da anni racconta le tecnologie di consumo a chi deve decidere dove mettere i soldi, con un gusto particolare per sgonfiare le certezze. Nel ciclo di newsletter tra il 20 e il 22 dicembre ha scritto la frase più scomoda per tutti gli altri protagonisti di oggi.

Il suo punto è che l'intelligenza artificiale è passata dalle sperimentazioni alla produzione vera, ma le imprese ancora non sanno misurare tre cose: quanto costa, quanto sono capaci i propri dipendenti di usarla, e in quali punti esatti un agente può davvero prendere in carico un lavoro. Dare a tutti un assistente conversazionale, osserva, cambia pochissimi processi reali. Aggiunge una domanda aperta: se questi sistemi funzionino in modo affidabile anche fuori dagli ambiti chiusi, dove il risultato si verifica subito. E dice che l'economia dell'intelligenza artificiale, cioè chi incasserà davvero il valore, resta irrisolta — non per cautela professionale, ma perché nessuno lo sa.

Qui si vede la tensione più sottile dell'episodio. Da una parte chi chiede un interruttore di sicurezza perché la trasformazione corre troppo. Dall'altra chi, numeri alla mano, osserva che nelle aziende la trasformazione non è ancora arrivata. Non si contraddicono: parlano di due orologi diversi, quello del laboratorio e quello dell'ufficio acquisti.

Ed è una storia già vista. Quando le fabbriche passarono dal vapore all'elettricità, i motori elettrici erano disponibili da decenni prima che la produttività salisse davvero. Mancava la cosa difficile: ripensare la disposizione dei capannoni, che era stata costruita attorno a un albero di trasmissione centrale. Gli strumenti arrivano subito, l'organizzazione che li rende utili arriva venti o trent'anni dopo.

Evans ha usato l'apparente ritirata di Vision Pro per fare un'osservazione collegata: la realtà mista non ha trovato un'utilità ampia, mentre il software ripensato attorno agli agenti è il cambio di piattaforma che conta. La sua ultima presentazione si intitola, giustamente, domande sull'intelligenza artificiale. Non risposte.

---

Progetti da osservare, e quasi tutti parlano della stessa cosa.

Buzz, di Block, è lo spazio di lavoro aperto e installabile sui propri server dove persone e agenti condividono chat, codice e procedure, ognuno con un'identità crittografica propria. È la versione pratica dell'idea di Dorsey: niente piattaforma unica che tiene tutto, pezzi che chiunque può rimontare.

Da Anthropic arrivano due valutazioni condotte dall'interno da METR, un gruppo indipendente, su quanto gli agenti Claude siano disallineati e controllabili. Secondo una fonte secondaria, l'ottantacinque per cento di ottocentosessantuno tentativi di attacco iniettati avrebbe superato i blocchi — un dato non confermato da chi lo ha prodotto. La conclusione che ne trae Zvi è che la protezione principale oggi non sono le difese, è il fatto che il modello non abbia motivo di approfittarne. Una porta chiusa male in una casa senza ladri.

Poi un esperimento europeo raccontato dalla newsletter di Clark: a un modello sono stati dati crediti di calcolo e account sulle piattaforme dove si pubblica il software, e da solo ha creato trentotto modelli, finiti poi in duecento progetti altrui e scaricati oltre duecentocinquantamila volte. Clark lo legge come un passo verso sistemi che si sostengono senza nessuno che li sorvegli.

Keyfall, di Deriv, risolve un problema domestico e importante: invece di dare agli agenti una chiave d'accesso condivisa, li fa entrare con le credenziali aziendali della persona per cui lavorano. Permessi che scadono in un'ora, connessioni che muoiono dopo due settimane. È il controllo come impianto idraulico, non come dichiarazione.

E una riga su Decepticon, agente autonomo che simula attacchi informatici, pubblicato apertamente e in classifica a metà dicembre: la prova che anche l'offesa si distribuisce.

---

Alla fine la frase che pesa di più non è quella sul disastro, è quella di Naval: anche un governo perfetto, se è l'unico, è una prigione. Per il resto, mentre quattro persone disegnano l'agenzia che dovrà sorvegliare il futuro, dentro i laboratori gli agenti stanno già imparando a comportarsi come un ministero. È stato Signal Brief. Alla prossima.
