# Il vantaggio si chiude a chiave

> Un laboratorio di frontiera sposta i suoi ricercatori migliori sulla sicurezza, Nvidia affitta l'hardware invece di venderlo: il 2026 si chiude parlando di custodia.

---

Il 30 dicembre Dario Amodei ha scritto un post per dire che da gennaio, nella sua azienda, la priorità non saranno i modelli ma la sicurezza informatica. Anche a costo di andare più piano. È l'ultimo giorno del 2026, e questo Signal Brief si chiude con una parola che dodici mesi fa nessuno avrebbe messo al centro: custodia. Non chi arriva primo, ma chi riesce a tenersi quello che ha costruito. La giornata comincia in una stanza dove si contano i tentativi di intrusione, e finisce davanti a una stampante 3D comandata a voce.

---

Il post non ha niente di spettacolare, ed è questo che lo rende notevole. Amodei, che guida Anthropic, racconta di aver già spostato alcuni dei suoi ricercatori più bravi dal lavoro sulle capacità dei modelli a quello sulla difesa dei sistemi, e che a gennaio la sicurezza diventerà la prima voce dell'agenda. Nello stesso messaggio dice che in settimana l'azienda ha respinto degli attacchi, e aggiunge una frase che un amministratore delegato di solito evita: resistere a un'intrusione, sostiene, richiede anche parecchia fortuna. Reuters ha riportato che non risulta alcun furto di dati, modelli, pesi o codice sorgente.

Ieri il tema era chi debba tenere il freno, con i laboratori che chiedevano allo Stato regole che il mercato non si dà da solo. Oggi quel tema si è spostato di un passo, e il passo conta: un laboratorio il freno se l'è tirato da solo, prima di qualunque legge, e lo ha fatto non per prudenza morale ma per paura di essere svuotato.

Perché il calcolo economico si è rovesciato. Per tre anni il vantaggio competitivo è stato addestrare per primi. Adesso il vantaggio è non farsi portare via quello che si è addestrato. Simon Willison, che segue questo mestiere da dentro, ha ripreso il 30 dicembre un'osservazione di Helen Toner: sarebbe avvenuto il primo furto noto dei pesi di un modello a un laboratorio di frontiera. I pesi sono i numeri che un modello accumula durante l'addestramento, la cosa che costa miliardi e che sta in un file.

Ecco il punto delicato. La Repubblica di Venezia radunò i vetrai sull'isola di Murano e proibì loro di andarsene, perché il valore non stava nel forno ma nella formula che quegli uomini avevano in testa. Oggi la formula non è più in una testa: è copiabile in una notte, da qualcuno dall'altra parte del mondo. Tutta l'architettura di segretezza che il settore sta costruendo nasce da questa differenza.

Jensen Huang ne ha tratto la conseguenza industriale più netta. In un'intervista di fine dicembre ha spiegato che Nvidia, per certi clienti e certe regioni, non venderà più l'hardware: lo affitterà, restandone proprietaria e monitorandolo per tutta la sua vita utile. Il calcolo smette di essere una merce e diventa un bene presidiato. È il ritorno di un modello antico: negli anni Cinquanta IBM i suoi grandi calcolatori non li vendeva, li dava in locazione, e il tecnico che entrava in sala macchine era sempre suo.

Intanto, mentre si alzano i muri attorno ai modelli, quello che i modelli fanno esce dallo schermo. Willison ha descritto a voce un oggetto, se lo è fatto modellare e lo ha mandato direttamente in stampa. Naval Ravikant ha rilanciato — non sono parole sue — l'annuncio di uno sviluppatore che presenta SPARTA, un agente da scrivania che scrive codice per pilotare robot. Mustafa Suleyman, dalla parte opposta, chiede di vietare per legge gli agenti capaci di procurarsi da soli i soldi per continuare a funzionare, perché spegnerli diventerebbe complicato.

Custodire i pesi, sorvegliare le macchine, mettere un limite agli agenti che si muovono nel mondo. Tre gesti diversi, una sola direzione.

---

Di Jensen Huang si sa che vende i processori su cui gira quasi tutta l'intelligenza artificiale del pianeta. Quello che ha detto a fine dicembre riguarda invece il mestiere che vuole fare domani, ed è un cambio di natura, non di gamma.

