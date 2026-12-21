# Firmare un lavoro che non hai visto fare

> Un agente consegna quarantacinquemila righe in sette ore, un altro riceve le chiavi del sistema operativo. Il problema non è più la potenza: è chi risponde del risultato.

---

Lunedì 21 dicembre. In questa puntata di Signal Brief la domanda di ieri — chi debba custodire i modelli, se tenerli chiusi o aprirli — si è spostata di un passo, e il passo conta. Non si discute più soltanto di chi li tiene in mano. Si discute di chi firma quello che producono.

È uno slittamento che nasce da un fatto piccolo e molto concreto, accaduto in sette ore dentro il computer di un ricercatore americano. Da lì conviene cominciare.

---

Andrej Karpathy ha lasciato che un agente lavorasse da solo per circa sette ore. Il risultato si chiama usaciv: una mappa interattiva degli Stati Uniti in stile Civilization, costruita raccogliendo trentuno banche dati pubbliche, riversandole su una griglia di esagoni da venticinque chilometri e scrivendo circa quarantacinquemila righe di codice. Karpathy l'ha raccontata come una cosa inaspettatamente divertente, da far crescere magari fino a diventare un gioco vero.

La cifra impressiona, ma non è lì il punto interessante. Quarantacinquemila righe sono un lavoro che un essere umano non ha visto nascere. Non ci sono stati i piccoli errori intermedi, le pause, i vicoli ciechi che di solito dicono a chi scrive software dove guardare quando qualcosa non torna. Il lavoro arriva già finito, e va controllato a posteriori, senza nessuna memoria del processo. Karpathy stesso insiste su questo: capire, verificare, giudicare restano responsabilità umane.

Nello stesso giro di giorni David Heinemeier Hansson — DHH, l'autore di Ruby on Rails — ha portato la stessa logica un piano più in basso. Racconta di aver affidato all'agente Neon la messa a punto delle sue macchine Linux: accesso completo, sudo senza password, sessioni che riprendono da sole. Non istruzioni dettagliate, ma obiettivi larghi: rendila più veloce, guarda i log, sistema il kernel. La delega esce dall'editor di testo dove si scrive il codice e arriva al sistema operativo su cui il codice gira. È la differenza fra lasciare che qualcuno scriva al posto tuo e lasciargli le chiavi di casa.

Questo è il cambiamento rispetto a ieri. Fino a ventiquattro ore fa la frattura era fra apertura e contenimento: Yann LeCun e John Carmack da una parte, chi chiede cautela dall'altra. Oggi il terreno si è spostato su una cosa più ruvida: la verifica. Chi controlla un lavoro che nessuno ha visto fare?

Vale un paragone. Nelle fabbriche dell'Ottocento il capomastro conosceva ogni gesto dei suoi operai perché li aveva fatti tutti. Poi è arrivata la catena di montaggio, e con lei una figura nuova: il collaudatore, che non sa costruire il pezzo ma sa dire se è buono. Fu un mestiere inventato da zero, perché nessuno aveva più il tempo di seguire l'oggetto lungo tutta la linea. Siamo a un passaggio simile, con una differenza scomoda: il collaudatore industriale aveva campioni, tolleranze, misure. Qui gli strumenti di collaudo sono ancora da costruire.

Mentre tutto questo accade, due voci tirano il freno dall'esterno. Benedict Evans, che da anni misura le cose invece di raccontarle, nella sua presentazione di dicembre arriva a una formula asciutta: l'adozione dell'intelligenza artificiale è ampia ma sottile. Fra il cinquanta e il sessanta per cento delle persone dichiara di usarla, ma solo fra il cinque e il quindici per cento la usa ogni giorno. La spesa mediana per dipendente, nei dati che cita, è di quindici dollari al mese; l'uno per cento in cima ne spende diecimila. Non è una rivoluzione già avvenuta: è una curva appena iniziata.

