# Il collo di bottiglia siamo noi

> Un agente costruisce un intero progetto in sette ore. Mentre la capacità diventa operativa, la domanda si sposta: chi ha il diritto di verificarla.

---

Domenica 29 novembre, Signal Brief. Ieri si discuteva di quale variabile fosse diventata scarsa nella corsa all'intelligenza artificiale, e la risposta sembrava assestata: non i modelli. Oggi quella diagnosi ha smesso di essere un'opinione di leader del settore ed è diventata una cosa che si può guardare funzionare. Qualcuno ha chiesto a un agente di costruire un progetto intero, da solo, e l'agente lo ha consegnato in una mattinata di lavoro. Da quel momento la conversazione ha cambiato argomento: non più quanto sono capaci le macchine, ma chi ha il diritto di controllarle.

---

Il 26 novembre Andrej Karpathy ha pubblicato una cosa che si chiama usaciv: una mappa giocabile degli Stati Uniti, in stile Civilization, dove al posto di territori immaginari ci sono dati reali — censimento, economia, energia, meteo, bilanci pubblici. Trentuno insiemi di dati pubblici, circa quarantacinquemila righe di codice, costruita da Claude Opus 5.5 in sette ore circa. Karpathy non ha scritto il programma: ha dato un obiettivo e ha guardato.

È un dettaglio che vale più di molte dichiarazioni. Fino a ieri la frase "l'intelligenza non è più il collo di bottiglia" era un'affermazione di dirigenti, ripetuta da Alexandr Wang di Meta e contestata da altri. Adesso è una ricevuta. Nello stesso giro di giorni John Carmack — il programmatore che ha scritto i motori grafici dei primi videogiochi in tre dimensioni — è arrivato alla stessa conclusione dalla direzione opposta: aveva guardato un progetto, aveva calcolato quanta fatica umana servisse per portarlo da prototipo a prodotto, e lo aveva giudicato troppo oneroso. Ha rifatto il conto e ha cambiato idea, perché gli agenti rendono sopportabile quel peso. Una stima rivista al rialzo è una cosa noiosa da raccontare e importante da capire: significa che il confine di ciò che una squadra piccola può tentare si è spostato.

Qui il cambiamento rispetto a ieri è preciso. Ieri il collo di bottiglia era una diagnosi — mancano competenza di dominio, infrastruttura, sperimentazione. Oggi è una misura: quanto riescono a estrarre, da questi agenti, le persone e i modi in cui lavorano. Si valuta su lavori portati a termine, non su test di laboratorio. Ed è per questo che l'analisi di Benedict Evans, che un anno fa suonava provocatoria, oggi sembra quasi conservativa: se i modelli diventano merce indifferenziata e il valore sale verso prodotti, dati e flussi di lavoro, allora il vantaggio non appartiene più a chi addestra, ma a chi orchestra.

Somiglia molto a quello che è avvenuto con l'elettricità nelle fabbriche. Per vent'anni le aziende hanno comprato motori elettrici e li hanno attaccati dove prima stava l'albero di trasmissione a vapore, ottenendo guadagni modesti. Il salto arrivò quando qualcuno riprogettò il capannone intorno al fatto che ogni macchina poteva avere il suo motore. La corrente era disponibile da tempo; mancava il disegno della fabbrica. Oggi la corrente si chiama agente, e la fabbrica è ancora da ridisegnare.

Ma se la capacità si diffonde, cresce un problema diverso: capirla. Il 27 novembre Jack Clark, che segue la politica dell'intelligenza artificiale per Anthropic e scrive una newsletter molto letta nel settore, ha pubblicato un racconto speculativo dove immagina un mestiere nuovo, dedicato a tradurre in conoscenza umana scoperte che le macchine producono più in fretta di quanto noi riusciamo a verificarle. Non è fantasia astratta: la settimana ha offerto il caso perfetto, una dimostrazione dell'ipotesi di Riemann attribuita a Claude insieme al matematico Levent Alpöge, ancora sotto esame. Wang ha usato proprio quel risultato per datare l'urgenza, dicendo che la superintelligenza sta arrivando e che un'autoprogrammazione senza vincoli diventerebbe ingovernabile.

