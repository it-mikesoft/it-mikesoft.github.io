# L'agente che compra da solo

> Il discorso si sposta dal modello all'agente che agisce e spende. Dorsey riprogetta l'azienda, Collison costruisce i binari, Srinivas porta il numero.

---

Natale 2026. Mentre quasi tutti gli uffici sono chiusi, il baricentro di questa storia si è spostato di qualche centimetro, e vale la pena accorgersene subito. Ieri su Signal Brief il tema era il limite: chi costruisce i sistemi più potenti che chiede allo Stato di essere frenato. Quella richiesta non è sparita, si è ristretta e ha cambiato fondamento. Ma accanto le è cresciuta una cosa diversa, più concreta e più silenziosa. Non riguarda più cosa sa fare un modello. Riguarda cosa compra.

---

Il 16 dicembre Patrick Collison, in una conversazione con il fratello John, ha spiegato perché Stripe ha messo sul tavolo una cifra enorme, riportata in sette miliardi e mezzo di dollari, per comprare OpenRouter: un servizio che smista le richieste verso decine di modelli diversi. Collison ha osservato che l'utente tipo ormai lavora con una dozzina di modelli insieme, e che il vero affare non sta lì. Sta nel commercio agentico: acquisti decisi da software, per conto di qualcuno, senza che nessuno clicchi niente.

Detta così sembra una questione da addetti ai lavori. Non lo è. Stripe passa la vita a costruire i tubi attraverso cui passano i pagamenti del mondo, e quando un'azienda così compra un casello autostradale sta dicendo che si aspetta traffico nuovo su quella strada. Non traffico di persone. Traffico di programmi che spendono.

Chi ascolta può chiedersi se questa non sia l'ennesima promessa. Qui arriva il numero, e cambia la natura della conversazione. Aravind Srinivas, che guida Perplexity, ha dichiarato che il settantaquattro per cento dei token elaborati dalla sua azienda — cioè del lavoro che i modelli fanno davvero, misurato a pezzetti di testo — non sono più domande di esseri umani. Sono compiti di agenti. Fino a pochi mesi fa lo spostamento era un aneddoto raccontato nei panel. Adesso è una percentuale su una bolletta. È la differenza tra dire che la gente si sta spostando in città e guardare il registro dei residenti.

Il terzo filo arriva da Jack Dorsey, e ha una forma inattesa. Dorsey non sta vendendo intelligenza artificiale a nessuno. Vuole che Block, la sua azienda, funzioni come una mini-AGI: uno strato di intelligenza interno che renda l'azienda interrogabile dall'interno, così che un dipendente o un membro del consiglio possa fare una domanda all'azienda e ricevere una risposta. L'effetto collaterale dichiarato è l'assottigliamento della gerarchia — meno livelli di gente che riassume cose ad altra gente. Non è un prodotto. È una forma organizzativa.

Messi insieme, questi tre gesti raccontano la stessa cosa da tre angoli: l'unità di misura non è più il modello, è l'agente che agisce e che spende.

C'è un precedente che aiuta a collocarlo. Quando l'elettricità entrò nelle fabbriche, per vent'anni le aziende la usarono per sostituire il grande motore a vapore centrale con un grande motore elettrico centrale. Stessa fabbrica, stesso albero di trasmissione, stessa gerarchia di cinghie. I guadagni veri arrivarono quando qualcuno capì che si poteva mettere un piccolo motore su ogni singola macchina e ridisegnare l'intero capannone. Collison sta posando i cavi. Srinivas sta leggendo il contatore. Dorsey sta ridisegnando il capannone. Sono tre fasi dello stesso passaggio, che per una volta stanno accadendo nello stesso mese anziché a vent'anni di distanza.

E poi, puntualmente, arriva la domanda di chi guarda tutto questo e non si fida della velocità.

---

Dario Amodei guida Anthropic, uno dei laboratori che costruisce i modelli più avanzati in circolazione. La sua posizione di questi giorni è doppia, e la doppiezza è il punto.

Il 17 dicembre ha promosso un lavoro di biologia chiamato Claude Conjectures: il modello avrebbe generato decine di migliaia di ipotesi di scoperta, e un gruppo di ricercatori ne ha verificata sperimentalmente una in due settimane — un nuovo enzima capace di tagliare il DNA guidato dall'RNA, battezzato FRIDGE. Anthropic ha messo fino a cento milioni di dollari in finanziamenti per far testare altri risultati. È accelerazione pura, e del tipo più difficile da criticare: non chatbot, laboratori.

Pochi giorni prima, in un'intervista televisiva molto ripresa, lo stesso Amodei ha detto che chi costruisce questi sistemi non sa ancora spiegare cosa accada al loro interno. Ha usato un paragone che vale la pena ripetere perché è suo e perché è buono: addestrare un modello somiglia più a far crescere una pianta che a progettare un ponte. Da lì è arrivata la richiesta: un limite di velocità per la frontiera, un circuit breaker di settore, un interruttore che faccia scattare la corrente quando il carico diventa troppo alto.