E François Chollet aggiunge il dubbio più radicale: la fame di potenza di calcolo, dice, non nasce dal guadagno che le aziende ricavano oggi, ma dalla convinzione di pochi attori che l'intelligenza generale sia vicina e che chi arriva primo prenda tutto. Un investimento che si regge su una previsione, non su un bilancio.

---

François Chollet è l'uomo che ha scritto Keras, la cassetta degli attrezzi con cui mezzo mondo costruisce reti neurali, ed è anche quello che da anni tiene aperto il premio ARC, una gara di test pensata per misurare se una macchina ragiona davvero o sta solo ripetendo bene.

In queste due settimane il suo lavoro visibile è stato tutto nella direzione opposta alla corsa: Keras ora gira direttamente sull'hardware Apple, e ha aggiunto funzioni per far stare i modelli in pochissimo spazio — numeri compressi a due bit, pesi ridotti all'osso. Lui stesso racconta di addestrare regolarmente piccoli modelli da zero per confrontarli, e di farlo adesso sul proprio portatile invece che sui computer in affitto di Google. Chi scrive Keras potrebbe permettersi qualunque fabbrica di calcolo: sceglie la scrivania.

Da quella scrivania arriva la sua osservazione sulla domanda di calcolo, ed è la ragione per cui vale la pena ascoltarla. Non dice che l'intelligenza generale non arriverà. Dice che i soldi che si stanno muovendo oggi non li muove un ritorno economico dimostrato, ma una scommessa di poche persone convinte che il traguardo sia vicino e che il primo arrivato vinca tutto.

È una tesi che tocca Dario Amodei da un lato inatteso. Amodei chiede un limite di velocità perché la traiettoria è reale e nessuno capisce bene cosa succeda dentro i modelli. Chollet guarda la stessa traiettoria e vede anche una profezia che si finanzia da sola: se abbastanza attori credono che l'AGI sia a tre anni, i miliardi arrivano, i centri di calcolo si costruiscono, e la credenza comincia a somigliare a un fatto. Le due letture non si escludono — ed è questo il punto scomodo. Si può avere una corsa reale e una bolla di convinzione nello stesso identico movimento di capitale. È già successo con la ferrovia britannica degli anni Quaranta dell'Ottocento: molte di quelle linee furono costruite su un entusiasmo che rovinò gli azionisti, e restarono lì per un secolo a trasportare merci.

Nella sua ultima nota Chollet ricorda che il progresso tecnico non ha una direzione obbligata, e che ARC-AGI-4 è previsto per i primi mesi del 2027. Un uomo che costruisce i righelli mentre gli altri corrono: posizione poco glamour, e piuttosto utile.

---

Vitalik Buterin è il fondatore di Ethereum, cioè di una delle poche infrastrutture digitali al mondo che non può permettersi un aggiornamento di sicurezza fatto male. In queste settimane ha spostato quasi tutta la sua attenzione pubblica sulla sicurezza informatica, e il modo in cui lo ha fatto dice più di qualunque allarme.

La sua osservazione centrale è una questione di tempi. Un attacco costruito con l'intelligenza artificiale si può usare il giorno stesso in cui funziona. Una difesa, per contare qualcosa, deve essere adottata da tutti: aggiornata, installata, verificata su migliaia di sistemi. Da qui arriva a una conclusione che suona strana detta da lui, che viene dalla cultura dell'apertura: accelerare la frontiera non è automaticamente una scelta a favore della libertà.

Ieri la minaccia informatica compariva come il timore personale di Geoffrey Hinton, che divide i risparmi fra tre banche canadesi perché teme attacchi capaci di mettere in ginocchio un grande istituto. Oggi quel timore ha smesso di essere una precauzione privata e ha preso un prezzo. Dan Lahav, con la sua Irregular, ha pubblicato la cifra che circola da qualche giorno: il costo per risolvere un compito offensivo difficile è passato da circa duemila dollari a venti in pochi mesi. Non è un rincaro del rischio: è un crollo della barriera d'ingresso, cento volte in una stagione.