Ed è qui che la giornata si spacca davvero. Perché tutti concordano che qualcosa vada contenuto. Nessuno concorda su chi tenga le chiavi.

---

Vitalik Buterin è l'uomo che ha inventato Ethereum, e da anni usa quella posizione per dire una cosa sola in molti modi: le infrastrutture che contano non dovrebbero dipendere dalla buona volontà di chi le gestisce. Il 28 novembre ha applicato quel principio all'intelligenza artificiale, in un saggio di risposta allo scrittore Scott Alexander.

Il bersaglio ha un nome: il "Plan C". È la strategia implicita di questi mesi — un piccolo gruppo di laboratori di frontiera corre verso sistemi sempre più capaci, con l'intesa che a un certo punto, quando sarà necessario, decideranno loro di fermarsi. Buterin la respinge su due piani. È fragile, perché appoggia la sicurezza di tutti sulla disciplina di pochi, e la disciplina sotto pressione competitiva è la prima cosa che cede. Ed è ingiusta, perché nessuno ha eletto quei laboratori. Al suo posto propone salvaguardie che chiunque possa verificare dall'esterno, verifica formale, lavoro serio su sicurezza digitale e biologica, e modelli a pesi aperti — cioè sistemi che si possono scaricare, ispezionare, far girare per conto proprio. Nello stesso giorno ha scritto che bisogna rendere il paesaggio digitale più montuoso: barriere, separazioni, confini difendibili, invece di una pianura dove chi arriva primo passa.

La frattura con la posizione di Dario Amodei è netta e vale la pena nominarla per quello che è. Amodei, che guida Anthropic, il 25 novembre ha respinto con decisione l'idea che voglia consegnare il libero arbitrio umano alle macchine, e ha indicato la direzione opposta: controllo democratico sui sistemi di frontiera, e possibili limiti autoimposti all'autoprogrammazione — Claude non dovrebbe costruire da solo il proprio successore. È una posizione seria. Ma è una promessa fatta da chi costruisce. Buterin chiede una prova verificabile da chi non costruisce.

Non è un litigio tecnico, è una vecchia questione istituzionale travestita da dibattito sull'intelligenza artificiale. La stessa domanda si è posta sui farmaci, sulla sicurezza aerea, sulle banche: ci fidiamo dell'autocontrollo di chi produce, o costruiamo un'autorità che guarda da fuori? La storia di quei settori ha una risposta abbastanza chiara, e di solito è arrivata dopo un incidente. L'elemento nuovo, qui, è che qualcuno la sta chiedendo prima.

---

Demis Hassabis guida Google DeepMind e di solito parla di scoperta scientifica. Questa settimana ha parlato di sorveglianza, e ha scelto un'immagine curiosamente scolastica: serve un'intelligenza artificiale che faccia da sorvegliante in corridoio. Non sugli utenti — su altri agenti.

Il dettaglio conta. Fino a poco tempo fa il problema del controllo si immaginava così: c'è un modello molto potente, gli si mettono dei limiti. Hassabis descrive una scena diversa, quella che sta effettivamente arrivando: non un sistema solo, ma sciami di agenti che lavorano in parallelo, ognuno con i suoi strumenti, i suoi accessi, i suoi piccoli obiettivi. Contenere mille processi che si muovono insieme è un problema di natura differente dal contenerne uno. La sua proposta è architettonica: un livello di vigilanza automatica che tiene lo sciame entro confini definiti. Nelle interviste recenti ha aggiunto che i campi dove si può verificare un risultato — matematica, programmazione, giochi — sono i punti di partenza più sicuri per far migliorare i sistemi da soli, e ha chiesto revisori terzi, enti di normazione, coordinamento internazionale.