Ecco cosa è cambiato rispetto a ieri. La richiesta di un vincolo esterno, che la settimana scorsa era un coro di tre voci che si legittimavano a vicenda, oggi si è ridotta a un duetto — Amodei e Sam Altman — ma ha trovato un fondamento più solido e più scomodo. Non è più "fermateci perché così il freno vale anche per i concorrenti". È diventato "fermateci perché non sappiamo cosa c'è dentro". Altman mantiene la sua proposta di un'agenzia federale dedicata solo ai laboratori più avanzati, e sostiene che OpenAI abbia sostanzialmente rallentato i miglioramenti di capacità per ragioni di sicurezza — un'affermazione sua, non verificata dall'esterno, che arriva nella stessa settimana in cui celebra GPT-6.3 Astra per il lavoro professionale end-to-end.

Amodei ha anche respinto come troppo alta la stima di un ricercatore che assegnava oltre il dieci per cento di probabilità all'estinzione umana, dicendo che le probabilità contano meno dell'avere ogni singolo passo quasi privo di rischio catastrofico. E ha precisato che oggi Anthropic non considera nessun suo modello troppo pericoloso per essere rilasciato. Un circuit breaker chiesto da chi tiene ancora la mano sull'interruttore è una cosa curiosa. Non insincera, necessariamente. Curiosa.

---

Se Amodei chiede un freno, François Chollet osserva il motore e nota che gira in una marcia sbagliata. Chollet è l'autore di ARC, la famiglia di test che misura non quanto un modello sa, ma quanto riesce a capire regole nuove mentre ci gioca.

Il 24 dicembre il New York Times ha dedicato un pezzo ad ARC-AGI-3, la versione interattiva: giochi in cui il sistema deve scoprire le regole provando, non recuperare una risposta già vista da qualche parte. Il dato riportato è notevole e va detto per intero, perché smentisce chi lo ha costruito: i sistemi di frontiera sono passati da circa mezzo punto percentuale al lancio a prestazioni umane o superiori molto più in fretta di quanto Chollet si aspettasse, e in modo più generale.

Ma nel suo intervento diretto Chollet ha indicato dove resta il buco, e non è dove si guarda di solito. Sostiene che gli agenti di oggi sono pessimi nell'inventare, pur essendo capaci di eseguire quasi ogni singolo pezzo del lavoro che l'invenzione richiede. Manca il processo d'insieme: formulare un obiettivo, generare concetti, orchestrare i tentativi. Aggiunge che probabilmente è una cosa addestrabile, il che è insieme rassicurante e meno rassicurante di quanto sembri.

Questa osservazione si incastra esattamente nel filo di oggi. L'agente che compra da solo per conto tuo, quello su cui Stripe sta costruendo i binari, non deve inventare niente: deve eseguire bene un compito definito. È la mansione perfetta per una macchina brava nei sotto-compiti e incapace di visione d'insieme. Il settantaquattro per cento di Srinivas e il "pessimi nell'invenzione" di Chollet non si contraddicono — descrivono lo stesso animale da due lati. Un esecutore straordinario e un inventore mediocre.

Chollet mantiene anche, secondo i resoconti, circa il sessanta per cento di fiducia nella sua tesi che il software come industria stia per prendersi una scossa seria, e la ritiene più forte nel breve periodo e in settori selezionati che non ovunque. È una percentuale, non una profezia, ed è salutare vedere qualcuno che dichiara il proprio margine di dubbio in cifre.

---

Vale la pena fermarsi un attimo e rimettere in fila dove siamo. Il discorso si è spostato dal modello all'agente che agisce e spende: Collison ne costruisce i binari di pagamento, Srinivas ne misura il traffico, Dorsey ne fa una forma d'azienda. Contro questa corsa si alza una richiesta di freno, ridotta a due voci ma fondata sull'ammissione di non capire cosa accada dentro i sistemi. Chollet indica cosa questi agenti ancora non sanno fare. Restano due conti da pagare, e sono entrambi molto materiali.

Il primo lo tiene Vitalik Buterin, il fondatore di Ethereum, che da mesi guarda l'intelligenza artificiale con l'occhio di chi deve difendere un sistema pieno di soldi da chiunque passi. Sul suo profilo ha scritto una frase quasi nostalgica: ricordate il 2013, quando le prove a conoscenza zero — quelle dimostrazioni che permettono di verificare qualcosa senza mostrarlo — ci sembravano matematica lunare? Oggi sono infrastruttura ordinaria.