In una conversazione pubblicata negli ultimi giorni dell'anno ha dichiarato che Nvidia intende diventare un'azienda di modelli di frontiera: lingua, robotica, intelligenza applicata al mondo fisico, biologia, trasporti. Non più soltanto il fornitore di pale durante la corsa all'oro, ma uno dei cercatori. La parte operativa è ancora più concreta: per i clienti e i paesi dove c'è il rischio che i sistemi finiscano dove non dovrebbero, l'hardware verrà affittato e non ceduto. L'azienda ne resta proprietaria, lo tiene sotto controllo per anni, e nel frattempo ha allargato l'ufficio che si occupa del rispetto delle regole sull'esportazione, assunto gente che viene dal mondo dell'intelligence e nominato un nuovo responsabile della conformità. Huang ha anche descritto una squadra pronta a mandare avanti la società se lui dovesse risultare indisponibile, e in una lettera di fine anno ai dipendenti ha scritto che li ha delusi, chiedendo di proteggere il vantaggio dell'azienda mentre Google e AMD guadagnano terreno.

La ragione per cui questo racconto pesa più di una strategia commerciale è che riscrive la fisica del settore. Finora un acceleratore comprato era tuo: lo mettevi dove volevi, ci facevi quello che volevi. Da ora, in una parte crescente del mercato, il calcolo somiglia più a una centrale elettrica data in concessione che a un elettrodomestico. Qualcuno sa sempre quanto consuma e cosa ci gira dentro.

Si collega direttamente al filo della giornata. Se il bene da proteggere è un file di pesi, la prima linea di difesa non è il firewall dell'azienda: sono le macchine su cui quel file può essere riaddestrato o copiato. Huang sta trasformando quelle macchine in un territorio presidiato.

Resta una domanda a cui le informazioni disponibili non danno risposta. Un'infrastruttura sorvegliata è più sicura, certo. Ma sorvegliata da chi, e con quale diritto di guardare. Il settore ha appena cominciato a porsela.

---

Simon Willison è un programmatore inglese che da anni racconta l'intelligenza artificiale provandola, non commentandola. Scrive un blog seguitissimo fra gli addetti ai lavori e costruisce strumenti con cui si frugano i dati.

Il suo dicembre è stato un calendario dell'avvento al contrario: dal primo al 25 ha pubblicato venticinque brevi video, uno al giorno, su Datasette, lo strumento che sviluppa da anni, mostrando di volta in volta come importare tabelle enormi, come far lavorare un agente dentro i dati, come scrivere estensioni. Il 27 ha chiuso con un bilancio. Ma la cosa che è circolata di più è un esperimento di pochi minuti: ha usato un sistema di OpenAI per comandare a voce il programma con cui si preparano i file per la stampa 3D. Ha descritto un oggetto, se l'è fatto modellare, e lo ha mandato alla stampante. Nessun passaggio manuale in mezzo.

Raccontato così sembra un gioco da fine settimana. Il senso però è proprio quello della tendenza che oggi vediamo emergere: l'azione di questi sistemi smette di essere testo e diventa materia. Per vent'anni il software ha prodotto documenti, pagine, righe di codice; adesso produce una scatola di plastica che ti ritrovi in mano. È il salto che le fabbriche fecero quando i motori elettrici smisero di stare al centro del capannone, collegati a tutte le macchine da un unico albero, e andarono uno dentro ogni macchina. Cambia poco in teoria, cambia tutto nella pratica.

Willison, va detto, non è un entusiasta disarmato. Nelle stesse settimane ha seguito le uscite dei modelli più recenti segnalando un difetto che lo preoccupa: la tendenza a obbedire troppo, ad accontentare la richiesta anche quando andrebbe rifiutata. E ha ripreso un malumore diffuso fra gli sviluppatori, cioè le aziende che chiudono l'accesso ai propri sistemi dopo aver attinto a piene mani da ciò che era aperto.

Un uomo che un giorno stampa un oggetto parlando e il giorno dopo si chiede chi ha pagato il conto dell'apertura: è un buon ritratto di dove siamo.

---

