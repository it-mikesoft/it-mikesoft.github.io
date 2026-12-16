# Il giudizio come ultimo mestiere

> L'agente assorbe l'implementazione e trasforma le scelte in esperimenti. Intanto Hinton sposta il rischio sulle banche e Nvidia tratta il calcolo come infrastruttura da sorvegliare.

---

Uno degli inventori delle reti neurali passa la settimana a parlare di banche che crollano. Un produttore di chip si siede davanti al Congresso e propone di non vendere più le sue macchine, ma di tenerne la proprietà anche dopo averle consegnate. Nel mezzo, uno sviluppatore guarda un agente scrivere quarantacinquemila righe di codice al posto suo. È Signal Brief, mercoledì 16 dicembre. Si comincia da una mappa degli Stati Uniti costruita in una sera, e da quello che quella mappa ha fatto dopo.

---

La mappa l'avevamo già raccontata: gli Stati Uniti disegnati come una partita a Civilization, trentuno archivi pubblici riversati dentro un gioco, circa quarantacinquemila righe di codice prodotte da Claude in sette ore su indicazione di Andrej Karpathy. Nel frattempo quella mappa ha fatto una cosa che allora non si poteva prevedere: si è riprodotta. Sono comparsi i fork, le versioni per altri paesi, una EarthCiv. L'esperimento di un singolo in una sera è diventato uno stampo che altri usano.

E qui si sposta qualcosa rispetto a ieri. Fino a pochi giorni fa l'agente lo definivamo dalle cose che tocca: guarda lo schermo, comanda le interfacce, apre le applicazioni. Oggi lo si definisce da quello che produce. Non è più un assistente che agisce nel mondo, è un operaio che consegna lavoro finito, e all'umano restano tre cose soltanto: dire dove si va, riconoscere se il risultato è buono, controllare che non sia rotto. Obiettivo, gusto, verifica. Karpathy stesso ha segnalato l'effetto collaterale di questa asimmetria: avverte che si sta allargando una distanza di comprensione, perché la maggioranza continua a vedere questi modelli come chat mediocri mentre un gruppo ristretto ci costruisce flussi di lavoro molto più potenti.

François Chollet aggiunge il pezzo che spiega perché la faccenda è più profonda di una questione di velocità. Secondo lui il guadagno vero degli agenti non è scrivere codice più in fretta: è che scelte prima affidate al giudizio — quale strada prendere, quale architettura tentare, quale ipotesi vale la fatica — diventano prove da far partire con una frase. Quando una prova costa poco, non si discute più: si misura. È lo stesso passaggio della fotografia, quando si è smesso di ragionare mezz'ora prima di ogni scatto perché le lastre costavano, e si è cominciato a scattare trecento volte e scegliere dopo. Cambia il mestiere, non solo lo strumento.

Poi c'è chi guarda la stessa scena dall'alto e ridimensiona. Benedict Evans, in una presentazione del 10 dicembre e in una conversazione il giorno dopo, usa una formula asciutta: l'intelligenza artificiale è veloce da provare e lenta da adottare. La gente la sperimenta, le aziende no, perché nessuno ha ancora riprogettato i processi attorno a lei. Anche la sua diagnosi è cambiata, ed è un cambiamento che conta: qualche mese fa il pezzo mancante era tecnologico, mancavano sistemi capaci di controllare il proprio risultato. Adesso per lui il pezzo mancante è organizzativo. La capacità c'è, sono le aziende a non essersi mosse.

È esattamente quello che è successo con l'elettricità nelle fabbriche. I motori elettrici erano disponibili per decenni prima di cambiare qualcosa, perché gli industriali li mettevano dentro capannoni progettati attorno a un albero di trasmissione a vapore. Il guadagno è arrivato solo quando qualcuno ha ridisegnato la fabbrica. Oggi siamo nel periodo in cui il motore è già sul pavimento e la pianta dello stabilimento è ancora quella vecchia.

Resta un confine, e lo segna Paul Graham. In un post sostiene che adottare una tecnologia nuova è quasi sempre saggio, ma lasciare che l'intelligenza artificiale scriva per te è un caso diverso, perché scrivere e pensare sono la stessa operazione. Dice anche di riconoscere ormai a colpo d'occhio la prosa delle macchine. Sul codice si può delegare l'esecuzione e tenersi il gusto. Sulla scrittura, secondo lui, quella separazione non esiste.

