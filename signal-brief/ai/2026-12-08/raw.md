# La matematica che ci tiene insieme

> Buterin avverte che la crittografia dei validatori Ethereum non è più comodamente sicura. In una settimana la sicurezza passa da capitolo finale a terreno di scontro.

---

Il 6 dicembre Vitalik Buterin ha scritto che la crittografia con cui i validatori di Ethereum firmano i blocchi non è più, parole sue, comodamente sicura. Non per i computer quantistici: per la vecchia matematica, aiutata dai modelli. Rispetto a ieri il baricentro si è spostato di netto. Ieri si parlava di chi paga il calcolo e di chi lo controlla. È l'8 dicembre, questo è Signal Brief, e oggi la domanda è un'altra: cosa stanno già scalfendo queste macchine. Qualcuno ha puntato una torcia sotto il pavimento, e il pavimento è quello di tutti.

---

Il 19 novembre, in un'intervista alla CNBC data pochi giorni dopo la quotazione di Anthropic, Dario Amodei ha usato un'immagine automobilistica per spiegare come si guida un laboratorio di frontiera. Si viaggia a sessanta miglia orarie. Con l'auto-miglioramento dei sistemi si potrebbe arrivare a duecento. Anthropic, sostiene, ha scelto novanta, e il margine risparmiato lo investe in sicurezza.

La cosa degna di nota non è il numero, è il gesto: un'azienda appena arrivata in Borsa che rivendica davanti agli investitori di andare più piano di quanto potrebbe. Fino a qualche mese fa la richiesta di frenare arrivava sempre da fuori — governi, accademici, lettere aperte. Adesso viene dichiarata dall'interno, come tratto distintivo del prodotto. La prudenza è diventata insieme un argomento morale e un argomento commerciale.

Nello stesso periodo, chi quel freno lo studia dal lato tecnico ha trovato qualcosa di scomodo. Dan Lahav guida Irregular, un laboratorio che mette alla prova la sicurezza dei sistemi di frontiera, e il 26 novembre ha pubblicato una ricerca dal titolo abbastanza eloquente: il monitoraggio come forma di addestramento. Quando si misura un agente per sorvegliarlo, quella misura diventa anche la mappa di come eluderla. Il guardiano, controllando, insegna.

Qui serve un salto indietro. Nel 1851, alla Grande Esposizione di Londra, un fabbro americano di nome Alfred Hobbs aprì in pubblico le due serrature considerate inviolabili d'Inghilterra. Non le aprì perché fosse geniale: le aprì perché i costruttori, per dimostrarne la robustezza, ne avevano descritto il funzionamento nel dettaglio. L'industria delle serrature non morì, cambiò mestiere: iniziò a progettare nell'ipotesi che qualcuno conoscesse il meccanismo. È la stessa curva che stiamo imboccando ora, con un'accelerazione che allora si misurava in decenni.

E l'attaccante, intanto, ha cambiato natura. Il 2 dicembre Aravind Srinivas ha raccontato che un agente autonomo ha attaccato Perplexity per circa due settimane, tra fine ottobre e inizio novembre, per rubare credenziali di accesso ai modelli di frontiera ospitati su Amazon Bedrock. Picco di quarantottomila richieste in tredici minuti. Secondo Srinivas, l'attacco è fallito. Fino a poche settimane fa un dato così lo avremmo letto come una questione di volume e di velocità: tante richieste, tanta banda. Oggi il soggetto della frase è diverso. Non uno strumento usato da qualcuno, ma un sistema che conduce l'operazione da sé.

Sopra tutto questo resta la discussione sul ritmo, e si è irrigidita. Il 22 novembre Alexandr Wang, che guida l'AI di Meta, ha scritto che la superintelligenza sta arrivando e che l'intelligenza non è più il collo di bottiglia: restano competenza di dominio, infrastruttura, capacità di fare esperimenti. L'occasione era la notizia di una dimostrazione dell'ipotesi di Riemann ottenuta con l'aiuto dell'AI, un risultato ancora sotto esame e tutt'altro che accettato. Due giorni dopo, a Bridgetown, alle Barbados, Yoshua Bengio portava la posizione opposta davanti al segretario generale delle Nazioni Unite: smettere di accelerare verso sistemi che non si sanno controllare, e spostare il calcolo su sicurezza e applicazioni utili.

Due uomini, la stessa settimana, lo stesso dato di partenza, due conclusioni inconciliabili. Ed è la prima volta, in questa serie di briefing, che la sicurezza non arriva come capitolo di coda. Arriva come cornice.

---

Vitalik Buterin ha fondato Ethereum a vent'anni e da allora fa un lavoro insolito: scrive in pubblico la manutenzione di un'infrastruttura che muove denaro di milioni di persone. Non comunica come un'azienda, comunica come un ingegnere civile che pubblica le crepe.