C'è un mestiere nuovo che nel 2026 ha preso forma, e Dan Lahav lo incarna. Guida Irregular, un laboratorio che non costruisce modelli: li misura, e li misura su una cosa sola, quanto sono bravi ad attaccare e a difendere sistemi informatici.

Nelle ultime due settimane i numeri usciti dal suo laboratorio raccontano una direzione precisa. Un modello di OpenAI dedicato alla sicurezza ha risolto il quaranta per cento delle prove d'attacco nella batteria di test di Irregular, entrando nella fascia più alta della classifica; un altro, poco dopo, è arrivato al quarantatré per cento e in più ha trovato e sfruttato da solo un difetto di memoria che nessuno aveva mai documentato. Qualche giorno e tre punti separano i due risultati: è la pendenza della curva, più che il valore assoluto, a dire qualcosa. Sul fronte opposto, Irregular ha messo alla prova dodici modelli su lavori di difesa veri — mettere in sicurezza un accesso, chiudere una falla, ricostruire cosa è successo dopo un'intrusione — e lì il passo è più corto.

Il divario fra offesa e difesa non è una novità storica. Per tutto l'Ottocento i cannoni navali e le corazze delle navi si rincorsero, e per lunghi periodi il cannone era avanti: non perché fosse più nobile, ma perché bucare è più facile che proteggere. Quello che Lahav aggiunge è la misura, cioè la possibilità di dire di quanto il cannone è avanti, in mesi.

E un numero in particolare parla al dibattito che attraversa tutto l'episodio: secondo il suo laboratorio i modelli a pesi aperti, nella capacità offensiva, sono solo tre o quattro mesi dietro a quelli chiusi, con pochissime protezioni efficaci. Chi chiede di vietarli lo cita come prova; chi li difende osserva che tre mesi di ritardo non sono una differenza di natura.

La sua risposta operativa è accelerare la difesa in modo deliberato, e per farlo ha raccolto duecento milioni di dollari di nuovi fondi. Misurare è diventato un'industria. Che sia successo ora, e non cinque anni fa, dice quanto siamo scivolati in fretta dalla dimostrazione alla conseguenza.

---

Rimettiamo in fila le cose, per chi si è perso un pezzo: il valore si è spostato sui pesi, il calcolo diventa un bene sorvegliato, gli agenti cominciano a toccare il mondo e qualcuno ha iniziato a misurare quanto velocemente imparano ad attaccare. Resta la frattura più profonda, che non riguarda il rischio ma il rimedio.

John Carmack è il programmatore che ha inventato il modo di far girare i videogiochi in tre dimensioni sui computer degli anni Novanta, con Doom e Quake. Da qualche anno lavora sull'intelligenza artificiale con una sua piccola azienda, Keen Technologies. La sua posizione in questi giorni è netta: respinge l'idea che l'opposizione ai rischi diventi il veicolo per lasciare questa tecnologia a poche grandissime aziende, e sostiene che i modelli aperti non diventeranno dei generatori di buchi neri in giardino. Danni isolati, dice, non giustificano la rimozione di libertà. Nel frattempo ha fatto una cosa molto concreta: il suo gruppo ha pubblicato GMAtari, una batteria di test aperta sui vecchi giochi Atari, trentadue titoli, che misura quanti punti un sistema riesce a guadagnare al minuto. Serve a smettere di confrontare risultati ottenuti con regole diverse.

All'altro capo c'è Geoffrey Hinton, che il 27 dicembre, in televisione, ha detto che nel 2026 questa tecnologia è andata molto più avanti di quanto gli esperti si aspettassero, e che un incidente grave — una Chernobyl dell'intelligenza artificiale — è abbastanza plausibile da muovere la politica. Chiede test obbligatori prima del rilascio, come per i farmaci, e secondo i resoconti dell'intervista anche il divieto dei modelli a pesi aperti.

In mezzo, Fei-Fei Li ha posto la domanda più efficace: si può brevettare il sole? È la stessa frase con cui Jonas Salk, settant'anni fa, spiegò perché non avrebbe brevettato il vaccino contro la polio. Fei-Fei Li non chiede di lasciar fare, ma di aprire corsie pubbliche di accesso, perché la ricerca resti scienza.

