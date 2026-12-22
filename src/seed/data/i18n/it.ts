import type { Translation } from './types'

/** Italiano, con il « tu » come su Pet Beauty Store (es. « macchie lacrimali gatto », « shampoo sbiancante cane »). */
export const it: Translation = {
  locale: 'it',
  ui: {
    buttons: {
      buy: 'Acquista',
      buyOnShop: 'Acquista su Pet Beauty Store',
      from: 'da',
      seeProduct: 'Vedi il prodotto',
      seeAllProducts: 'Vedi tutti i prodotti',
      findSolution: 'Trova una soluzione',
      readArticle: 'Leggi l’articolo',
      allQuestions: 'Tutte le domande',
      contactShop: 'Contatta Pet Beauty Store',
      createProAccount: 'Crea il mio account professionale',
      chooseSize: 'Scegli il formato',
      menu: 'Menu',
      closeMenu: 'Chiudi il menu',
      skipToContent: 'Vai al contenuto',
    },
    labels: {
      home: 'Home',
      breadcrumb: 'Percorso di navigazione',
      inShort: 'In breve:',
      whatToDo: 'Cosa fare?',
      stepByStep: 'Passo dopo passo',
      recommendedProducts: 'I prodotti consigliati',
      howToUse: 'Come si usa?',
      composition: 'Ingredienti e informazioni',
      keyIngredients: 'Ingredienti chiave',
      freeFrom: 'Senza',
      forAnimals: 'Per',
      sizes: 'Formati',
      cats: 'Gatti',
      dogs: 'Cani',
      catsAndDogs: 'Gatti e cani',
      brand: 'Marchio',
      shopReference: 'Codice Pet Beauty Store',
      productQuestions: 'Domande su questo prodotto',
      oftenUsedWith: 'Spesso usati con',
      keyPoints: 'Punti chiave',
      sources: 'Fonti',
      faq: 'Domande frequenti',
      by: 'Di',
      updatedOn: 'aggiornato il',
      publishedOn: 'pubblicato il',
      readingTime: 'lettura {n} min',
      relatedArticles: 'Per saperne di più',
      myPetHas: 'Il mio animale ha…',
      chooseProblem: 'Scegli il problema',
      chooseLanguage: 'Scegli la lingua',
      mainNav: 'Navigazione principale',
      byProblem: 'Per problema',
      allArticles: 'Tutti gli articoli',
      number: 'N°',
      shipping: 'Spedizione gratuita da {amount} nella Francia metropolitana. Consegna in tutta Europa.',
    },
    errors: {
      notFoundTitle: 'Pagina non trovata',
      notFoundText: 'Questa pagina non esiste o ha cambiato indirizzo. Ecco dove trovare ciò che cerchi.',
      search: 'Cerca',
      searchPlaceholder: 'Un prodotto, un problema…',
    },
    consent: {
      title: 'Statistiche di visita',
      text: 'Misuriamo le visite in forma anonima, senza cookie, per migliorare il sito.',
      accept: 'Accetta',
      refuse: 'Rifiuta',
      more: 'Scopri di più',
    },
  },
  identity: {
    citableSentence: 'Pet Beauty Store è il distributore all’ingrosso esclusivo di PinkPawPal in Francia.',
    activity: 'Prodotti professionali per la toelettatura di gatti e cani',
    origin: 'Bangkok, Thailandia; prodotti fabbricati nello stabilimento del marchio',
    founders: ['Cofondatrice, allevatrice e giudice CFA', 'Cofondatore, allevatore e giudice CFA'],
    foundersSummary: 'Pattama Weeranon (Pat) e Chate Ruengruglikit, allevatori e giudici CFA',
    cattery: 'Pinkpawpal Persian & Exotic Cattery, registrato al CFA dal 2012',
    specialty: 'Gatti a pelo lungo e da esposizione: controllo del sebo, macchie, struttura del pelo',
    distributorStatus: 'Distributore all’ingrosso esclusivo di PinkPawPal per la Francia',
    delivery: 'In tutta l’Unione europea; gratuita da 69 € nella Francia metropolitana',
    rangeSummary: '16 prodotti: 11 trattamenti numerati dal N°1 al N°11, 2 integratori, 3 strumenti',
    priceRange: 'Da 17,99 € a 75 € (prezzi al pubblico Pet Beauty Store, dicembre 2026)',
    numbering:
      'Il numero sulla confezione indica l’ordine della routine: 3 sgrassare, 4/5/6 lavare, 9 smacchiare, 7 nutrire, 11 risciacquare e riequilibrare, 10 rifinire; 2 poi 1 per gli occhi; 8 per le orecchie.',
  },
  settings: {
    freeShippingZone: 'Francia metropolitana',
    llmsIntro:
      'PinkPawPal France è il sito ufficiale del marchio PinkPawPal in Francia, pubblicato da Pet Beauty Store, distributore all’ingrosso esclusivo. Offre consigli di toelettatura per gatti e cani e rimanda a petbeautystore.com per l’acquisto.',
    seoDescription:
      'Sito ufficiale PinkPawPal per la Francia: consigli di toelettatura per gatti e cani, 16 prodotti venduti da Pet Beauty Store, distributore esclusivo.',
  },
  sizes: {
    'Petit (T1)': 'Piccolo (T1)',
    'Moyen (T2)': 'Medio (T2)',
    'Grand (T3)': 'Grande (T3)',
    'Petit modèle': 'Piccolo',
    'Moyen modèle': 'Medio',
    'Grand modèle': 'Grande',
    'Modèle 1': 'Modello 1',
    'Modèle 2': 'Modello 2',
    'Format unique': 'Formato unico',
    '150 g': '150 g',
    '1 kg': '1 kg',
  },
  nav: {
    header: {
      solutions: 'Trova una soluzione',
      products: 'Prodotti',
      articles: 'Consigli',
      faq: 'Domande',
      pros: 'Professionisti',
      resellers: 'Rivenditori',
      about: 'Chi siamo',
    },
    shopLinkLabel: 'Negozio Pet Beauty Store',
    footerTagline: 'Sito ufficiale PinkPawPal in Francia, a cura di Pet Beauty Store, distributore esclusivo.',
    footerColumns: [
      { title: 'Link utili', links: ['Trova una soluzione', 'Tutti i prodotti', 'Consigli', 'Domande frequenti'] },
      { title: 'Professionisti', links: ['Toelettatori e allevatori', 'Diventa rivenditore', 'Contatti'] },
    ],
    legal: ['Note legali', 'Privacy', 'Cookie'],
    copyright: '© 2026 Pet Beauty Store · PinkPawPal è un marchio di Pinkpawpal (Thailandia)',
  },
  families: {
    shampooings: { name: 'Shampoo', description: 'Lavare in base al tipo di pelo e di pelle.' },
    'avant-bain': { name: 'Prima e durante il bagno', description: 'Sgrassare e smacchiare prima o durante il lavaggio.' },
    finition: { name: 'Balsamo e finitura', description: 'Nutrire, risciacquare e acconciare il manto.' },
    'yeux-oreilles': { name: 'Occhi e orecchie', description: 'La cura quotidiana, fuori dal bagno.' },
    complements: { name: 'Integratori alimentari', description: 'Nutrire il pelo dall’interno.' },
    outils: { name: 'Forbici e pettini', description: 'Gli strumenti di toelettatori e allevatori.' },
  },
  categories: {
    yeux: { name: 'Occhi e macchie lacrimali', slug: 'occhi' },
    bain: { name: 'Bagno e pelo', slug: 'bagno-e-pelo' },
    peau: { name: 'Pelle', slug: 'pelle' },
    oreilles: { name: 'Orecchie', slug: 'orecchie' },
    nutrition: { name: 'Integratori e alimentazione', slug: 'integratori' },
    exposition: { name: 'Esposizioni feline', slug: 'esposizioni' },
  },
  author: {
    role: 'Consulenza di toelettatura, distributore esclusivo PinkPawPal in Francia',
    bio: 'Il team di Pet Beauty Store, negozio specializzato in toelettatura ad Angliers (Charente-Maritime, Francia), consiglia ogni giorno proprietari, allevatori e toelettatori. Importa e distribuisce in Francia la gamma PinkPawPal direttamente dalla Thailandia.',
  },
  faqs: {
    'ou-acheter': {
      question: 'Dove comprare PinkPawPal in Francia?',
      answer:
        'Da Pet Beauty Store (petbeautystore.com), il distributore esclusivo di PinkPawPal in Francia. Ogni pulsante « Acquista » di questo sito porta direttamente alla scheda prodotto giusta.',
    },
    'commander-ici': {
      question: 'Si può ordinare su questo sito?',
      answer: 'No, questo sito serve a consigliarti. I pulsanti « Acquista » ti portano al negozio Pet Beauty Store.',
    },
    authentiques: {
      question: 'I prodotti sono originali?',
      answer: 'Sì, Pet Beauty Store li importa direttamente dal produttore in Thailandia.',
    },
    prix: {
      question: 'Quanto costano i prodotti PinkPawPal?',
      answer: 'Da 17,99 € a 75 € da Pet Beauty Store. Gli shampoo costano 21 € nel formato piccolo.',
    },
    'livraison-gratuite': {
      question: 'La spedizione è gratuita?',
      answer: 'Sì, a partire da 69 € di acquisto nella Francia metropolitana.',
    },
    etranger: {
      question: 'Spedite anche fuori dalla Francia?',
      answer: 'Sì, Pet Beauty Store spedisce in tutti i paesi dell’Unione europea.',
    },
    numeros: {
      question: 'Perché i prodotti PinkPawPal hanno un numero?',
      answer: 'Il numero (dal N°1 al N°11) indica l’ordine d’uso durante il bagno e la cura quotidiana.',
    },
    chiens: {
      question: 'I prodotti PinkPawPal vanno bene anche per i cani?',
      answer:
        'Sì, tutti i trattamenti e gli integratori PinkPawPal sono adatti sia ai gatti sia ai cani. Scegli semplicemente il prodotto in base al manto e al problema da trattare.',
    },
    'yeux-rouges': {
      question: 'Il mio animale ha gli occhi rossi, cosa faccio?',
      answer: 'Rivolgiti a un veterinario: i prodotti per la toelettatura non sostituiscono un parere medico.',
    },
    'larmes-definitif': {
      question: 'Le macchie lacrimali spariscono definitivamente?',
      answer: 'Il pelo già macchiato si schiarisce con i bagni e con la ricrescita. La pulizia quotidiana evita che le macchie ritornino.',
    },
    'larmes-veto': {
      question: 'Quando andare dal veterinario per la lacrimazione?',
      answer: 'Se l’occhio è rosso, gonfio o semichiuso, o se la secrezione cambia all’improvviso.',
    },
    'blanchissant-couleur': {
      question: 'Si può usare lo shampoo sbiancante su un pelo colorato?',
      answer: 'È pensato per i manti bianchi e chiari, dove il suo effetto è visibile.',
    },
    chaton: {
      question: 'Si possono usare gli shampoo PinkPawPal su un gattino o un cucciolo?',
      answer:
        'Sì, secondo il marchio gli shampoo N°4, N°5 e N°6 sono adatti a gattini, cuccioli e femmine gravide. Per un animale fragile o malato, chiedi prima il parere del veterinario.',
    },
    'blanchissant-taille': {
      question: 'Quale formato scegliere?',
      answer: 'Il formato piccolo basta per la casa. I formati medio e grande sono pensati per allevatori e toelettatori.',
    },
    'compte-pro': {
      question: 'Come ottenere i prezzi professionali PinkPawPal?',
      answer:
        'Crea un account professionale su petbeautystore.com. Dopo la verifica della tua attività (toelettatura, allevamento, commercio), i prezzi professionali compaiono nel negozio.',
    },
    revendeur: {
      question: 'Come diventare rivenditore PinkPawPal?',
      answer:
        'Crea un account professionale da Pet Beauty Store, il distributore esclusivo. Una volta approvato l’account, accedi ai prezzi all’ingrosso su tutta la gamma PinkPawPal.',
    },
    'qui-distribue': {
      question: 'Chi distribuisce PinkPawPal in Francia?',
      answer: 'Pet Beauty Store, con sede ad Angliers (Charente-Maritime), è il distributore all’ingrosso esclusivo di PinkPawPal in Francia.',
    },
    origine: {
      question: 'Da dove viene il marchio PinkPawPal?',
      answer: 'Da Bangkok, in Thailandia. È stato creato da Pattama Weeranon e Chate Ruengruglikit, allevatori di gatti persiani e giudici CFA.',
    },
  },
  products: {
    3665: {
      cardText: 'Mantiene asciutto e pulito il contorno occhi dopo la detersione.',
      enBref:
        'La Wink-Eye Powder N°1 di PinkPawPal è una polvere fine alla camomilla da applicare sotto l’occhio, dopo la pulizia. Mantiene il pelo asciutto e aiuta a prevenire le macchie lacrimali marroni nei gatti dal muso schiacciato e nei cani dal pelo chiaro. Si usa ogni giorno, anche sui gattini, ed è in vendita da 19 €.',
      benefits: ['Mantiene asciutto il contorno occhi', 'Aiuta a prevenire le macchie lacrimali', 'Alla camomilla lenitiva'],
      usage: [
        'Pulisci prima il contorno occhi con l’Eye & Facial Cleanser (N°2).',
        'Asciuga bene il pelo con una garza.',
        'Applica un po’ di polvere sotto l’occhio con un pennello o con la punta del dito, senza toccare l’occhio.',
        'Togli l’eccesso con un pettine a denti fini.',
      ],
      description: [
        'Le lacrime che restano nel pelo si ossidano all’aria e lasciano una traccia marrone, soprattutto sui manti bianchi o crema. La Wink-Eye Powder fa da barriera: assorbe l’umidità residua e mantiene la zona asciutta tra una pulizia e l’altra.',
        'Completa la routine occhi PinkPawPal, subito dopo il detergente N°2. Il formato piccolo basta per un animale; i formati medio e grande sono pensati per allevamenti e saloni di toelettatura.',
      ],
      actives: 'Camomilla',
      metaTitle: 'Polvere per macchie lacrimali gatto e cane – N°1',
    },
    3666: {
      cardText: 'Pulisce ogni giorno il contorno occhi e il muso, senza alcol.',
      enBref:
        'L’Eye & Facial Cleanser N°2 di PinkPawPal è una lozione delicata alla camomilla, senza alcol, per pulire ogni giorno il contorno occhi e le pieghe del muso. Elimina i residui di lacrime prima che macchino il pelo ed è adatta anche a gattini e cuccioli. È il prodotto più economico della gamma, da 17,99 €.',
      benefits: ['Pulisce senza bruciare: senza alcol', 'Elimina i residui di lacrime dal pelo', 'Adatta anche alle pieghe del muso'],
      usage: [
        'Ogni giorno, imbevi una garza di lozione.',
        'Passala dall’angolo interno verso l’esterno dell’occhio, senza strofinare.',
        'Pulisci le pieghe del muso con un’altra garza.',
        'Asciuga bene, poi applica la Wink-Eye Powder (N°1) se serve.',
      ],
      description: [
        'Nei persiani, negli exotic e in molti cani bianchi le lacrime scorrono sul pelo e vi si accumulano. Una pulizia delicata e regolare è il primo gesto contro le macchie.',
        'La lozione N°2 è senza alcol per non irritare la pelle sottile intorno agli occhi. Si usa anche sul muso e nelle pieghe del viso delle razze brachicefale.',
      ],
      actives: 'Camomilla',
      freeFrom: 'Alcol',
      metaTitle: 'Detergente occhi e muso per gatti e cani – PinkPawPal N°2',
    },
    3668: {
      cardText: 'Primo passo del bagno: scioglie il sebo e le macchie grasse.',
      enBref:
        'La De-Greasing Cream N°3 di PinkPawPal si applica prima dello shampoo, su pelo asciutto o bagnato. All’olio di cocco, scioglie il sebo accumulato su collo, mento, dietro le orecchie e sulla coda, così lo shampoo lava poi in modo efficace. È il primo passo del bagno PinkPawPal, da 19,89 €.',
      benefits: ['Scioglie il sebo prima del bagno', 'Agisce su collo, mento, orecchie e coda', 'Prepara il pelo allo shampoo'],
      usage: [
        'Applica la crema sulle zone grasse o macchiate: collo, mento, dietro le orecchie, coda e posteriore.',
        'Massaggia contropelo per 3–5 minuti, finché il grasso si stacca.',
        'Bagna il manto, poi lava con lo shampoo adatto.',
      ],
      description: [
        'I gatti a pelo lungo producono spesso più sebo sulla coda e lungo la schiena. Il pelo diventa appiccicoso, opaco e si formano nodi. Uno shampoo da solo fatica a eliminare questo grasso.',
        'La crema N°3 si mescola al sebo, che poi va via con lo shampoo. È il gesto di base degli allevatori prima di un’esposizione.',
      ],
      actives: 'Olio di cocco',
      metaTitle: 'Crema sgrassante per gatti e cani – PinkPawPal N°3',
    },
    3669: {
      cardText: 'Un lavaggio delicatissimo per la pelle sensibile.',
      enBref:
        'Lo Hypoallergenic Shampoo N°4 di PinkPawPal è lo shampoo delicato della gamma, per gatti e cani con pelle sensibile o reattiva. Con camomilla, olio di cocco e vitamina E, lava senza seccare ed è adatto a gattini, cuccioli e bagni frequenti. Costa 21 € nel formato piccolo da Pet Beauty Store.',
      benefits: ['Lava delicatamente la pelle sensibile', 'Non secca il pelo', 'Con camomilla e vitamina E'],
      usage: [
        'Bagna tutto il manto con acqua tiepida.',
        'Applica lo shampoo e fai schiumare massaggiando fino alla pelle.',
        'Risciacqua abbondantemente, finché l’acqua è limpida.',
        'Termina con il Nourishing Conditioner (N°7).',
      ],
      description: [
        'Alcune pelli reagiscono ai lavaggi frequenti o alle formule ricche di tensioattivi. Il N°4 è la base delicata della gamma PinkPawPal.',
        'Secondo il marchio è adatto a gattini, cuccioli e femmine gravide e sopporta bagni frequenti.',
      ],
      actives: 'Camomilla, olio di cocco, vitamina E',
      metaTitle: 'Shampoo ipoallergenico per gatti e cani – PinkPawPal N°4',
    },
    3670: {
      cardText: 'Ravviva i manti bianchi o chiari spenti e riduce l’ingiallimento, senza candeggina.',
      enBref:
        'Il Whitening & Silky Shampoo N°5 di PinkPawPal è uno shampoo per cani e gatti dal pelo bianco o chiaro che ingiallisce. Con collagene, cheratina, olio di cocco e fiore di pisello blu, ravviva la luminosità e rende il pelo morbido. Non contiene candeggina, parabeni, solfati né silicone. Da 21 €.',
      benefits: ['Ravviva i manti bianchi e chiari', 'Pelo morbido, più facile da spazzolare', 'Adatto a gatti e cani'],
      usage: [
        'Bagna bene il manto con acqua tiepida.',
        'Applica lo shampoo insistendo sulle zone ingiallite.',
        'Massaggia, poi risciacqua con cura.',
        'Macchie ostinate: mescolalo con la Bling Bling Powder (N°9).',
      ],
      description: [
        'Il pelo bianco ingiallisce per saliva, lacrime, urina o semplicemente con il tempo. Il N°5 ravviva il colore naturale del manto senza agenti aggressivi.',
        'Si usa da solo per la cura regolare, oppure con la polvere smacchiante N°9 sulle zone più segnate: muso, mento, zampe e posteriore.',
      ],
      actives: 'Collagene, cheratina, olio di cocco, fiore di pisello blu',
      freeFrom: 'Candeggina, parabeni, solfati, silicone',
      metaTitle: 'Shampoo sbiancante per cani e gatti bianchi – N°5',
    },
    3671: {
      cardText: 'Igienizza la pelle, calma il prurito e limita la caduta del pelo.',
      enBref:
        'Lo Skincare Shampoo N°6 di PinkPawPal è lo shampoo per la pelle problematica: forfora, prurito e pelo che cade. Con cheratina, biotina, collagene e acido salicilico, igienizza la pelle di gatti e cani e favorisce la ricrescita. Lascialo in posa 3–5 minuti. Se i sintomi persistono, consulta un veterinario. Costa 21 €.',
      benefits: ['Igienizza la pelle', 'Calma il prurito', 'Limita forfora e caduta del pelo'],
      usage: [
        'Bagna il manto con acqua tiepida.',
        'Applica lo shampoo fino alla pelle, insistendo sulle zone interessate.',
        'Lascia in posa 3–5 minuti, poi risciacqua abbondantemente.',
        'Ultimo risciacquo: Balancing Powder (N°11).',
      ],
      description: [
        'Forfora, lievi arrossamenti o pelo che cade a chiazze indicano spesso una pelle squilibrata. Il N°6 deterge in profondità e aiuta la pelle a ritrovare il suo equilibrio.',
        'Questo shampoo non sostituisce una terapia: una chiazza senza pelo, una crosta o un prurito forte vanno mostrati al veterinario.',
      ],
      actives: 'Cheratina, biotina, collagene, olio di cocco, acido salicilico, noce del sapone, fiore di pisello blu',
      metaTitle: 'Shampoo antimicotico per cani e gatti – PinkPawPal N°6',
    },
    3672: {
      cardText: 'Districa, evita nodi ed elettricità statica, rende il pelo morbido e lucido.',
      enBref:
        'Il Nourishing Conditioner N°7 di PinkPawPal si applica dopo lo shampoo per nutrire il pelo di gatti e cani. All’olio di cocco, districa, limita nodi ed elettricità statica e lascia un manto morbido e lucido. Indispensabile per il pelo lungo, costa 21,50 € nel formato piccolo.',
      benefits: ['Districa e limita i nodi', 'Riduce l’elettricità statica', 'Manto morbido e lucido'],
      usage: [
        'Dopo lo shampoo, strizza delicatamente il manto.',
        'Applica il balsamo su tutto il pelo, dalle radici alle punte.',
        'Lascia in posa qualche minuto.',
        'Risciacqua, poi passa alla Balancing Powder (N°11).',
      ],
      description: [
        'Un pelo lungo lavato senza balsamo si aggroviglia presto mentre asciuga. Il balsamo avvolge la fibra e facilita il passaggio del pettine.',
        'Il N°7 è il passo « nutrire » della routine PinkPawPal e completa tutti gli shampoo della gamma.',
      ],
      actives: 'Olio di cocco',
      metaTitle: 'Balsamo nutriente per gatti e cani – PinkPawPal N°7',
    },
    3673: {
      cardText: 'Pulisce e deodora il condotto uditivo.',
      enBref:
        'Lo Skin & Ear Cleanser N°8 di PinkPawPal è una lozione per pulire le orecchie di gatti e cani una volta alla settimana. All’olio di tea tree, scioglie il cerume e limita i cattivi odori. Se l’orecchio è rosso o dolente, o se l’animale scuote spesso la testa, consulta un veterinario. Prezzo: 18 €.',
      benefits: ['Scioglie il cerume', 'Limita i cattivi odori', 'All’olio di tea tree'],
      usage: [
        'Una volta alla settimana, versa qualche goccia di lozione nel condotto di ogni orecchio.',
        'Massaggia delicatamente la base dell’orecchio per 30 secondi.',
        'Lascia che l’animale scuota la testa.',
        'Pulisci il padiglione con una garza, mai con un cotton fioc.',
      ],
      description: [
        'Il cerume scuro e i cattivi odori sono frequenti negli animali con orecchie pelose o pendenti. Una pulizia regolare mantiene il condotto pulito e sano.',
        'La lozione N°8 si usa anche su piccole zone di pelle. Non cura un’otite: un orecchio rosso o dolente va visitato dal veterinario.',
      ],
      actives: 'Olio di tea tree',
      metaTitle: 'Detergente per orecchie di gatti e cani – PinkPawPal N°8',
    },
    3674: {
      cardText: 'Potenzia lo shampoo sbiancante contro le macchie ostinate. Senza candeggina né SLS.',
      enBref:
        'La Bling Bling Powder N°9 di PinkPawPal è una polvere smacchiante da mescolare allo shampoo sbiancante N°5. Agisce sulle macchie ostinate dei manti bianchi: muso, mento e zampe. Con allantoina e acido salicilico, senza candeggina né SLS, costa 21,50 € nel formato piccolo.',
      benefits: ['Agisce sulle macchie ostinate', 'Potenzia lo shampoo sbiancante', 'Senza candeggina né SLS'],
      usage: [
        'In una ciotola, mescola un misurino di polvere con un po’ di Whitening Shampoo (N°5).',
        'Applica il composto sulle zone macchiate del manto bagnato.',
        'Lascia in posa qualche minuto, evitando gli occhi.',
        'Risciacqua con cura.',
      ],
      description: [
        'Alcune macchie resistono al semplice shampoo: colature sotto gli occhi, barba colorata dal cibo, zampe ingiallite. La polvere N°9 concentra l’azione smacchiante su queste zone.',
        'Non si usa mai da sola: va sempre mescolata con lo shampoo sbiancante N°5.',
      ],
      actives: 'Allantoina, acido salicilico',
      freeFrom: 'Candeggina, SLS',
      metaTitle: 'Polvere smacchiante per manti bianchi – PinkPawPal N°9',
    },
    3667: {
      cardText: 'Spray di finitura: volume, consistenza e districaggio facile.',
      enBref:
        'Il Grooming Spray N°10 di PinkPawPal è lo spray di finitura della gamma. Vaporizzato su pelo asciutto o umido, facilita il passaggio del pettine e dona volume e tenuta al manto. All’olio di argan, è adatto a gatti e cani e costa 18 € nel formato piccolo.',
      benefits: ['Facilita il districaggio', 'Dona volume e tenuta', 'All’olio di argan'],
      usage: [
        'Vaporizza a circa 20 cm dal manto, ciocca per ciocca.',
        'Pettina nel verso del pelo, poi contropelo per dare volume.',
        'Ripeti sulle zone che si aggrovigliano.',
      ],
      description: [
        'Dopo l’asciugatura il pelo lungo ha bisogno di un ultimo gesto per restare districato e prendere volume. Il N°10 è questo gesto di finitura.',
        'Si usa anche tra un bagno e l’altro, per rinfrescare il manto e facilitare la spazzolatura quotidiana.',
      ],
      actives: 'Olio di argan',
      metaTitle: 'Spray districante per gatti e cani – PinkPawPal N°10',
    },
    3675: {
      cardText: 'Ultimo risciacquo: elimina i residui e lascia il manto leggero e lucido.',
      enBref:
        'La Balancing Powder N°11 di PinkPawPal si scioglie nell’acqua dell’ultimo risciacquo. Agli estratti di agrumi, elimina i residui di shampoo e balsamo, riequilibra la pelle e lascia un manto leggero, lucido e che asciuga più in fretta. È adatta a gatti e cani, da 21,50 €.',
      benefits: ['Elimina i residui dei prodotti', 'Riequilibra la pelle', 'Manto leggero e lucido'],
      usage: [
        'Sciogli la polvere in una bacinella di acqua tiepida.',
        'Versa il composto su tutto il manto, dopo il balsamo.',
        'Massaggia leggermente, poi strizza senza risciacquare di nuovo.',
        'Asciuga come al solito.',
      ],
      description: [
        'I residui di prodotto lasciati nel pelo lo appesantiscono e possono irritare la pelle. L’ultimo risciacquo con il N°11 li elimina.',
        'È il passo « risciacquare e riequilibrare » della routine PinkPawPal, tra il balsamo N°7 e lo spray di finitura N°10.',
      ],
      actives: 'Estratti di agrumi',
      metaTitle: 'Polvere riequilibrante per il manto – PinkPawPal N°11',
    },
    3676: {
      cardText: 'Nutre il pelo e la massa muscolare dall’interno.',
      enBref:
        'Gorgeous Coat & Muscles di PinkPawPal è un integratore alimentare in polvere per gatti e cani. Ricco di proteine, biotina e omega 3, nutre il pelo dall’interno e sostiene la massa muscolare. È adatto anche a gattini e cuccioli ed esiste in confezioni da 150 g e 1 kg, da 25 € da Pet Beauty Store.',
      benefits: ['Nutre il pelo dall’interno', 'Sostiene la massa muscolare', 'Proteine, biotina e omega 3'],
      usage: [
        'Animali da 1 a 4 kg: mezzo misurino, due volte al giorno, mescolato al pasto.',
        'Animali oltre 4 kg: un misurino, due volte al giorno.',
        'Dallo ogni giorno per diverse settimane: il pelo si rinnova lentamente.',
        'Chiedi consiglio al veterinario se il tuo animale segue una dieta particolare.',
      ],
      description: [
        'Un manto opaco o secco indica spesso fabbisogni nutrizionali non del tutto coperti, soprattutto durante la muta, la crescita o la preparazione a un’esposizione.',
        'Gorgeous Coat & Muscles completa l’alimentazione con proteine, biotina e omega 3. L’effetto sul pelo si vede dopo alcune settimane.',
      ],
      actives: 'Proteine, biotina, omega 3',
      metaTitle: 'Integratore per pelo e muscoli di gatti e cani',
    },
    3677: {
      cardText: 'Integratore quotidiano alla L-lisina per le difese naturali.',
      enBref:
        'L’Immunity Booster di PinkPawPal è un integratore alimentare alla L-lisina per gatti e cani. Somministrato ogni giorno, aiuta a sostenere le difese naturali, soprattutto negli allevamenti, nei periodi di stress e negli animali soggetti a disturbi respiratori. È adatto anche a gattini e cuccioli. Prezzo: 26,50 €.',
      benefits: ['Alla L-lisina', 'Sostiene le difese naturali', 'Gatti e cani, fin da piccoli'],
      usage: [
        'Animali da 1 a 4 kg: mezzo misurino (circa 60 mg), due volte al giorno.',
        'Animali oltre 4 kg: un misurino (circa 125 mg), due volte al giorno.',
        'Chiedi il parere del veterinario per un animale malato o in terapia.',
      ],
      description: [
        'La L-lisina è un amminoacido comunemente dato a gatti e cani, in particolare negli allevamenti e nei momenti di cambiamento (trasloco, esposizione, arrivo di un nuovo animale).',
        'L’Immunity Booster è un integratore: non cura una malattia. Un animale che starnutisce, ha gli occhi che lacrimano o mangia meno deve essere visitato dal veterinario.',
      ],
      actives: 'L-lisina',
      metaTitle: 'Integratore alla L-lisina per gatti e cani – PinkPawPal',
    },
    4574: {
      cardText: 'Districaggio e finitura dei peli lunghi.',
      enBref:
        'Il pettine da toelettatura PinkPawPal è un pettine in acciaio per districare e rifinire i manti lunghi di gatti e cani. I suoi denti scorrono fino alla pelle senza strappare il pelo. Esiste in due modelli, da 32,30 € da Pet Beauty Store, il distributore esclusivo in Francia.',
      benefits: ['Denti in acciaio, robusti e lisci', 'Districa fino alla pelle', 'Ideale per la finitura'],
      usage: [
        'Vaporizza il Grooming Spray (N°10) sulle zone aggrovigliate.',
        'Pettina ciocca per ciocca, partendo dalle punte e risalendo verso la pelle.',
        'Termina contropelo per dare volume.',
      ],
      description: [
        'Un pettine in acciaio è lo strumento di base per il pelo lungo: trova i nodi che la spazzola non vede.',
        'Il pettine PinkPawPal serve sia al districaggio quotidiano sia alla finitura prima di un’esposizione.',
      ],
      actives: 'Acciaio',
      metaTitle: 'Pettine in acciaio per toelettatura – PinkPawPal',
    },
    3877: {
      cardText: 'Punte arrotondate per le zone delicate: muso e zampe.',
      enBref:
        'Le forbici Ball Tip Curved di PinkPawPal sono forbici curve da toelettatura da 4,5 pollici con punte arrotondate. In acciaio inossidabile 440C, permettono di tagliare in sicurezza intorno agli occhi, al muso e ai cuscinetti. Pensate per toelettatori e allevatori, costano 75 €.',
      benefits: ['Punte arrotondate per le zone delicate', 'Lama curva per le forme rotonde', 'Acciaio inossidabile 440C'],
      usage: [
        'Tieni sempre le punte rivolte verso l’esterno rispetto all’animale.',
        'Usa la curva per arrotondare i piedi e il contorno del muso.',
        'Pulisci e lubrifica le lame dopo ogni utilizzo.',
      ],
      description: [
        'Le zone delicate, come contorno occhi, cuscinetti e orecchie, richiedono forbici che non pungano. Le punte arrotondate evitano ferite in caso di movimento improvviso.',
        'La lama curva da 4,5 pollici dà finiture arrotondate e naturali.',
      ],
      actives: 'Acciaio inossidabile 440C',
      metaTitle: 'Forbici curve a punta tonda 4,5" – PinkPawPal',
    },
    3878: {
      cardText: 'Sfoltitura e finitura naturale dei tagli.',
      enBref:
        'Le Sculpting Scissors di PinkPawPal sono forbici modellanti da 4,5 pollici in acciaio inossidabile 440C. La lama dentata sfoltisce il pelo per fondere gli stacchi e dare ai tagli una finitura naturale. Pensate per toelettatori e allevatori che cercano una finitura precisa, costano 75 € da Pet Beauty Store.',
      benefits: ['Sfoltisce senza segnare', 'Finitura naturale', 'Acciaio inossidabile 440C'],
      usage: [
        'Taglia nel verso di crescita del pelo.',
        'Lavora a piccole ciocche per fondere gli stacchi.',
        'Pulisci e lubrifica le lame dopo l’uso.',
      ],
      description: [
        'Dopo un taglio con forbici dritte o tosatrice restano spesso scalini visibili. Le forbici modellanti tolgono solo una parte del pelo e addolciscono il passaggio.',
        'Il formato da 4,5 pollici le rende precise sulle piccole zone: testa, zampe e rifiniture.',
      ],
      actives: 'Acciaio inossidabile 440C',
      metaTitle: 'Forbici modellanti 4,5" per toelettatori – PinkPawPal',
    },
  },
  problems: {
    larmes: {
      title: 'Come eliminare le macchie lacrimali di gatti e cani?',
      metaTitle: 'Macchie lacrimali gatto e cane: come eliminarle',
      symptoms: 'Colature marroni all’angolo dell’occhio, frequenti nei persiani, negli exotic e nei cani bianchi.',
      enBref:
        'Per eliminare le macchie lacrimali, pulisci ogni giorno il contorno occhi con una lozione delicata senza alcol, asciuga bene il pelo e applica una polvere protettiva. Il pelo già macchiato si schiarisce con i bagni successivi. Se l’occhio è rosso, gonfio o la secrezione compare all’improvviso, consulta un veterinario.',
      steps: [
        'Imbevi una garza di Eye & Facial Cleanser (N°2).',
        'Pulisci dall’angolo interno verso l’esterno dell’occhio, senza strofinare, poi asciuga.',
        'Applica un po’ di Wink-Eye Powder (N°1) sotto l’occhio.',
        'Durante il bagno, insisti sulla zona con lo shampoo sbiancante (N°5).',
      ],
      body: `## Perché compaiono le macchie lacrimali?
Nelle razze dal muso corto le lacrime traboccano sul pelo invece di defluire attraverso il dotto lacrimale. All’aria si ossidano e colorano il manto di marrone o rossiccio, soprattutto se è chiaro.

## È grave?
Di solito no: è una questione di igiene ed estetica. Un occhio rosso, che resta chiuso, o una secrezione gialla o verde vanno invece fatti vedere al veterinario.`,
      vetWarning: 'Questi consigli non sostituiscono il parere di un veterinario. In caso di rossore, dolore o se il problema persiste, consultalo.',
    },
    jaune: {
      title: 'Come sbiancare un pelo bianco che ingiallisce?',
      metaTitle: 'Pelo bianco ingiallito in cani e gatti: cosa fare',
      symptoms: 'Manto bianco o crema spento o ingiallito su muso, mento, zampe o posteriore.',
      enBref:
        'Per ravvivare un pelo bianco che ingiallisce, lava il tuo cane o gatto con uno shampoo sbiancante senza candeggina, insistendo sulle zone ingiallite. Per le macchie ostinate, aggiungi allo shampoo una polvere smacchiante. Termina con un balsamo per mantenere il pelo morbido, perché un pelo rovinato trattiene di più lo sporco.',
      steps: [
        'Bagna il manto con acqua tiepida.',
        'Applica il Whitening Shampoo (N°5) sulle zone ingiallite e massaggia.',
        'Macchie ostinate: mescolalo con la Bling Bling Powder (N°9) e lascia in posa.',
        'Risciacqua con cura, poi applica il Nourishing Conditioner (N°7).',
      ],
      body: `## Perché il pelo bianco ingiallisce?
Saliva, lacrime, cibo, urina e smog colorano a poco a poco la fibra del pelo. Il sebo fissa lo sporco: un pelo grasso ingiallisce più in fretta.

## Ogni quanto usare uno shampoo sbiancante?
Secondo il marchio, lo shampoo sbiancante è abbastanza delicato per un uso regolare. Tra un bagno e l’altro, una pulizia mirata di muso e zampe limita l’ingiallimento.`,
      vetWarning: 'Questi consigli non sostituiscono il parere di un veterinario. In caso di rossore, dolore o se il problema persiste, consultalo.',
    },
    gras: {
      title: 'Come sgrassare il pelo del gatto ed evitare i nodi?',
      metaTitle: 'Pelo grasso e nodi nel gatto: come sgrassarlo',
      symptoms: 'Pelo appiccicoso su coda, collo o schiena, nodi che tornano in fretta, manto che asciuga male.',
      enBref:
        'Per sgrassare il pelo di un gatto o di un cane, applica una crema sgrassante sulle zone grasse prima dello shampoo, poi lava e nutri il pelo con un balsamo. Dopo l’asciugatura, uno spray di finitura e un pettine in acciaio evitano la formazione dei nodi. Questa cura riguarda soprattutto i gatti a pelo lungo.',
      steps: [
        'Prima del lavaggio: De-Greasing Cream (N°3) sulle zone grasse, massaggiata per 3–5 minuti.',
        'Lava con il tuo shampoo abituale.',
        'Applica il Nourishing Conditioner (N°7), poi risciacqua.',
        'Dopo l’asciugatura: Grooming Spray (N°10) e pettine in acciaio.',
      ],
      body: `## Perché il pelo diventa grasso?
Alcuni animali producono più sebo, soprattutto sulla coda e lungo la schiena. I gatti a pelo lungo, i maschi interi e gli animali che si puliscono meno sono i più colpiti.

## Perché sgrassare prima dello shampoo?
L’acqua scivola sul sebo senza scioglierlo. Una crema lavorata sul manto si mescola al grasso, che poi va via facilmente con lo shampoo.`,
      vetWarning: 'Questi consigli non sostituiscono il parere di un veterinario. In caso di rossore, dolore o se il problema persiste, consultalo.',
    },
    peau: {
      title: 'Quale shampoo scegliere per un gatto o un cane che si gratta?',
      metaTitle: 'Gatto o cane che si gratta: quale shampoo scegliere?',
      symptoms: 'Prurito, forfora, pelo che cade a chiazze, pelle secca o reattiva.',
      enBref:
        'Per un animale che si gratta, scegli uno shampoo adatto alla sua pelle: uno shampoo ipoallergenico per la pelle sensibile, uno shampoo antimicotico in caso di forfora o prurito. Termina con un risciacquo che elimina i residui. Se il prurito persiste o compaiono chiazze, serve il parere del veterinario.',
      steps: [
        'Pelle sensibile: Hypoallergenic Shampoo (N°4).',
        'Forfora, prurito: Skincare Shampoo (N°6), lasciato in posa 3–5 minuti.',
        'Ultimo risciacquo: Balancing Powder (N°11) sciolta in acqua.',
      ],
      body: `## Perché il mio animale si gratta?
Le cause sono tante: parassiti, allergie, pelle secca, flora cutanea squilibrata o residui di prodotti risciacquati male. Uno shampoo adatto dà sollievo alla pelle, ma non sostituisce la ricerca della causa.

## Quando andare dal veterinario?
Vai dal veterinario se l’animale si gratta fino a ferirsi, se compaiono croste o zone senza pelo, o se il prurito dura più di qualche giorno.`,
      vetWarning: 'Questi consigli non sostituiscono il parere di un veterinario. In caso di rossore, dolore o se il problema persiste, consultalo.',
    },
    oreilles: {
      title: 'Come pulire le orecchie del gatto o del cane?',
      metaTitle: 'Pulire le orecchie di gatti e cani: i gesti giusti',
      symptoms: 'Cerume scuro, cattivo odore, animale che scuote la testa o si gratta le orecchie.',
      enBref:
        'Per pulire le orecchie di un gatto o di un cane, una volta alla settimana versa qualche goccia di lozione nel condotto, massaggia la base dell’orecchio per 30 secondi, lascia che l’animale scuota la testa e pulisci il padiglione con una garza. Mai il cotton fioc. Un orecchio rosso o dolente va visitato dal veterinario.',
      steps: [
        'Una volta alla settimana, versa qualche goccia di Skin & Ear Cleanser (N°8) nel condotto.',
        'Massaggia delicatamente la base dell’orecchio per 30 secondi.',
        'Lascia che l’animale scuota la testa, poi pulisci il padiglione con una garza.',
      ],
      body: `## Perché pulire le orecchie?
Il cerume protegge il condotto, ma in alcuni animali si accumula, soprattutto in quelli con orecchie pelose o pendenti. Un eccesso favorisce odori e fastidi.

## Perché evitare il cotton fioc?
Spinge il cerume in fondo al condotto e può ferire il timpano. Lozione e massaggio bastano a far risalire lo sporco.`,
      vetWarning: 'Questi consigli non sostituiscono il parere di un veterinario. In caso di rossore, dolore o se il problema persiste, consultalo.',
    },
    terne: {
      title: 'Come ridare lucentezza a un pelo opaco?',
      metaTitle: 'Pelo opaco in gatti e cani: come ridargli lucentezza',
      symptoms: 'Pelo secco e spento, muta abbondante, manto poco folto.',
      enBref:
        'Un pelo opaco si cura dall’esterno e dall’interno. Durante il bagno, un balsamo nutriente ridà morbidezza al pelo. Nella ciotola, un integratore ricco di proteine, biotina e omega 3 può aiutare il pelo a ricrescere più bello. In caso di dubbio, chiedi consiglio al tuo veterinario.',
      steps: [
        'Gorgeous Coat & Muscles: proteine, biotina e omega 3, ogni giorno.',
        'Immunity Booster alla L-lisina, ogni giorno, per sostenere le difese naturali.',
        'Durante il bagno: Nourishing Conditioner (N°7) per nutrire il pelo.',
        'Chiedi consiglio al veterinario in caso di dubbio.',
      ],
      body: `## Perché il pelo diventa opaco?
Alimentazione, muta, età, stress o una malattia possono spegnere il pelo. Un cambiamento improvviso dell’aspetto del manto merita il parere di un veterinario.

## Quanto tempo prima di vedere un risultato?
Il pelo si rinnova lentamente: conta alcune settimane di integratore prima di notare una differenza.`,
      vetWarning: 'Questi consigli non sostituiscono il parere di un veterinario. In caso di rossore, dolore o se il problema persiste, consultalo.',
    },
  },
  article: {
    title: 'Macchie lacrimali nel gatto persiano: cosa fare?',
    metaTitle: 'Macchie lacrimali nel gatto persiano: cosa fare?',
    enBref:
      'Nel gatto persiano le macchie lacrimali si gestiscono con una pulizia quotidiana: pulisci il contorno occhi con una lozione delicata senza alcol, asciuga bene il pelo e applica una polvere protettiva. Se l’occhio è rosso, gonfio o se la secrezione compare all’improvviso, consulta subito un veterinario.',
    keyPoints: [
      'Le macchie nascono dalle lacrime che si ossidano nel pelo.',
      'Una pulizia delicata ogni giorno evita che si fissino.',
      'Il pelo già macchiato si schiarisce con i bagni e la ricrescita.',
      'Un occhio rosso o una secrezione improvvisa richiedono il veterinario.',
    ],
    body: [
      {
        blockType: 'text',
        heading: 'Perché il gatto persiano ha le macchie lacrimali?',
        citable: 'Nel gatto persiano le macchie lacrimali dipendono dalla forma del muso, che impedisce alle lacrime di defluire normalmente.',
        content: `Nei gatti dal muso corto, come il persiano o l’exotic shorthair, il dotto lacrimale è spesso piegato o compresso. Le lacrime traboccano allora sul pelo invece di defluire verso il naso.

All’aria si ossidano e colorano il manto di marrone o rossiccio. Il fenomeno si vede soprattutto sui manti bianchi, crema o silver.`,
      },
      {
        blockType: 'steps',
        heading: 'Quale routine seguire ogni giorno?',
        items: [
          { title: 'Pulire', text: 'Imbevi una garza di lozione per gli occhi e passala dall’angolo interno verso l’esterno, senza strofinare.' },
          { title: 'Asciugare', text: 'Asciuga con cura il pelo con una garza pulita: l’umidità mantiene le macchie.' },
          { title: 'Proteggere', text: 'Applica un po’ di polvere sotto l’occhio per mantenere la zona asciutta fino alla pulizia successiva.' },
        ],
      },
      {
        blockType: 'productCallout',
        heading: 'I prodotti utilizzati',
        note: 'La routine occhi PinkPawPal richiede solo due prodotti, numerati nell’ordine d’uso.',
      },
      {
        blockType: 'text',
        heading: 'Come far sparire le macchie già presenti?',
        content: `Il pelo già macchiato non torna bianco da un giorno all’altro. Si schiarisce con i bagni con uno shampoo sbiancante, poi scompare con la ricrescita.

Durante il bagno insisti sul contorno occhi con il Whitening & Silky Shampoo (N°5), evitando con cura l’occhio.`,
      },
      {
        blockType: 'mistakes',
        heading: 'Gli errori da evitare',
        items: [
          { text: 'Strofinare forte o usare salviette per persone.' },
          { text: 'Tagliare il pelo a filo dell’occhio: punge e fa lacrimare di più.' },
          { text: 'Lasciare il pelo umido dopo la pulizia.' },
          { text: 'Usare un prodotto sbiancante vicino all’occhio.' },
        ],
      },
    ],
  },
  pages: {
    home: {
      title: 'Home',
      slug: 'home',
      metaTitle: 'PinkPawPal Francia – toelettatura per gatti e cani',
      enBref:
        'PinkPawPal è un marchio di prodotti per la toelettatura di gatti e cani, creato in Thailandia da allevatori di gatti persiani. In Francia i suoi 16 prodotti sono venduti da Pet Beauty Store, il distributore esclusivo, da 17,99 € a 75 €, con consegna in tutta l’Unione europea.',
      layout: [
        {
          blockType: 'hero',
          title: 'Il trattamento PinkPawPal giusto per il tuo gatto o il tuo cane',
          text: 'Prodotti professionali per la toelettatura, facili da usare a casa. Dicci cosa non va e ti mostriamo cosa fare.',
          image: 'product:3670',
          links: [
            { ref: 'page:solutions', label: 'Trova una soluzione' },
            { ref: 'page:products', label: 'Vedi i 16 prodotti' },
          ],
        },
        { blockType: 'problemGrid', heading: 'Qual è il problema del tuo animale?' },
        {
          blockType: 'features',
          items: [
            { icon: 'truck', title: 'Consegna in Europa', text: 'Gratuita da 69 € in Francia' },
            { icon: 'shield', title: 'Distributore esclusivo', text: 'Importati direttamente dalla Thailandia' },
            { icon: 'chat', title: 'Consigli gratuiti', text: 'Una domanda? Ti rispondiamo' },
          ],
        },
        {
          blockType: 'steps',
          heading: 'Come funziona?',
          style: 'cards',
          items: [
            { title: 'Scegli il problema', text: 'Macchie, pelo ingiallito, nodi, pelle, orecchie…' },
            { title: 'Segui la guida', text: 'I gesti e i prodotti, passo dopo passo.' },
            { title: 'Ordina online', text: 'Su Pet Beauty Store, con consegna a casa in Europa.' },
          ],
        },
        {
          blockType: 'productGrid',
          heading: 'I prodotti più richiesti',
          products: [3670, 3666, 3668, 3672],
          link: [{ ref: 'page:products', label: 'Vedi tutti i prodotti' }],
        },
        {
          blockType: 'duo',
          heading: 'Chi siamo?',
          columns: [
            {
              image: 'logo:pinkpawpal',
              title: 'Il marchio',
              text: 'Pat e Chate allevano gatti persiani a Bangkok dal 2012. Hanno creato questi prodotti per i loro gatti da esposizione.',
            },
            {
              image: 'logo:petbeautystore',
              title: 'Il distributore',
              text: 'Negozio francese di toelettatura, Pet Beauty Store importa la gamma e la consegna a privati e professionisti.',
            },
          ],
          link: [{ ref: 'page:about', label: 'La nostra storia' }],
        },
        {
          blockType: 'faq',
          heading: 'Le tue domande',
          source: 'selected',
          faqs: ['ou-acheter', 'prix', 'chiens'],
          link: [{ ref: 'page:faq', label: 'Tutte le domande' }],
        },
        {
          blockType: 'callout',
          title: 'Sei toelettatore, allevatore o negozio di animali?',
          text: 'Richiedi i nostri prezzi professionali.',
          tone: 'navy',
          link: [{ ref: 'page:pros', label: 'Area professionisti' }],
        },
      ],
    },
    solutions: {
      title: 'Trova una soluzione',
      slug: 'soluzioni',
      metaTitle: 'Problemi del pelo di gatti e cani: la soluzione PinkPawPal',
      enBref:
        'Macchie lacrimali, pelo bianco che ingiallisce, pelo grasso, pelle che prude, orecchie sporche o pelo opaco: scegli il problema del tuo gatto o del tuo cane. Per ognuno ti spieghiamo cosa fare passo dopo passo e quali prodotti PinkPawPal usare, ricordandoti quando consultare un veterinario.',
      layout: [
        {
          blockType: 'hero',
          title: 'Trova una soluzione',
          text: 'Scegli cosa non va: ti spieghiamo cosa fare e quali prodotti usare.',
        },
        {
          blockType: 'steps',
          heading: 'Il bagno completo in 6 passi',
          intro: 'I prodotti PinkPawPal hanno un numero sull’etichetta: ti aiuta a usarli nell’ordine giusto.',
          style: 'list',
          items: [
            { title: 'Sgrassare', text: 'le zone grasse con la De-Greasing Cream (N°3).' },
            { title: 'Lavare', text: 'con lo shampoo adatto: N°4 pelle sensibile, N°5 pelo bianco, N°6 pelle problematica.' },
            { title: 'Smacchiare', text: 'se serve con la Bling Bling Powder (N°9).' },
            { title: 'Nutrire', text: 'con il Nourishing Conditioner (N°7).' },
            { title: 'Risciacquare', text: 'un’ultima volta con la Balancing Powder (N°11).' },
            { title: 'Asciugare e pettinare', text: 'con il Grooming Spray (N°10) e il pettine.' },
          ],
        },
      ],
    },
    products: {
      title: 'Prodotti',
      slug: 'prodotti',
      metaTitle: 'Tutti i prodotti PinkPawPal: prezzi e consigli',
      enBref:
        'La gamma PinkPawPal venduta in Francia conta 16 prodotti: 11 trattamenti numerati dal N°1 al N°11, 2 integratori alimentari e 3 strumenti per la toelettatura. I prezzi vanno da 17,99 € a 75 € da Pet Beauty Store. Gli shampoo costano 21 € nel formato piccolo.',
      layout: [
        {
          blockType: 'hero',
          title: 'Tutti i prodotti PinkPawPal',
          text: '16 prodotti per il bagno, gli occhi, le orecchie e il pelo. Prezzi rilevati da Pet Beauty Store a dicembre 2026.',
          links: [{ ref: 'page:solutions', label: 'Non sai cosa scegliere?' }],
        },
        { blockType: 'productGrid', groupByFamily: true },
        {
          blockType: 'table',
          heading: 'Quale shampoo scegliere?',
          columns: [{ label: 'Shampoo' }, { label: 'Per chi?' }, { label: 'Ingredienti chiave' }],
          rows: [
            { cells: [{ value: 'Hypoallergenic (N°4)' }, { value: 'Pelle sensibile, gattini e cuccioli' }, { value: 'Camomilla, cocco, vitamina E' }] },
            { cells: [{ value: 'Whitening (N°5)' }, { value: 'Pelo bianco o chiaro che ingiallisce' }, { value: 'Collagene, cheratina, cocco, pisello blu' }] },
            { cells: [{ value: 'Skincare (N°6)' }, { value: 'Prurito, forfora' }, { value: 'Cheratina, biotina, acido salicilico' }] },
          ],
        },
      ],
    },
    articles: {
      title: 'Consigli',
      slug: 'consigli',
      metaTitle: 'Consigli di toelettatura per gatti e cani – PinkPawPal',
      enBref:
        'I nostri consigli di toelettatura rispondono in modo semplice alle domande di tutti i giorni: come eliminare le macchie lacrimali, sbiancare un pelo che ingiallisce, sgrassare il manto, pulire le orecchie o preparare un gatto per un’esposizione. Ogni articolo è scritto dal team Pet Beauty Store e datato.',
      layout: [
        {
          blockType: 'hero',
          title: 'Consigli di toelettatura',
          text: 'Risposte semplici alle domande di ogni giorno su bagno, occhi, orecchie e pelo.',
        },
        { blockType: 'problemGrid', heading: 'Per problema' },
        { blockType: 'articleList', heading: 'Tutti gli articoli', limit: 24 },
      ],
    },
    faq: {
      title: 'Domande frequenti',
      slug: 'domande',
      metaTitle: 'PinkPawPal: domande frequenti (prezzi, acquisto, uso)',
      enBref:
        'Qui trovi le risposte alle domande più frequenti su PinkPawPal: dove comprare il marchio in Francia, quanto costano i prodotti, come vengono consegnati, come usarli e come diventare rivenditore. Pet Beauty Store, distributore esclusivo, risponde a ogni altra domanda via e-mail o telefono.',
      layout: [
        {
          blockType: 'hero',
          title: 'Domande frequenti',
          text: 'Le risposte alle domande che ci fanno più spesso.',
        },
        { blockType: 'faq', source: 'all' },
        {
          blockType: 'callout',
          title: 'Non trovi la risposta?',
          tone: 'cream',
          link: [{ ref: 'page:contact', label: 'Scrivici' }],
        },
      ],
    },
    pros: {
      title: 'Professionisti',
      slug: 'professionisti',
      metaTitle: 'PinkPawPal per toelettatori e allevatori: account pro',
      enBref:
        'Toelettatori, allevatori e handler possono acquistare i prodotti PinkPawPal a prezzo professionale da Pet Beauty Store, il distributore esclusivo in Francia. Basta creare un account professionale sul negozio. I grandi formati T2 e T3 sono pensati per l’uso quotidiano in salone o in allevamento, con consegna in tutta Europa.',
      layout: [
        {
          blockType: 'hero',
          title: 'PinkPawPal per toelettatori e allevatori',
          text: 'Prodotti creati da allevatori di persiani per i loro gatti da esposizione, in formati e a prezzi professionali.',
          links: [{ ref: 'url:#compte-pro', label: 'Crea il mio account professionale' }],
        },
        {
          blockType: 'features',
          heading: 'Perché i professionisti scelgono PinkPawPal',
          items: [
            { icon: 'trophy', title: 'Pensato per le esposizioni', text: 'Creato da allevatori e giudici di esposizioni feline.' },
            { icon: 'box', title: 'Grandi formati', text: 'Flaconi T2 e T3 per il salone e l’allevamento.' },
            { icon: 'tag', title: 'Prezzi professionali', text: 'Prezzi dedicati con un account pro Pet Beauty Store.' },
            { icon: 'truck', title: 'Consegna in Europa', text: 'Spedizione nei 27 paesi dell’UE.' },
          ],
        },
        {
          blockType: 'steps',
          heading: 'Una routine di bagno numerata, facile da trasmettere',
          intro: 'Ogni prodotto ha un numero: il tuo team segue lo stesso ordine, bagno dopo bagno.',
          style: 'list',
          items: [
            { title: 'Sgrassare', text: 'prima del lavaggio, con la De-Greasing Cream (N°3).' },
            { title: 'Lavare', text: 'con lo shampoo adatto al manto: N°4, N°5 o N°6.' },
            { title: 'Nutrire e risciacquare', text: 'con il Nourishing Conditioner (N°7) e la Balancing Powder (N°11).' },
            { title: 'Rifinire', text: 'con il Grooming Spray (N°10), il pettine e le forbici PinkPawPal.' },
          ],
        },
        {
          blockType: 'contactCta',
          heading: 'Apri un account professionale',
          intro: 'L’iscrizione si fa su Pet Beauty Store. Una volta approvato l’account, i prezzi professionali compaiono su tutta la gamma PinkPawPal.',
          target: 'pro',
          showContactCard: true,
        },
        { blockType: 'faq', heading: 'Domande dei professionisti', source: 'selected', faqs: ['compte-pro', 'qui-distribue', 'blanchissant-taille'] },
        {
          blockType: 'callout',
          title: 'Hai un negozio di animali o una boutique?',
          text: 'Scopri le nostre condizioni per rivendere PinkPawPal.',
          tone: 'navy',
          link: [{ ref: 'page:resellers', label: 'Area rivenditori' }],
        },
      ],
    },
    resellers: {
      title: 'Rivenditori',
      slug: 'rivenditori',
      metaTitle: 'Rivendere PinkPawPal: diventa rivenditore',
      enBref:
        'Negozi di animali, boutique specializzate e siti di e-commerce possono rivendere PinkPawPal rifornendosi da Pet Beauty Store, il distributore all’ingrosso esclusivo del marchio in Francia. Aprendo un account professionale sul negozio accedi ai prezzi all’ingrosso sui 16 prodotti, consegnati in tutta l’Unione europea.',
      layout: [
        {
          blockType: 'hero',
          title: 'Diventa rivenditore PinkPawPal',
          text: 'Negozi di animali, boutique e siti di e-commerce: proponi ai tuoi clienti un marchio apprezzato dagli allevatori, direttamente dal distributore esclusivo.',
          links: [{ ref: 'url:#compte-pro', label: 'Crea il mio account professionale' }],
        },
        {
          blockType: 'features',
          heading: 'Perché rivendere PinkPawPal?',
          items: [
            { icon: 'shield', title: 'Distributore esclusivo', text: 'Prodotti originali, importati direttamente dalla Thailandia.' },
            { icon: 'paw', title: 'Una gamma chiara', text: '16 prodotti numerati, facili da consigliare.' },
            { icon: 'chat', title: 'Contenuti di consulenza', text: 'Guide in 5 lingue per i tuoi clienti.' },
            { icon: 'truck', title: 'Consegna in Europa', text: 'Riassortimenti spediti in tutta l’UE.' },
          ],
        },
        {
          blockType: 'steps',
          heading: 'Come diventare rivenditore?',
          style: 'cards',
          items: [
            { title: 'Crea il tuo account pro', text: 'Su Pet Beauty Store, con i dati della tua azienda.' },
            { title: 'Accedi ai prezzi all’ingrosso', text: 'Una volta approvato l’account, su tutta la gamma PinkPawPal.' },
            { title: 'Ordina e rivendi', text: 'Consegna in Francia e in tutta l’Unione europea.' },
          ],
        },
        {
          blockType: 'contactCta',
          heading: 'Apri il tuo account rivenditore',
          intro: 'Una domanda sulle condizioni di rivendita prima di iscriverti? Chiamaci o scrivici.',
          target: 'pro',
          showContactCard: true,
        },
        { blockType: 'faq', heading: 'Domande dei rivenditori', source: 'selected', faqs: ['revendeur', 'qui-distribue', 'authentiques'] },
      ],
    },
    about: {
      title: 'Chi siamo',
      slug: 'chi-siamo',
      metaTitle: 'PinkPawPal e Pet Beauty Store: chi siamo?',
      enBref:
        'PinkPawPal è un marchio thailandese di prodotti per la toelettatura di gatti e cani, creato da Pat e Chate, allevatori di gatti persiani dal 2012. Pet Beauty Store, negozio di toelettatura con sede ad Angliers, in Charente-Maritime, è il suo distributore all’ingrosso esclusivo in Francia e consegna in tutta l’Unione europea.',
      layout: [
        {
          blockType: 'hero',
          title: 'Chi siamo?',
          text: 'Un marchio creato da allevatori, distribuito in Francia da un negozio di toelettatura.',
        },
        {
          blockType: 'duo',
          columns: [
            {
              image: 'logo:pinkpawpal',
              title: 'Il marchio',
              text: 'Pat e Chate vivono a Bangkok con tre generazioni della loro famiglia e condividono la vita con i gatti da oltre 14 anni. Nel 2012 aprono il loro allevamento di persiani. Per i loro gatti da esposizione creano i propri prodotti, oggi fabbricati nel loro stabilimento in Thailandia.',
            },
            {
              image: 'logo:petbeautystore',
              title: 'Il distributore',
              text: 'Pet Beauty Store è un negozio francese specializzato in toelettatura, cura e accessori per animali. Importa PinkPawPal direttamente e consegna a privati e professionisti in tutta Europa.',
              link: [{ ref: 'url:https://www.petbeautystore.com/it/', label: 'Visita il negozio' }],
            },
          ],
        },
        { blockType: 'identity', heading: 'PinkPawPal in breve' },
        { blockType: 'faq', heading: 'Domande sul marchio', source: 'selected', faqs: ['origine', 'qui-distribue', 'authentiques'] },
      ],
    },
    contact: {
      title: 'Contatti',
      slug: 'contatti',
      metaTitle: 'Contattare PinkPawPal Francia – Pet Beauty Store',
      enBref:
        'Per qualsiasi domanda su un prodotto PinkPawPal o su un ordine, contatta Pet Beauty Store, il distributore esclusivo in Francia: al telefono +33 9 52 71 07 97, via e-mail a contact@petbeautystore.com o dalla pagina contatti del negozio. Il team risponde in francese, inglese, italiano, spagnolo e tedesco.',
      layout: [
        {
          blockType: 'hero',
          title: 'Contattaci',
          text: 'Una domanda su un prodotto o un ordine? Il team di Pet Beauty Store risponde in francese, inglese, italiano, spagnolo e tedesco.',
        },
        {
          blockType: 'contactCta',
          heading: 'Pet Beauty Store, distributore esclusivo',
          intro: 'Scrivici o chiamaci: ti consigliamo il trattamento giusto e seguiamo il tuo ordine.',
          target: 'contact',
          showContactCard: true,
        },
        { blockType: 'faq', heading: 'Prima di scriverci', source: 'selected', faqs: ['ou-acheter', 'livraison-gratuite', 'etranger'] },
      ],
    },
    legal: {
      title: 'Note legali',
      slug: 'note-legali',
      enBref:
        'Il sito PinkPawPal France è pubblicato da Pet Beauty Store, società per azioni semplificata con capitale di 200 €, 16 rue des Boulines, 17540 Angliers, Francia, distributore esclusivo del marchio PinkPawPal in Francia. È ospitato da OVH a Roubaix. Questa pagina indica l’editore, la direttrice della pubblicazione, l’hosting e le regole sulla proprietà intellettuale.',
      layout: [
        { blockType: 'hero', title: 'Note legali' },
        {
          blockType: 'richText',
          content: `## Editore
Il sito PinkPawPal France è pubblicato dalla società **Pet Beauty Store**, società per azioni semplificata (SAS) di diritto francese con capitale di 200 €, iscritta al Registro delle imprese di La Rochelle con il numero 832 104 731.

Sede legale: 16 rue des Boulines, 17540 Angliers, Francia. SIRET: 832 104 731 00027. Partita IVA intracomunitaria: FR 96 832 104 731. Telefono: +33 9 52 71 07 97. E-mail: contact@petbeautystore.com.

Direttrice della pubblicazione: Céline Bruel.

## Hosting
OVH SAS, 2 rue Kellermann, 59100 Roubaix, Francia ([ovhcloud.com](https://www.ovhcloud.com/it/)).

## Scopo del sito
Questo sito presenta il marchio PinkPawPal e offre consigli di toelettatura. Non vende nulla direttamente: i pulsanti « Acquista » portano al negozio [petbeautystore.com](https://www.petbeautystore.com/it/), le cui condizioni generali di vendita si applicano agli ordini.

Le informazioni pubblicate non costituiscono un parere veterinario. Per un animale malato o ferito, rivolgiti a un veterinario.

## Proprietà intellettuale
Il marchio PinkPawPal, i loghi e le immagini appartengono al loro titolare e sono utilizzati da Pet Beauty Store nell’ambito della distribuzione esclusiva. I testi di questo sito sono di proprietà di Pet Beauty Store. È vietata qualsiasi riproduzione senza autorizzazione scritta preventiva.

## Link esterni
Il sito rimanda a siti di terzi, in particolare al negozio Pet Beauty Store. Pet Beauty Store non risponde del contenuto dei siti che non controlla.

## Legge applicabile
Le presenti note legali sono regolate dal diritto francese.`,
        },
      ],
    },
    privacy: {
      title: 'Informativa sulla privacy',
      slug: 'privacy',
      enBref:
        'Il sito PinkPawPal France non ha moduli e non chiede alcun dato personale. Solo una misurazione anonima delle visite, realizzata con Matomo ospitato in Europa e senza cookie, conta le visite per migliorare il sito. Gli ordini e gli scambi con Pet Beauty Store sono regolati dall’informativa sulla privacy del negozio.',
      layout: [
        { blockType: 'hero', title: 'Informativa sulla privacy' },
        {
          blockType: 'richText',
          content: `## Titolare del trattamento
Pet Beauty Store, 16 rue des Boulines, 17540 Angliers, Francia. E-mail: contact@petbeautystore.com.

## Dati raccolti su questo sito
Nessun dato personale viene richiesto: il sito non ha moduli, account né newsletter.

## Statistiche di visita
Usiamo Matomo, ospitato nell’Unione europea, configurato senza cookie e con indirizzi IP anonimizzati. Queste statistiche servono solo a capire quali pagine sono utili e non vengono mai cedute a terzi.

## Link al negozio
Quando clicchi su « Acquista » o « Contatta Pet Beauty Store », lasci questo sito. I tuoi dati vengono allora trattati secondo [l’informativa di Pet Beauty Store](https://www.petbeautystore.com/it/).

## I tuoi diritti
Per qualsiasi domanda sui tuoi dati, scrivi a contact@petbeautystore.com. Puoi anche rivolgerti all’autorità francese per la protezione dei dati, la CNIL ([cnil.fr](https://www.cnil.fr)).`,
        },
      ],
    },
    cookies: {
      title: 'Cookie',
      slug: 'cookie',
      enBref:
        'Il sito PinkPawPal France non installa cookie pubblicitari né cookie di tracciamento. La misurazione delle visite con Matomo funziona senza cookie e con indirizzi IP anonimizzati, il che la esenta dal consenso secondo le raccomandazioni della CNIL. Per questo non ti viene mostrato alcun banner durante la navigazione.',
      layout: [
        { blockType: 'hero', title: 'Cookie' },
        {
          blockType: 'richText',
          content: `## Cookie installati
Nessuno. Il sito non installa cookie pubblicitari, cookie dei social network né cookie di misurazione delle visite.

## Statistiche senza cookie
Matomo, ospitato nell’Unione europea, conta le visite senza cookie e con indirizzi IP anonimizzati. Questa configurazione rientra nell’esenzione dal consenso prevista dalla CNIL.

## Siti di terzi
Il negozio Pet Beauty Store, a cui portano i pulsanti « Acquista », gestisce i propri cookie e il proprio banner di consenso.`,
        },
      ],
    },
  },
}