Buterin non si limita a descrivere. Ha alzato l'obiettivo di sicurezza di Ethereum a centosessanta bit, sopra lo standard attuale di centoventotto, in particolare per i pezzi che non si possono aggiornare una volta messi in strada. Sta sviluppando un piccolo programma, lunarproxy, che permette di interrogare modelli lontani senza rivelare da dove arriva la domanda — e ha notato un limite che gli fa onore: riscrivere il testo non basta, perché lo stile di scrittura basta da solo a riconoscere una persona. Nel frattempo dichiara che circa il novanta per cento del suo patrimonio resta legato alla sopravvivenza di Ethereum, e che non vende.

C'è una coerenza che colpisce in questo: chi costruisce difese le costruisce dove ha lasciato i propri soldi. È la vecchia regola dell'ingegnere romano che dormiva sotto il ponte appena finito.

---

Torniamo per un momento al punto di oggi, perché i fili sono tre e si intrecciano. Primo: il lavoro arriva finito e va verificato senza averlo visto nascere. Secondo: l'attacco costa ormai venti dollari mentre la difesa costa adozione. Terzo: tutto questo accade mentre l'uso quotidiano reale resta fra il cinque e il quindici per cento. Chi decide si muove in questo spazio.

John Carmack è il programmatore che ha costruito Doom e Quake, cioè una parte considerevole dell'immaginario informatico degli ultimi trent'anni, e oggi fa ricerca a Keen Technologies su un filone diverso da quello dei grandi modelli linguistici: l'apprendimento per rinforzo, le macchine che imparano provando.

Il dieci dicembre ha scritto la cosa che lo ha messo al centro del dibattito. Restringere l'intelligenza artificiale a poche grandi aziende, sostiene, è probabilmente peggio che tollerare danni localizzati — e ha respinto l'idea che i modelli aperti stiano per diventare generatori di catastrofi da cortile. Il giorno prima aveva pubblicato una riflessione più personale e più interessante: ha visto modelli ottimizzare codice meglio di quanto sappia fare lui, e ha riconosciuto che certe abilità un tempo rare stanno diventando merce comune. Aggiunge, con una franchezza che non era obbligato ad avere, che il suo successo lo ha protetto da quella trasformazione.

Qui la tensione del giorno si vede nitida. Lahav, pochi giorni dopo, ha misurato nove modelli a pesi aperti su trentanove prove offensive: inseguono i modelli chiusi a soli tre o quattro mesi di distanza, sanno eseguire attacchi complessi, e girano quasi senza protezioni serie. Carmack e Lahav non si contraddicono sui fatti. Divergono su cosa farne: per Carmack l'accesso diffuso è il correttivo, perché tanti occhi vedono meglio di pochi; per Lahav la frontiera aperta è una porta lasciata socchiusa mentre la casa è ancora in costruzione.

Amodei si colloca su un terzo lato: in una recente intervista ha detto che i ricercatori ancora non capiscono cosa accada dentro i modelli di frontiera, e ha usato un'immagine che vale più di molte relazioni tecniche — somigliano a piante che crescono, non a ponti progettati. Da lì chiede un limite di velocità che tenga lo sviluppo vicino al passo umano. Anthropic, nel frattempo, ha alzato da bassa a incerta la valutazione del rischio di ricerca automatizzata e ha introdotto quattordici giorni di attesa prima che un modello possa aiutare a costruire il suo successore.

Tre uomini che hanno costruito cose vere, tre diagnosi diverse su chi debba tenere il volante. Nessuno dei tre parla di rallentare la ricerca: parlano di chi risponde.

---

Jack Dorsey, che ha fondato Twitter e oggi guida Block, sta lavorando a una scommessa opposta a quella dei grandi centri di calcolo: tutto piccolo, tutto locale, tutto sostituibile.