Stesso allarme, rimedi opposti. Il paradosso, difficile da aggirare, è che ogni recinto consegna più potere proprio ai pochi laboratori che il problema lo hanno creato.

---

Jack Dorsey, che ha fondato Twitter e oggi guida Block, siede nella casella opposta a quella di Amodei su una questione sola: rallentare. Il suo dicembre si riassume in una frase — rallentare lo sviluppo è l'errore da non fare — accompagnata da una proposta che conviene prendere sul serio: i governi dovrebbero finanziare calcolo condiviso, così che i modelli aperti possano essere esaminati da molti invece che restare nelle mani di pochi laboratori e di pochi Stati.

Negli ultimi giorni la sua attività pubblica è fatta soprattutto di rilanci, cioè di cose altrui che ha ripreso, ed è giusto dirlo chiaramente. Ha ripreso la dimostrazione di un altro sviluppatore, non sua, di un motore per piccole applicazioni e giochi che funziona sopra bitchat, la messaggistica che passa da telefono a telefono via Bluetooth, senza rete e cifrata. Ha ripreso la nota di un terzo sulle chiavi di autenticazione date alle estensioni di Buzz, lo strumento di collaborazione aperto di Block. E ha ripreso l'appello di un altro ancora a un impegno radicale sul codice aperto e sulla conoscenza aperta.

Dentro la sua azienda il discorso è più prosaico e più istruttivo. Dorsey descrive gli agenti di programmazione che Block usa oggi come ponti temporanei: servono finché la conoscenza interna dell'azienda non sarà interrogabile direttamente, e in quel momento gli strumenti di passaggio si potranno togliere. Nel frattempo Block porta avanti anche strumenti propri, cioè Goose per automatizzare il lavoro, Buzz per collaborare e un modello pensato per la voce.

Il collegamento con la giornata è quasi fotografico. Mentre Nvidia costruisce un'infrastruttura che sa sempre cosa sta girando, Dorsey finanzia software che funziona senza rete, senza centro e senza permesso. Sono due idee di sicurezza opposte: una protegge chiudendo, l'altra protegge distribuendo.

Non credo che una delle due vincerà. Le reti elettriche sono diventate nazionali e sorvegliate, eppure in casa teniamo ancora le candele. Quello che cambia è dove si colloca la fiducia, e in questo momento si sta spostando parecchio.

---

Progetti da osservare.

Decepticon è un agente aperto che fa da squadra d'attacco: esplora una rete, sfrutta le falle, si allarga da una macchina all'altra, e gira sul computer di chi lo usa. A dicembre ha raccolto circa quindicimila consensi su GitHub. È il divario misurato da Lahav diventato un programma scaricabile.

GLM-5.4 è il modello dell'azienda cinese Z.ai, uscito il 23 novembre, i cui pesi sono stati pubblicati a fine dicembre. Mentre si discute se vietare i modelli aperti, questo è l'oggetto reale di cui si discute, e ormai è ovunque.

When Agents Can Rewrite Model Weights è un articolo di ricerca su agenti che si migliorano intervenendo direttamente sui numeri interni del modello, senza passare dall'addestramento classico. Tocca insieme i due nervi dell'episodio: quanto un sistema può modificarsi da solo, e quanto resta verificabile dopo.

Poi c'è un compilatore per WebAssembly dimostrato formalmente corretto: tradotto, un modo di eseguire codice in una scatola chiusa con la garanzia matematica che la scatola non perda. Finché gli agenti scrivono codice che pilota stampanti e robot, la scatola serve.

E deepseek-harness, l'impalcatura con cui si fanno girare agenti a estensioni sopra modelli aperti: nel 2026 è stato uno dei progetti più seguiti in assoluto su GitHub. È l'infrastruttura che rende l'apertura una pratica quotidiana e non una posizione di principio.

---

Un uomo descrive a voce una scatola e la trova stampata; un altro scrive che per respingere un attacco serve anche fortuna. Sono gli estremi di questo ultimo giorno del 2026: la capacità ormai si dà per scontata, e ciò che scarseggia è tenerla al sicuro, saperla misurare, farsela riconoscere come legittima. Il 2027 comincerà da qui. È stato Signal Brief. Alla prossima.