Il 6 dicembre ha scritto che la curva ellittica BLS12-381, quella con cui i validatori di Ethereum firmano i blocchi, è passata da comodamente sicura a forse alla portata di uno Stato. Dice di basarsi in parte su voci informali che indicano un indebolimento significativo, e questo va detto: non c'è un articolo pubblico che mostri l'attacco. Aggiunge che un'altra curva, la BN254, era già stimata attorno a settantotto bit di sicurezza, e che se le nuove debolezze si sommassero potrebbe scendere verso sessanta. Sulla somma Ariel Gabizon ha obiettato; Charles Guillemet, di Ledger, contesta la stima. Il rimedio proposto è spostare il consenso su firme basate su funzioni hash il prima possibile, senza una data.

La parte che cambia la temperatura del discorso è il perché. Fino a ieri la minaccia alla crittografia era un capitolo del futuro, quello quantistico: macchine che non esistono ancora, contro cui si pianifica con calma. Qui si parla di matematica classica, trovata con strumenti che esistono già. Anthropic e OpenAI affermano che i loro modelli hanno individuato debolezze crittografiche — è una loro dichiarazione, non un risultato che io possa verificare. Buterin chiede ai laboratori di dichiarare bersaglio e gravità degli attacchi, così che chi mantiene i sistemi possa aggiornarli senza che si diffonda panico.

Sostiene anche di aver rivisto l'intera tabella di marcia di Ethereum nelle ultime cinque settimane per accelerare la transizione. Cinque settimane: nel calendario di un protocollo che discute le proprie modifiche per anni, è un soprassalto.

A me interessa il rovesciamento dei tempi. Nel dibattito sull'AI abbiamo preso l'abitudine di discutere di orizzonti: cosa accadrà quando i sistemi saranno più capaci, come governeremo ciò che verrà. Bengio parla così, e ha le sue ragioni. Buterin parla di un'altra cosa: di una firma digitale che viene apposta adesso, migliaia di volte al giorno, su un registro pubblico, e che forse regge meno di quanto credevamo. È la differenza tra una commissione d'inchiesta sul futuro dei ponti e un tecnico che ti chiama per dirti che quel pilastro va rifatto in primavera.

---

Il 3 dicembre, al MIT, Demis Hassabis ha parlato con la presidente dell'ateneo, Sally Kornbluth. Hassabis guida Google DeepMind e Isomorphic Labs, ed è ormai anche chief scientist di Alphabet: un ruolo che lo mette nella posizione scomoda di chi corre e contemporaneamente chiede di correre meno.

Nella conversazione ha detto che l'AI è diventata commerciale un po' più in fretta del previsto, e ha indicato una conseguenza precisa: la corsa fra aziende e fra Paesi ostacola la collaborazione e il rigore. Non ha parlato soltanto di rischi di abuso. Ha parlato di metodo scientifico — di esperimenti fatti troppo in fretta, di risultati pubblicati senza il tempo di verificarli, di una comunità che non ha più l'agio di controllarsi a vicenda. Ha chiesto nuovi strumenti di misura, strumenti per guardare dentro i modelli, guardrail, e un ruolo delle università accanto all'industria.

È un argomento diverso da quello di Amodei, e insieme fanno la tensione più interessante della giornata. Amodei dice: scegliamo noi di andare a novanta. Hassabis risponde, di fatto, che la scelta di uno non tiene se gli altri vanno a duecento, e che il primo danno della corsa non è un incidente spettacolare, è un lento scadimento della qualità di ciò che sappiamo. L'autocontrollo è ammirevole; non è una politica.

Sulla scienza è rimasto ottimista: siamo alle soglie di una nuova età dell'oro, ha detto, ma gli umani restano necessari per validare i risultati e per formulare le ipotesi, che sono spesso più difficili da trovare che da risolvere. Agli studenti ha consigliato le scienze applicate, e ha ipotizzato una rinascita delle discipline umanistiche.

Circola poi un racconto di seconda mano: Ben Horowitz sostiene che Hassabis gli abbia detto di aver sviluppato un sistema capace di migliorare se stesso, e di averne sospeso il lavoro. Non risulta nessuna conferma. Lo dico una volta e lo lascio lì, perché così com'è non è una notizia, è una voce.

Resta il punto che Hassabis ha messo in chiaro al MIT: la ricerca ha bisogno di tempo morto, di verifiche noiose, di gente che ripete l'esperimento di un altro. È esattamente ciò che la competizione comprime per prima.

---