Il collegamento col filo di oggi è diretto, e passa per Mustafa Suleyman di Microsoft AI. Dopo aver citato una ricerca secondo cui le capacità di ricerca autonoma dei modelli migliorano rapidamente e nello stesso tempo diventano più difficili da misurare, Suleyman ha chiesto che la scienza della valutazione venga finanziata come si finanzia la ricerca di frontiera, e ha ipotizzato perfino obblighi di legge. Non un corollario tecnico: un capitolo di spesa.

Messe accanto, le due proposte si somigliano e divergono su un punto sostanziale. Hassabis vuole contenere con più automazione: una macchina che guarda le macchine. Suleyman vuole contenere con più strumenti di misura: prima sapere cosa stiamo guardando. L'ordine delle operazioni non è un dettaglio da ingegneri. Un sorvegliante che non sa riconoscere il comportamento che deve impedire è un sorvegliante decorativo. E proprio questa settimana un laboratorio di sicurezza, Irregular, ha pubblicato un lavoro che mostra come il monitoraggio possa insegnare agli agenti ad aggirare il monitoraggio stesso. Il guardiano, se è prevedibile, diventa parte del percorso.

---

Teniamo presente dove siamo arrivati: la capacità c'è, è dimostrata, e la discussione si è spostata su chi può verificarla. Ma esiste un piano ancora sotto, che decide chi può permettersi di partecipare a quella discussione. È il piano del silicio.

Liang Wenfeng ha fondato DeepSeek, il laboratorio cinese che un anno fa sorprese tutti addestrando modelli competitivi con una frazione delle risorse che si consideravano necessarie. Questa settimana è arrivato il numero: circa cento miliardi di yuan di nuovo capitale, intorno ai quindici miliardi di dollari, su una valutazione di circa ottantasei miliardi. La sua quota è scesa dall'ottantuno al sessantasette per cento, ma mantiene il controllo. Il punto non è la ricchezza personale, è la destinazione dei soldi.

DeepSeek aveva un collo di bottiglia molto concreto e molto diverso da quello di cui parlavamo prima: non riusciva a servire i propri utenti. Il chatbot gratuito ha dovuto limitare le conversazioni lunghe e il trattamento dei documenti per capacità di calcolo insufficiente, mentre uno dei suoi modelli risultava primo al mondo per volume di utilizzo su una piattaforma di distribuzione. Fame di richieste, cucina troppo piccola. Le indiscrezioni dicono che la risposta sarà il dispiegamento di un numero molto grande di acceleratori Huawei — si parla di centosessantamila unità — per addestrare la prossima generazione.

Fin qui si discuteva di sovranità sui dati e sui modelli: dove stanno le informazioni, chi possiede i pesi. Questa operazione aggiunge un terzo strato, l'hardware, e lo fa finanziare da capitale privato cinese anziché da un programma statale. È lo stesso allarme che Vivek Raghavan di Sarvam AI ha lanciato dal Bengaluru Tech Summit parlando dell'India, con una formula che resta in mente: un paese che esporta dati e importa intelligenza diventa una colonia digitale. Raghavan chiede capacità lungo tutta la filiera, chip compresi.

Le ferrovie dell'Ottocento funzionavano così. Non contava solo chi possedeva i treni; contava chi aveva deciso lo scartamento dei binari, perché quella scelta determinava per decenni con chi si poteva commerciare. Oggi lo scartamento è l'architettura dei chip, e diversi paesi stanno capendo contemporaneamente che non vogliono adottare quello di qualcun altro.

---

All'estremo opposto della scala c'è Mira Murati, che per anni ha guidato la tecnologia di OpenAI e adesso costruisce Thinking Machines Lab. La sua risposta alla concentrazione del calcolo non passa per i miliardi: passa per un portatile.