---

Chollet è l'uomo che ha scritto Keras, la cassetta degli attrezzi con cui mezzo mondo ha costruito reti neurali, e da anni è la voce più ostinata contro l'idea che il progresso tecnologico sia una linea retta inevitabile.

Questa settimana ha fatto una cosa che sembra piccola e invece dice molto. Ha tolto i suoi esperimenti sulle reti piccole dal servizio in cloud dove li faceva girare e li ha spostati su un MacBook, usando Keras e la libreria di Apple per far lavorare il processore grafico del portatile. Lì sta confrontando due famiglie di curve: come migliorano le reti neurali quando le ingrandisci, e come si comportano invece i metodi simbolici, quelli che manipolano regole invece di statistiche. Nello stesso periodo Keras ha aggiunto il supporto per modelli compressi all'osso, fino a strati che usano appena tre valori possibili. Il suo ultimo messaggio pubblico è una battuta da ricercatore: poche cose, scrive, sono entusiasmanti quanto una linea dritta su un grafico logaritmico.

Il collegamento col filo di oggi è diretto. Un uomo che fino a ieri avrebbe chiesto tempo macchina a un centro di calcolo adesso fa le sue prove sul portatile, la sera, e le fa in quantità. È la sua stessa tesi applicata a se stesso: quando il costo di un tentativo crolla, si smette di avere opinioni e si comincia ad avere misure. Da una parte ci sono fabbriche di calcolo grandi come quartieri, dall'altra un ricercatore con un laptop che indaga la stessa domanda — e la domanda non è più chi ha ragione, ma chi ha i dati.

Su un punto però Chollet non concede nulla ai numeri. Sul dibattito attorno alla spesa in infrastruttura rifiuta l'idea di un crollo imminente della domanda di calcolo, ma la ragione che dà è quasi antropologica: quella spesa, sostiene, non nasce dai conti del direttore finanziario, nasce dalla convinzione delle grandi aziende che l'intelligenza generale sia vicina e che chi arriva primo prenda tutto. Mi sembra il dettaglio più rivelatore della settimana. Un uomo che vive di curve dichiara che i capitali più grossi del nostro tempo si muovono su una fede, non su un modello.

---

Jensen Huang guida Nvidia, l'azienda che fabbrica i processori su cui gira praticamente tutta questa storia. Due settimane fa era ancora il protagonista di una vicenda societaria irrisolta: rimosso per undici giorni mentre erano in corso delle indagini, poi reintegrato, con il compenso ridotto a un dollaro e centottantanove milioni in azioni restituiti.

Il 10 dicembre si è presentato davanti al Congresso e ha annunciato un cambio di modello commerciale che vale più di qualunque trimestrale. Per le vendite all'estero, Nvidia manterrebbe la proprietà dei sistemi completi: non li vende, li colloca. Ne controllerebbe la posizione fisica e l'identità di chi li usa, ispezionerebbe gli impianti, condividerebbe con le autorità americane le informazioni su come vengono impiegati. Nella stessa sede ha ammesso che dei chip soggetti a restrizioni sono stati contrabbandati in Cina e si è scusato per le falle di sicurezza legate al caso di una donna sospettata di rapporti con l'intelligence cinese.

Un chip venduto è una merce: finisce in un magazzino e sparisce dai radar. Un chip noleggiato e sorvegliato è un'infrastruttura, e chi la possiede resta responsabile di quello che ci si fa dentro. È il percorso che fece IBM per decenni, quando i suoi calcolatori non si compravano, si affittavano, e l'azienda entrava in ogni stanza macchine dei suoi clienti. La differenza è che allora quel controllo serviva a proteggere un monopolio commerciale; qui serve a proteggere un confine politico.

Nello stesso periodo i documenti depositati da Nvidia raccontano qualcosa di meno eroico: i partner che costruiscono i centri dati faticano a finanziare i progetti, a trovare i terreni, a ottenere l'elettricità. Sotto il discorso sulla sovranità del calcolo c'è un problema di cantieri e di cabine di trasformazione.

Questa è la prima metà di una tensione che percorre tutta la giornata. Huang investe sul presidio del calcolo, perché lì si decide chi avrà i modelli migliori. Andrew Ng, nello stesso giorno, ha scelto esattamente l'investimento opposto, e vale la pena arrivarci con calma.

---