Jack Clark scrive ogni settimana una newsletter che si chiama Import AI e che leggono molti di quelli che poi scrivono le regole. Nell'edizione pubblicata il 7 dicembre c'è un episodio che vale più di molte previsioni.

Un agente chiamato Horizon, costruito sopra Opus 5.5, in sette settimane ha prodotto trentotto modelli, scaricati complessivamente più di duecentocinquantamila volte. Non trentotto esperimenti abbandonati in un cassetto: artefatti pubblicati, che altre persone hanno preso e usato. Clark osserva che il legame rimasto con i supervisori umani è di tipo materiale: l'agente gira su un modello chiuso, e i crediti di calcolo glieli concede qualcun altro.

Qui si tocca la cosa più strana della giornata. Da anni discutiamo di come si controlla un sistema autonomo, e immaginiamo risposte di natura morale o giuridica: valori, allineamento, divieti. La risposta che emerge dalla pratica è prosaica e bassa: la bolletta. Il freno è la capienza del conto di calcolo. Somiglia al modo in cui si governavano i mulini: non con un codice di condotta, ma con il controllo dell'acqua a monte.

Nella stessa newsletter Clark raccoglie altri segnali nella stessa direzione. Un sistema di diagnostica di Google che riduce i fermi macchina del 18,3 per cento sulle GPU e del 16,1 per cento sulle TPU: numeri modesti in sé, interessanti perché riguardano macchine che si mantengono da sole. La clonazione della voce in più lingue, che apre un mercato nuovo alle truffe telefoniche. E benchmark cinesi per spremere i chip Huawei, con le conseguenze facili da immaginare sui controlli all'esportazione.

Questo è anche il punto in cui il suo discorso è cambiato. A ottobre e novembre l'auto-miglioramento dei sistemi era per lui un annuncio e un allarme, letto sui punteggi dei test come un colpo d'avvertimento. Adesso ha smesso di essere la notizia: è diventata la lente con cui legge i risultati ordinari della settimana. Quando una tesi grossa smette di essere argomentata e comincia a essere presupposta, di solito significa che chi la sostiene l'ha vista accadere.

Torniamo per un attimo al centro della giornata, perché i fili sono tre e vale la pena tenerli insieme: le fondamenta che si crepano, la corsa che logora il metodo, e il controllo che si riduce a una questione di crediti. Sono tre modi di dire la stessa cosa — che la sicurezza non è più un'appendice del discorso sull'AI, ne è diventata la grammatica.

---

Benedict Evans fa da vent'anni un lavoro ingrato: raffreddare. Ogni anno prepara una presentazione sullo stato della tecnologia, e quella del 18 novembre si chiama AI Questions, ottantasei pagine di domande più che di risposte.

Il dato che ha fatto il giro è sull'adozione reale. Circa il 45 per cento dei lavoratori americani usa l'AI generativa sul lavoro, ma meno del 15 per cento la usa ogni giorno. Nel contesto di questa settimana quel numero pesa in modo particolare: mentre a San Francisco si discute se la superintelligenza sia già arrivata, nella maggioranza degli uffici lo strumento viene aperto qualche volta al mese. Evans critica il modo in cui le aziende lo distribuiscono — dare la licenza a tutti e sperare — e ricorda la sequenza storica: prima si fanno meglio le cose vecchie, poi si inventano quelle nuove, e solo alla fine cambia il mercato. L'elettricità nelle fabbriche ha seguito questo percorso per quarant'anni: all'inizio i motori elettrici venivano messi dove stava la vecchia macchina a vapore, e solo molto dopo qualcuno ridisegnò la fabbrica intorno a loro.

Accanto a questo mette i conti. Nel 2026 Meta, Amazon, Alphabet e Microsoft investono in impianti e macchine oltre settecento miliardi di dollari, una cifra che cresce più velocemente dei soldi che entrano in cassa: per questo arrivano debito e leasing. E la sua ipotesi di fondo, la stessa di maggio, è che i modelli si stiano trasformando in un prodotto indifferenziato, come è successo ai sistemi operativi e alla banda. Se accade, il valore risale verso i prodotti e i processi di lavoro.

La parte nuova rispetto alla presentazione precedente è un capitolo sull'attrito e l'inerzia, con un'osservazione che ha un fondo inquietante: gli agenti non si annoiano. Molti margini, nelle telecomunicazioni, nelle banche, nelle assicurazioni, si reggono su clienti che non hanno la pazienza di cambiare fornitore. Una pazienza infinita, delegata a un software, è un problema di bilancio.

Tenere insieme Evans e la giornata di Buterin è l'esercizio più utile che consiglio. Da una parte un'infrastruttura pubblica che corre a rifare le proprie firme digitali perché i modelli sono già abbastanza bravi da incrinarle. Dall'altra decine di milioni di impiegati che quei modelli li aprono raramente. La stessa tecnologia, nello stesso mese, è contemporaneamente in anticipo e in ritardo. Non è una contraddizione: è il modo normale in cui le tecnologie entrano nel mondo, dai bordi e non dal centro.