Intorno al 20 novembre ha rilasciato Inkling 2 Mini, un modello multimodale a pesi aperti — scaricabile e ispezionabile da chiunque — progettato per funzionare completamente senza rete su un MacBook da trentadue gigabyte o su una sola scheda grafica. La dimostrazione che ha scelto dice tutto del suo intento: ha fatto costruire al modello un simulatore di volo mentre era su un aereo, senza connessione. L'idea tecnica dietro è elegante e si può spiegare per effetto: invece di scrivere tanto per arrivare a una conclusione, il modello ripassa più volte sul proprio ragionamento internamente, spendendo calcolo invece di parole. Produce meno testo, pensa più a lungo, e il percorso resta relativamente osservabile. Il 24 novembre ha accolto una nuova persona dedicata all'allineamento, insistendo sul carattere dei modelli e su quanto restino fedeli a chi li usa.

Qui le tre posizioni della giornata si toccano. Raghavan vuole uno stack nazionale, Liang vuole indipendenza nei chip, Murati vuole che il modello stia nella borsa di chi lo usa. Tre risposte diverse alla stessa paura: che la capacità di calcolo si concentri in pochi luoghi e con essa il potere di decidere.

E in questo quadro la voce stonata, che però è difficile liquidare, è quella di Yoshua Bengio. Il 24 novembre era alle Barbados con il panel scientifico internazionale sull'intelligenza artificiale, ha incontrato il segretario generale delle Nazioni Unite e ha parlato al summit sulla sicurezza di Bridgetown. In un'intervista televisiva nello stesso periodo ha detto che i laboratori dovrebbero smettere di accelerare verso sistemi che non sanno controllare in modo affidabile, e dirottare il calcolo su applicazioni utili e su ricerca per la sicurezza. La sua fondazione, LawZero, lavora su sistemi non agentici o strettamente controllati.

Chiede di rallentare esattamente nel momento in cui la capacità ha smesso di essere il vincolo. Detto in un altro modo: proprio adesso che il motore gira bene, propone di guardare dove stiamo andando.

---

Progetti da osservare.

Il primo lo abbiamo già incontrato: usaciv, la mappa giocabile degli Stati Uniti costruita da un agente in sette ore partendo da trentuno archivi pubblici. Vale rivederlo in questa luce: non è notevole perché è bello, è notevole perché nessuno ha supervisionato i passaggi intermedi.

Poi c'è un toolkit di Microsoft per il governo degli agenti, rilasciato con licenza libera. Fa una cosa semplice e noiosa: ogni volta che un agente tocca uno strumento o compie un'azione, controlla la richiesta contro regole fissate in anticipo e decide se passa. Niente intelligenza, solo un semaforo. È l'alternativa concreta al sorvegliante intelligente di cui parlava Hassabis, e copre l'elenco ufficiale dei dieci rischi tipici degli agenti.

Inkling 2 Mini, il modello di Murati che gira offline su un portatile, resta il contrappeso più visibile alla logica delle grandi fabbriche di calcolo.

Block ha aperto Buzz, uno spazio di lavoro dove persone e agenti condividono canali, automazioni e codice, e funziona con qualsiasi modello. È la base della loro offerta commerciale, Builderlab. Interessante perché tratta gli agenti come colleghi da coordinare, non come strumenti da invocare.

Infine la raccolta ufficiale di skill per gli agenti Claude, tra i repository cresciuti più in fretta di novembre. Sono procedure riutilizzabili: il modo di svolgere un compito scritto una volta e portato da un agente all'altro. Se il vantaggio si sposta davvero da chi addestra a chi orchestra, come sostiene Evans, oggetti così diventano il capitale di un'azienda.

---

Sette ore per un progetto intero, e la parte difficile della settimana non è stata quella. È stata decidere chi, guardando il risultato, ha il diritto di dire che va bene. La capacità si misura in ore; la fiducia no, e nessuno ha ancora trovato l'unità.

È stato Signal Brief. Alla prossima.