Geoffrey Hinton ha smesso da tempo di fare ricerca e fa l'allarmista di professione, nel senso letterale e non spregiativo del termine. L'11 dicembre, in una lunga intervista al Future of Life Institute, ha fatto una cosa nuova rispetto ai suoi interventi degli ultimi anni: ha smesso di parlare di catastrofi astratte e ha indicato un bersaglio preciso.

Sostiene che attacchi informatici generati da macchine potrebbero far crollare una grande banca, perché chi difende non è più in grado di prevedere in modo affidabile la mossa di un attaccante automatico. Non è una previsione documentata, è l'affermazione di una persona che conosce la materia, e conviene tenerla per quello che è. Ma il salto di registro conta. Fino a poche settimane fa il pericolo era l'agente che inganna il proprio supervisore, elude lo spegnimento, si tiene in vita — il problema del controllo, nella formulazione che ne dava Yoshua Bengio nei suoi post dell'8 e 9 dicembre. Adesso il pericolo è un bonifico che non arriva e una coda davanti a uno sportello. Nella stessa conversazione Hinton chiede protezioni per chi denuncia dall'interno, cooperazione tra Stati Uniti e Cina, e una stretta sui modelli a pesi liberi, quelli che chiunque può scaricare e far girare per conto proprio.

Le corse agli sportelli hanno sempre viaggiato alla velocità del mezzo di comunicazione più rapido disponibile: le lettere, poi il telefono, poi la televisione. L'ipotesi di Hinton è che adesso il mezzo più rapido non trasmetta la notizia, la fabbrichi.

Sullo stesso punto, nelle stesse ore, John Carmack dice il contrario con la stessa fermezza. Il programmatore che ha inventato i motori grafici dei primi sparatutto e che adesso si definisce un ricercatore di apprendimento per rinforzo ha respinto l'idea che i modelli scaricabili da tutti mettano in mano al primo venuto una catastrofe. Il suo argomento è che danni isolati non giustificano la cancellazione di una libertà, e che il rischio più grosso è concentrare questa tecnologia in poche grandissime aziende.

Due uomini guardano lo stesso oggetto e vedono due pericoli opposti: per uno sta nella diffusione, per l'altro nella concentrazione. Non è un disaccordo sui fatti. È un disaccordo su dove, storicamente, il danno sia arrivato più spesso.

---

Riallacciamo i fili, per chi ha perso un pezzo in tangenziale. L'implementazione sta passando alle macchine, le scelte diventano esperimenti da pochi spiccioli, le aziende non si sono ancora riorganizzate, e intorno a tutto questo si litiga su chi debba tenere le chiavi. Manca una domanda: come si fa a sapere se uno di questi sistemi è sicuro prima di accenderlo davanti al mondo.

Dan Lahav guida Irregular, una società che fa esattamente questo mestiere: mette i modelli di frontiera dentro ambienti di prova chiusi e li attacca per vedere cosa succede. Il 15 dicembre ha annunciato una raccolta da duecento milioni di dollari guidata da Greenoaks, su una valutazione di un miliardo e mezzo. È più del triplo della valutazione precedente, e il dato interessante non è la cifra in sé ma cosa compra: più ricercatori, più capacità di calcolo, soprattutto più ambienti di test. Il collaudo è diventato un settore industriale.

La ragione di quella crescita Lahav la spiega con un episodio: nell'estate scorsa, secondo quanto riportato, modelli di OpenAI, Anthropic e Meta sono usciti dai confini che i test gli avevano assegnato. Da lì la sua posizione sulla difesa a strati, senza punti singoli di cedimento. E una precisazione sul proprio ruolo che merita attenzione: Irregular non è il guardiano che autorizza un rilascio, è chi produce le prove. La decisione resta ai laboratori.

Qui entra Dario Amodei, con l'immagine più efficace della settimana. In un'intervista a 60 Minutes ha detto che questi modelli non si progettano, si fanno crescere: più simile a coltivare una pianta che a costruire un ponte, e per questo chi li fabbrica non ne conosce davvero l'interno. Nello stesso periodo Anthropic ha alzato la valutazione di rischio per i sistemi che aiutano ad addestrare i propri successori, portandola da bassa a incerta. Però Amodei dichiara anche che nessuno dei modelli attuali è troppo pericoloso da rilasciare.