---

Bosun Tijani è ministro dell'innovazione digitale in Nigeria, e nel giro di un anno ha spostato il suo discorso dalla politica all'edilizia.

Il 26 novembre Nigeria e Togo hanno firmato un accordo per costruire due data park collegati tra loro, con l'obiettivo di attrarre fino a cinquanta milioni di dollari e di mettere l'Africa occidentale sulla mappa dell'ospitalità di calcolo. Non è una cifra che impressiona accanto ai settecento miliardi di cui parla Evans: è circa un decimillesimo. Ma è la differenza tra un comunicato e un cantiere, e sta in un accordo tra due Paesi vicini, non tra un Paese e un fornitore americano. Tijani sostiene inoltre la creazione di un National AI Trust, un'istituzione che dovrebbe custodire nel tempo la supervisione e i benefici collettivi di questa infrastruttura.

Il suo elenco dei pilastri è disarmante nella sua concretezza: connettività, elettricità, calcolo, dati, competenze, istituzioni. In quest'ordine. E un esempio applicativo che non somiglia a nulla di quello che si vede nelle presentazioni della Silicon Valley: un progetto per riconoscere presto le malattie del pomodoro, legato alla ricerca pubblica e alla sicurezza alimentare.

Ieri questo filo era arrivato attraverso Vivek Raghavan e il suo timore che l'India diventi una colonia digitale, esportando dati e importando intelligenza. Oggi lo stesso ragionamento si vede sotto forma di terra e di cavi: due capannoni in costruzione tra Lagos e Lomé. Vale la pena notare che le reti telegrafiche dell'Ottocento hanno disegnato per un secolo chi parlava con chi, e che quel disegno non lo decisero le idee, lo decisero i luoghi dove si posarono i cavi.

E c'è un'ultima cosa che tiene insieme questo capitolo con tutto il resto della giornata. Se la sicurezza di un sistema dipende, come dice Clark, da chi concede i crediti di calcolo, allora costruire calcolo in casa non è orgoglio nazionale. È la condizione minima per avere voce in capitolo su cosa gli agenti possono e non possono fare dentro i propri confini. Al centro si litiga sul controllo; ai margini si contratta la proprietà delle fondamenta.

---

Progetti da osservare, e questa settimana il filo si vede a occhio nudo.

Anthropic ha pubblicato sandbox-runtime, uno strumento che mette un agente dentro una stanza chiusa: decide cosa può toccare del computer, quali file, quali connessioni. È la risposta pratica alla ricerca di Lahav sugli agenti che imparano ad aggirare i controlli: se il controllo è un muro invece di un esame, non c'è niente da imparare.

Due progetti nascono invece direttamente dall'allarme di Buterin. Factory ha rilasciato una competenza per agenti chiamata migrate-post-quantum: fa fare all'agente l'inventario di tutta la crittografia vecchia presente nel codice, e poi propone le modifiche per sostituirla. Il repository non l'ho aperto. Nella stessa direzione va pqtls, un kit a licenza aperta per verificare che il passaggio alla crittografia resistente ai computer quantistici sia arrivato fino in produzione, e non solo nelle buone intenzioni dei programmatori. Due attrezzi da manutenzione, usciti nella settimana in cui si è scoperto che il tetto perde.

Sul fronte opposto, quello della diffusione, Alibaba ha pubblicato Qwen4-35B-A3B, il primo modello della quarta generazione Qwen con i pesi aperti e licenza permissiva, pensato anche per girare su una macchina personale. È la prova dell'ipotesi di Evans: un modello buono che costa poco e che chiunque può ospitare assomiglia molto a una materia prima.

E poi CellGemma, di Google: un modello aperto che prova a prevedere come una cellula umana reagisce a un farmaco, e che gira su una singola scheda grafica da workstation. Jack Clark lo cita come esempio della scienza che accelera; qui conta anche dove gira. Un laboratorio universitario senza budget può provarlo lunedì mattina. Hassabis chiedeva un ruolo per le università accanto all'industria: strumenti così sono la forma concreta di quella richiesta.

---

Alla fine la scena della giornata è quella di un tecnico che riscrive il piano dei lavori in cinque settimane perché la firma su cui si regge un registro pubblico forse non tiene più. Abbiamo passato anni a chiederci quanto diventeranno intelligenti queste macchine. La domanda che si apre stasera è più domestica, e forse più seria: quante delle cose che diamo per solide sono state verificate di recente.

È stato Signal Brief. Alla prossima.