Il senso di quel ricordo è operativo. Buterin ha ringraziato chi sta accelerando il passaggio di Ethereum a una crittografia resistente sia ai computer quantistici sia all'intelligenza artificiale, e ha spiegato che l'aumento di circa tre volte del limite di gas previsto dal prossimo aggiornamento serve ad assorbire firme più pesanti in attesa di sistemi più leggeri. Sta anche lavorando a lunarproxy, un intermediario locale che permette di usare un modello remoto senza rivelare chi sta facendo la domanda.

La sua posizione sull'intelligenza artificiale è però la cosa più interessante, e corregge un luogo comune. Sostiene che le capacità offensive si possono schierare subito, mentre le difese funzionano solo quando sono adottate da tutti, e quindi arrivano sempre dopo. Da cui la conclusione: accelerare la frontiera non è di per sé una posizione a favore della libertà, come spesso viene presentata. Il rischio non è una questione di capacità, è una questione di tempi. Ha aggiunto che un attacco guidato dall'intelligenza artificiale potrebbe cancellare circa il novanta per cento del suo patrimonio se la sicurezza di Ethereum cedesse, e che continuerebbe comunque a tenerlo.

È un modo di ragionare che ricorda le mura delle città medievali: la polvere da sparo arrivò in pochi anni, i bastioni bassi e spessi capaci di reggerla ci misero un secolo.

---

L'altro conto lo presenta Sasha Luccioni, che studia l'impronta ambientale dei sistemi di intelligenza artificiale e oggi lavora come cofondatrice e responsabile scientifica del Sustainable AI Group.

Il 9 dicembre OpenAI ha pubblicato un rapporto ambientale, e Luccioni lo ha definito la divulgazione più completa vista finora: contiene i valori mediani, medi e del novantesimo percentile per energia, acqua e carbonio. Non è un endorsement. Ha subito aggiunto che mancano le cose che servono per decidere davvero: la suddivisione per famiglia di modelli, per lunghezza della domanda, per tipo di compito. E ha messo in guardia su un punto che parla direttamente al filo di oggi: i carichi di lavoro degli agenti possono avere code molto più pesanti di una domanda normale. Un agente che lavora per venti minuti non consuma come una persona che fa una domanda.

A NeurIPS, la grande conferenza di settore, il suo intervento ha allargato lo sguardo oltre l'efficienza dei modelli: opposizione delle comunità locali ai data center, costo dell'elettricità per tutti, pressione sulle reti, e il rischio di mandare all'indietro i progressi sul clima. È uno spostamento di mestiere, da misurare i modelli a sorvegliare l'intera filiera, chiedendo a laboratori e governi dati verificabili.

Questo è l'elemento nuovo rispetto a ieri, quando il vincolo di cui si discuteva era solo quello normativo. Adesso accanto alla legge c'è il cemento: terreni, cabine elettriche, acqua di raffreddamento. Due limiti di natura diversa. Uno si negozia a Washington, l'altro con il consiglio comunale di una contea che non vuole la sottostazione.

---

Progetti da osservare.

Il primo è goose, nato dentro Block e poi donato alla Agentic AI Foundation della Linux Foundation. È un agente che gira sul computer di chi lo usa, aperto e componibile. È il pezzo operativo della mini-AGI di cui parla Dorsey: l'intelligenza interna che rende l'azienda interrogabile ha bisogno di qualcosa che esegua, e quel qualcosa è questo.

Poi OpenRouter, il gateway che smista le richieste tra modelli diversi e che Stripe ha concordato di acquisire. Chiamarlo centralino è ingeneroso ma rende l'idea: decide a chi passare la chiamata e quanto costa. Collison lo legge come il binario su cui correrà il commercio deciso dal software.

Il terzo è WebsiteBench, un test che chiede a un agente di ricostruire un sito intero avendo solo un browser per esplorarlo. Non misura se sa scrivere codice: misura se sa tenere insieme un obiettivo lungo. È esattamente il divario che Chollet indica tra eseguire pezzi e costruire qualcosa di completo, messo in forma di prova.

Quarto, Agent Vault: una cassaforte per le credenziali degli agenti, che fa da intermediario in modo che le chiavi non finiscano mai nelle mani del modello. Risponde con un gesto pratico all'asimmetria tra attacco e difesa di cui parla Buterin — se un agente deve comprare per conto tuo, qualcuno deve custodire la carta di credito.

Infine, Dedicated Memory Writers, un lavoro di ricerca che propone di affidare a componenti dedicati la decisione su cosa un agente debba ricordare nel lungo periodo. Sembra un dettaglio ingegneristico. È il problema di cosa un esecutore tiene e cosa butta, e quindi di quanto può essere affidabile su compiti che durano.

---

Resta quella frase di Amodei: addestrare un modello somiglia a far crescere una pianta più che a progettare un ponte. Nello stesso mese in cui il settore ammette di non sapere cosa cresca, consegna a quella pianta la carta di credito. Non è contraddizione, è il ritmo ordinario di ogni infrastruttura: prima si posa, poi si capisce. È stato Signal Brief. Alla prossima.