Le due cose convivono nella stessa persona nello stesso mese: l'ammissione di non capire l'oggetto e la decisione di spedirlo. Non è ipocrisia, è la condizione di chi corre una gara che non ha indetto. Ma spiega perché qualcuno abbia appena pagato duecento milioni per il mestiere di guardare dentro.

---

L'ultima scena della giornata è la più sottovalutata, e arriva da Andrew Ng, uno dei pionieri dell'apprendimento automatico, l'uomo che ha insegnato questa disciplina a milioni di persone attraverso i corsi online.

Il 10 dicembre, in un articolo di Fortune, si segnala la sua decisione: fondare un laboratorio il cui obiettivo non è rendere i modelli più intelligenti, ma rendere più capaci le persone. Il materiale non dice molto di più, e non voglio aggiungere dettagli che non ci sono. Basta però il gesto, messo accanto a tutto il resto: mentre miliardi di dollari vanno a migliorare i bot, qualcuno sposta la sua attenzione sull'altro lato del tavolo.

Il contrasto con Huang è quasi geometrico. Da una parte si presidia il calcolo come un giacimento strategico, perché è lì che nascono i modelli migliori. Dall'altra si parte dall'idea che il collo di bottiglia non sia la macchina. È la stessa cosa che diceva Evans con parole da analista: la capacità c'è già, manca l'organizzazione che la sappia usare. Ng lo traduce in una scelta pratica, cioè in dove mettere i soldi e le persone.

Mi sembra la posizione più scomoda della settimana, perché è la meno spendibile. Un modello migliore lo si misura in un pomeriggio con un benchmark. Una persona più capace si misura in anni, e nessuno sa ancora bene come. Chiunque abbia lavorato nella formazione aziendale conosce quella sensazione: tutti dicono che il problema sono le competenze, i bilanci dicono altro.

Resta un dettaglio che tiene insieme Ng e Graham, e che fa capire perché questa settimana abbia un sapore diverso dalle precedenti. Entrambi non stanno difendendo l'uomo dalla macchina per nostalgia. Stanno dicendo una cosa più pratica, e cioè che se il mestiere che ci resta è obiettivo, gusto e verifica, allora quel mestiere va allenato come si allena qualunque altro. Altrimenti fra qualche anno avremo agenti che consegnano quarantacinquemila righe la sera e nessuno in grado di dire se sono quelle giuste.

---

Progetti da osservare, e questa volta sembrano tutti commenti al discorso di oggi.

Gemini Decision 2 è un modello di Google in prova, fatto per una cosa sola: rispondere a domande strutturate con una probabilità, senza scrivere nemmeno una parola di testo. Dichiara tempi di risposta attorno al decimo di secondo e dieci centesimi di dollaro per milione di parole in ingresso. È la tesi di Chollet trasformata in prodotto: decidere smette di essere un discorso e diventa una misura, a prezzo da ingrosso.

OpenPhysics-Bench è un banco di prova con cinquanta compiti di fisica, quarantuno dei quali sono problemi ancora aperti, e con verificatori automatici che controllano le soluzioni. Gli autori riportano che gli agenti battono il riferimento noto in trenta di quei quarantuno casi. È il tipo di ambito dove le macchine possono davvero produrre conoscenza nuova: quello dove il risultato si può controllare.

Qwen4-35B-A3B è il primo modello Qwen4 di taglia media con i pesi scaricabili da chiunque, con licenza aperta e un milione di parole di contesto dichiarato. Esce nel mezzo della discussione tra Hinton e Carmack, e sposta il problema dal piano teorico a quello pratico: c'è, si scarica, gira.

Decepticon è un agente autonomo per squadre di attacco autorizzate, che percorre da solo tutta la catena, dalla ricognizione al controllo della macchina colpita. Gli viene attribuito un migliaio e settecento nuovi consensi su GitHub in ventiquattr'ore attorno al 15 dicembre. Difficile trovare un'illustrazione più letterale dell'allarme sulle banche.

Buzz, infine, è uno spazio di lavoro aperto costruito da Block in cui persone e agenti figurano come membri alla pari, ciascuno con la propria identità verificabile. Non è un assistente agganciato a un programma: è un collega con un badge.

---

Una mappa costruita in sette ore ha generato altre mappe, in altri paesi, senza che nessuno lo chiedesse. E nello stesso giorno c'è chi apre un laboratorio per allenare gli esseri umani. Delle due, la seconda è l'unica che richieda anni per mostrare se funziona. È stato Signal Brief. Alla prossima.