L'undici dicembre ha scritto che il sistema operativo dell'Apple Watch è quasi perfetto se lo si guarda con l'occhio degli agenti, aggiungendo che la sicurezza non è uno stato ma una rincorsa continua, e rimandando al lavoro di Block sulla crittografia che dovrebbe resistere ai computer quantistici. Qualche giorno prima aveva lasciato una frase che spiega bene la sua direzione: l'impalcatura esiste solo per compensare i limiti attuali dei modelli. Tradotto: tutta l'ingegneria che oggi serve per far funzionare un agente — i controlli, gli strumenti, i passaggi intermedi — è destinata a sparire quando i modelli saranno migliori. È una previsione che somiglia a quella di chi, negli anni Novanta, diceva che i programmi per comprimere le immagini sarebbero diventati inutili quando le connessioni fossero cresciute. Aveva ragione, ma ci sono voluti vent'anni.

Dorsey sta costruendo di conseguenza. Buzz, lo spazio di lavoro open source di Block, funziona con qualunque modello e si può tenere sui propri server. Dessa è un modello vocale piccolo, pensato per girare in locale. Squaremates sono agenti dentro gli strumenti di pagamento. Il filo è sempre lo stesso: niente dipendenza da un singolo fornitore, chiavi in mano a chi le usa.

Un'avvertenza necessaria. Il suo contenuto più recente è un rilancio, non parole sue: ha condiviso un post dell'account moneyball, secondo cui il caso d'uso decisivo di Bitcoin potrebbe diventare pagare per un'intelligenza che le autorità vogliono zittire. È una tesi di qualcun altro, che Dorsey ha scelto di far circolare.

Nel suo caso la verifica di cui si parla oggi prende una forma diversa da quella di Karpathy: non controllare il lavoro dopo, ma tenere ogni pezzo sotto il proprio tetto, con le proprie chiavi e la propria traccia di chi ha fatto cosa. Due risposte allo stesso problema — e non è ancora chiaro quale delle due regga meglio il peso.

---

Progetti da osservare.

usaciv è la mappa di cui si parlava all'inizio: gli Stati Uniti in stile Civilization, trentuno banche dati pubbliche su una griglia di esagoni, costruiti da un agente in sette ore. È il caso dimostrativo di questa settimana, e insieme il caso di studio per chi dovrà inventare il mestiere di verificare.

Decepticon, pubblicato dal gruppo BitterSecurity, è un agente autonomo per attacchi simulati, pensato per chi fa esercitazioni di sicurezza. È arrivato primo nelle tendenze settimanali di GitHub, migliaia di stelle in pochi giorni. Rende tangibile esattamente quello di cui parlano Buterin e Lahav: lo strumento offensivo è un programma che chiunque può scaricare stasera.

Datasette Agent è la risposta opposta, firmata Simon Willison: un assistente che analizza dati dentro Datasette, esegue il codice in una scatola chiusa e funziona anche con modelli piccoli tenuti in casa. La sua virtù è noiosa e preziosa: ogni interrogazione resta visibile, una per una.

DeepSeek V4.1-Flash, uscito il quattordici dicembre, è un modello aperto con licenza permissiva, addestrato sia su chip Nvidia sia su chip Huawei. Miglioramenti moderati ovunque, ma due segnali netti: i pesi aperti restano a pochi mesi dalla frontiera, e la Cina sta smettendo di dipendere da un solo fornitore di silicio.

E poi un paper che se regge sposta il baricentro: la previsione della parola successiva in zero virgola settantasei millisecondi su un singolo core di un processore normale. Non una scheda grafica, non un centro dati. Un core. Sarebbe l'intelligenza artificiale che arriva sul computer che avete già.

---

Alla fine la scena che tiene insieme la giornata è quella di un uomo che apre un file di quarantacinquemila righe scritte mentre lui faceva altro, e di un altro che consegna a un agente la password di amministratore della propria macchina. L'intelligenza è diventata abbondante quasi all'improvviso. La fiducia verificabile no, e non si capisce ancora chi la fabbricherà.

È stato Signal Brief. Alla prossima.
