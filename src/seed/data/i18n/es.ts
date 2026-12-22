import type { Translation } from './types'

/** Español (España), tuteo como en Pet Beauty Store (p. ej. « manchas lagrimales gato », « champú blanqueador perro »). */
export const es: Translation = {
  locale: 'es',
  ui: {
    buttons: {
      buy: 'Comprar',
      buyOnShop: 'Comprar en Pet Beauty Store',
      from: 'desde',
      seeProduct: 'Ver el producto',
      seeAllProducts: 'Ver todos los productos',
      findSolution: 'Encontrar una solución',
      readArticle: 'Leer el artículo',
      allQuestions: 'Todas las preguntas',
      contactShop: 'Contactar con Pet Beauty Store',
      createProAccount: 'Crear mi cuenta profesional',
      chooseSize: 'Elige el formato',
      menu: 'Menú',
      closeMenu: 'Cerrar el menú',
      skipToContent: 'Ir al contenido',
    },
    labels: {
      home: 'Inicio',
      breadcrumb: 'Ruta de navegación',
      inShort: 'En resumen:',
      whatToDo: '¿Qué hacer?',
      stepByStep: 'Paso a paso',
      recommendedProducts: 'Los productos recomendados',
      howToUse: '¿Cómo se usa?',
      composition: 'Composición e información',
      keyIngredients: 'Ingredientes clave',
      freeFrom: 'Sin',
      forAnimals: 'Para',
      sizes: 'Formatos',
      cats: 'Gatos',
      dogs: 'Perros',
      catsAndDogs: 'Gatos y perros',
      brand: 'Marca',
      shopReference: 'Referencia Pet Beauty Store',
      productQuestions: 'Preguntas sobre este producto',
      oftenUsedWith: 'Se suele usar con',
      keyPoints: 'Puntos clave',
      sources: 'Fuentes',
      faq: 'Preguntas frecuentes',
      by: 'Por',
      updatedOn: 'actualizado el',
      publishedOn: 'publicado el',
      readingTime: 'lectura de {n} min',
      relatedArticles: 'Para saber más',
      myPetHas: 'Mi mascota tiene…',
      chooseProblem: 'Elige el problema',
      chooseLanguage: 'Elige el idioma',
      mainNav: 'Navegación principal',
      byProblem: 'Por problema',
      allArticles: 'Todos los artículos',
      number: 'N.º',
      shipping: 'Envío gratuito desde {amount} en Francia peninsular. Envíos a toda Europa.',
    },
    errors: {
      notFoundTitle: 'Página no encontrada',
      notFoundText: 'Esta página no existe o ha cambiado de dirección. Aquí tienes dónde encontrar lo que buscas.',
      search: 'Buscar',
      searchPlaceholder: 'Un producto, un problema…',
    },
    consent: {
      title: 'Medición de audiencia',
      text: 'Medimos las visitas de forma anónima, sin cookies, para mejorar el sitio.',
      accept: 'Aceptar',
      refuse: 'Rechazar',
      more: 'Más información',
    },
  },
  identity: {
    citableSentence: 'Pet Beauty Store es el distribuidor mayorista exclusivo de PinkPawPal en Francia.',
    activity: 'Productos profesionales de peluquería para gatos y perros',
    origin: 'Bangkok, Tailandia; productos fabricados en la planta de la marca',
    founders: ['Cofundadora, criadora y jueza CFA', 'Cofundador, criador y juez CFA'],
    foundersSummary: 'Pattama Weeranon (Pat) y Chate Ruengruglikit, criadores y jueces CFA',
    cattery: 'Pinkpawpal Persian & Exotic Cattery, registrado en la CFA desde 2012',
    specialty: 'Gatos de pelo largo y de exposición: control del sebo, manchas, estructura del pelo',
    distributorStatus: 'Distribuidor mayorista exclusivo de PinkPawPal para Francia',
    delivery: 'En toda la Unión Europea; gratis desde 69 € en Francia peninsular',
    rangeSummary: '16 productos: 11 cuidados numerados del N.º 1 al N.º 11, 2 complementos y 3 herramientas',
    priceRange: 'De 17,99 € a 75 € (precios de venta al público de Pet Beauty Store, diciembre de 2026)',
    numbering:
      'El número del envase indica el orden de la rutina: 3 desengrasar, 4/5/6 lavar, 9 quitar manchas, 7 nutrir, 11 aclarar y equilibrar, 10 acabar; 2 y luego 1 para los ojos; 8 para los oídos.',
  },
  settings: {
    freeShippingZone: 'Francia peninsular',
    llmsIntro:
      'PinkPawPal France es el sitio oficial de la marca PinkPawPal en Francia, publicado por Pet Beauty Store, distribuidor mayorista exclusivo. Aconseja a los dueños de gatos y perros sobre su aseo y remite a petbeautystore.com para la compra.',
    seoDescription:
      'Sitio oficial de PinkPawPal en Francia: consejos de aseo para gatos y perros y 16 productos vendidos por Pet Beauty Store, distribuidor exclusivo.',
  },
  sizes: {
    'Petit (T1)': 'Pequeño (T1)',
    'Moyen (T2)': 'Mediano (T2)',
    'Grand (T3)': 'Grande (T3)',
    'Petit modèle': 'Pequeño',
    'Moyen modèle': 'Mediano',
    'Grand modèle': 'Grande',
    'Modèle 1': 'Modelo 1',
    'Modèle 2': 'Modelo 2',
    'Format unique': 'Formato único',
    '150 g': '150 g',
    '1 kg': '1 kg',
  },
  nav: {
    header: {
      solutions: 'Encontrar una solución',
      products: 'Productos',
      articles: 'Consejos',
      faq: 'Preguntas',
      pros: 'Profesionales',
      resellers: 'Revendedores',
      about: 'Quiénes somos',
    },
    shopLinkLabel: 'Tienda Pet Beauty Store',
    footerTagline: 'Sitio oficial de PinkPawPal en Francia, de la mano de Pet Beauty Store, distribuidor exclusivo.',
    footerColumns: [
      { title: 'Enlaces útiles', links: ['Encontrar una solución', 'Todos los productos', 'Consejos', 'Preguntas frecuentes'] },
      { title: 'Profesionales', links: ['Peluqueros y criadores', 'Ser revendedor', 'Contacto'] },
    ],
    legal: ['Aviso legal', 'Privacidad', 'Cookies'],
    copyright: '© 2026 Pet Beauty Store · PinkPawPal es una marca de Pinkpawpal (Tailandia)',
  },
  families: {
    shampooings: { name: 'Champús', description: 'Lavar según el tipo de pelo y de piel.' },
    'avant-bain': { name: 'Antes y durante el baño', description: 'Desengrasar y quitar manchas antes o durante el lavado.' },
    finition: { name: 'Acondicionador y acabado', description: 'Nutrir, aclarar y peinar el pelaje.' },
    'yeux-oreilles': { name: 'Ojos y oídos', description: 'Los cuidados del día a día, fuera del baño.' },
    complements: { name: 'Complementos alimenticios', description: 'Nutrir el pelo desde dentro.' },
    outils: { name: 'Tijeras y peines', description: 'Las herramientas de peluqueros y criadores.' },
  },
  categories: {
    yeux: { name: 'Ojos y manchas lagrimales', slug: 'ojos' },
    bain: { name: 'Baño y pelaje', slug: 'bano-y-pelaje' },
    peau: { name: 'Piel', slug: 'piel' },
    oreilles: { name: 'Oídos', slug: 'oidos' },
    nutrition: { name: 'Complementos y alimentación', slug: 'complementos' },
    exposition: { name: 'Exposiciones felinas', slug: 'exposiciones' },
  },
  author: {
    role: 'Asesoramiento en peluquería, distribuidor exclusivo de PinkPawPal en Francia',
    bio: 'El equipo de Pet Beauty Store, tienda especializada en peluquería en Angliers (Charente-Maritime, Francia), asesora cada día a particulares, criadores y peluqueros. Importa y distribuye en Francia la gama PinkPawPal directamente desde Tailandia.',
  },
  faqs: {
    'ou-acheter': {
      question: '¿Dónde comprar PinkPawPal en Francia?',
      answer:
        'En Pet Beauty Store (petbeautystore.com), el distribuidor exclusivo de PinkPawPal en Francia. Cada botón « Comprar » de este sitio te lleva directamente a la ficha de producto correcta.',
    },
    'commander-ici': {
      question: '¿Se puede pedir en este sitio?',
      answer: 'No, este sitio sirve para aconsejarte. Los botones « Comprar » te llevan a la tienda Pet Beauty Store.',
    },
    authentiques: {
      question: '¿Los productos son auténticos?',
      answer: 'Sí, Pet Beauty Store los importa directamente del fabricante en Tailandia.',
    },
    prix: {
      question: '¿Cuánto cuestan los productos PinkPawPal?',
      answer: 'De 17,99 € a 75 € en Pet Beauty Store. Los champús cuestan 21 € en formato pequeño.',
    },
    'livraison-gratuite': {
      question: '¿El envío es gratuito?',
      answer: 'Sí, a partir de 69 € de compra en Francia peninsular.',
    },
    etranger: {
      question: '¿Enviáis fuera de Francia?',
      answer: 'Sí, Pet Beauty Store envía a todos los países de la Unión Europea.',
    },
    numeros: {
      question: '¿Por qué los productos PinkPawPal llevan un número?',
      answer: 'El número (del N.º 1 al N.º 11) indica el orden de uso durante el baño y los cuidados diarios.',
    },
    chiens: {
      question: '¿Los productos PinkPawPal sirven también para perros?',
      answer:
        'Sí, todos los cuidados y complementos PinkPawPal son aptos tanto para gatos como para perros. Solo tienes que elegir el producto según el pelaje y el problema que quieres tratar.',
    },
    'yeux-rouges': {
      question: 'Mi mascota tiene los ojos rojos, ¿qué hago?',
      answer: 'Acude al veterinario: los productos de peluquería no sustituyen una opinión médica.',
    },
    'larmes-definitif': {
      question: '¿Las manchas lagrimales desaparecen para siempre?',
      answer: 'El pelo ya manchado se aclara con los baños y al crecer de nuevo. La limpieza diaria evita que vuelvan las manchas.',
    },
    'larmes-veto': {
      question: '¿Cuándo ir al veterinario por el lagrimeo?',
      answer: 'Si el ojo está rojo, hinchado o medio cerrado, o si la secreción cambia de repente.',
    },
    'blanchissant-couleur': {
      question: '¿Se puede usar el champú blanqueador en un pelo de color?',
      answer: 'Está pensado para los pelajes blancos y claros, donde su efecto se nota.',
    },
    chaton: {
      question: '¿Se pueden usar los champús PinkPawPal en un gatito o un cachorro?',
      answer:
        'Sí, según la marca los champús N.º 4, N.º 5 y N.º 6 son aptos para gatitos, cachorros y hembras gestantes. Para un animal frágil o enfermo, consulta antes al veterinario.',
    },
    'blanchissant-taille': {
      question: '¿Qué formato elegir?',
      answer: 'El formato pequeño basta para casa. Los formatos mediano y grande están pensados para criadores y peluqueros.',
    },
    'compte-pro': {
      question: '¿Cómo conseguir los precios profesionales de PinkPawPal?',
      answer:
        'Crea una cuenta profesional en petbeautystore.com. Tras validar tu actividad (peluquería, cría o comercio), los precios profesionales aparecen en la tienda.',
    },
    revendeur: {
      question: '¿Cómo ser revendedor de PinkPawPal?',
      answer:
        'Crea una cuenta profesional en Pet Beauty Store, el distribuidor exclusivo. Una vez aprobada la cuenta, accedes a los precios mayoristas de toda la gama PinkPawPal.',
    },
    'qui-distribue': {
      question: '¿Quién distribuye PinkPawPal en Francia?',
      answer: 'Pet Beauty Store, con sede en Angliers (Charente-Maritime), es el distribuidor mayorista exclusivo de PinkPawPal en Francia.',
    },
    origine: {
      question: '¿De dónde viene la marca PinkPawPal?',
      answer: 'De Bangkok, en Tailandia. La crearon Pattama Weeranon y Chate Ruengruglikit, criadores de gatos persas y jueces CFA.',
    },
  },
  products: {
    3665: {
      cardText: 'Mantiene seco y limpio el contorno de los ojos tras la limpieza.',
      enBref:
        'Wink-Eye Powder N.º 1 de PinkPawPal es un polvo fino de manzanilla que se aplica bajo el ojo tras la limpieza. Mantiene el pelo seco y ayuda a prevenir las manchas lagrimales marrones en gatos de cara chata y perros de pelo claro. Se usa a diario, también en gatitos, y cuesta desde 19 €.',
      benefits: ['Mantiene seco el contorno de los ojos', 'Ayuda a prevenir las manchas lagrimales', 'Con manzanilla calmante'],
      usage: [
        'Limpia primero el contorno de los ojos con Eye & Facial Cleanser (N.º 2).',
        'Seca bien el pelo con una gasa.',
        'Aplica un poco de polvo bajo el ojo con una brocha o con la yema del dedo, sin tocar el ojo.',
        'Retira el exceso con un peine fino.',
      ],
      description: [
        'Las lágrimas que se quedan en el pelo se oxidan con el aire y dejan una marca marrón, sobre todo en pelajes blancos o crema. Wink-Eye Powder actúa como barrera: absorbe la humedad restante y mantiene la zona seca entre dos limpiezas.',
        'Completa la rutina de ojos de PinkPawPal, justo después del limpiador N.º 2. El formato pequeño basta para una mascota; los formatos mediano y grande están pensados para criaderos y peluquerías.',
      ],
      actives: 'Manzanilla',
      metaTitle: 'Polvo para manchas lagrimales de gatos y perros – N.º 1',
    },
    3666: {
      cardText: 'Limpia cada día el contorno de los ojos y la cara, sin alcohol.',
      enBref:
        'Eye & Facial Cleanser N.º 2 de PinkPawPal es una loción suave de manzanilla, sin alcohol, para limpiar cada día el contorno de los ojos y los pliegues de la cara. Elimina los restos de lágrimas antes de que manchen el pelo y es apta para gatitos y cachorros. Es el producto más económico de la gama, desde 17,99 €.',
      benefits: ['Limpia sin escocer: sin alcohol', 'Elimina los restos de lágrimas del pelo', 'También para los pliegues de la cara'],
      usage: [
        'Cada día, empapa una gasa con la loción.',
        'Pásala del lagrimal hacia fuera, sin frotar.',
        'Limpia los pliegues de la cara con otra gasa.',
        'Seca bien y aplica Wink-Eye Powder (N.º 1) si hace falta.',
      ],
      description: [
        'En los persas, los exóticos y muchos perros blancos, las lágrimas caen sobre el pelo y se acumulan. Una limpieza suave y regular es el primer paso contra las manchas.',
        'La loción N.º 2 no lleva alcohol para no irritar la piel fina del contorno de los ojos. También se usa en el hocico y en los pliegues de la cara de las razas braquicéfalas.',
      ],
      actives: 'Manzanilla',
      freeFrom: 'Alcohol',
      metaTitle: 'Limpiador de ojos y cara para gatos y perros – N.º 2',
    },
    3668: {
      cardText: 'Primer paso del baño: despega el sebo y las manchas de grasa.',
      enBref:
        'De-Greasing Cream N.º 3 de PinkPawPal se aplica antes del champú, sobre el pelo seco o mojado. Con aceite de coco, despega el sebo acumulado en el cuello, la barbilla, detrás de las orejas y en la cola, para que el champú lave después con eficacia. Es el primer paso del baño PinkPawPal, desde 19,89 €.',
      benefits: ['Despega el sebo antes del baño', 'Actúa en cuello, barbilla, orejas y cola', 'Prepara el pelo para el champú'],
      usage: [
        'Aplica la crema en las zonas grasas o manchadas: cuello, barbilla, detrás de las orejas, cola y cuartos traseros.',
        'Masajea a contrapelo durante 3 a 5 minutos, hasta que la grasa se despegue.',
        'Moja el pelaje y lava con el champú adecuado.',
      ],
      description: [
        'Los gatos de pelo largo suelen producir más sebo en la cola y a lo largo del lomo. El pelo se vuelve pegajoso y apagado, y se forman nudos. Un champú solo apenas elimina esta grasa.',
        'La crema N.º 3 se mezcla con el sebo, que luego se va con el champú. Es el gesto básico de los criadores antes de una exposición.',
      ],
      actives: 'Aceite de coco',
      metaTitle: 'Crema desengrasante para gatos y perros – PinkPawPal N.º 3',
    },
    3669: {
      cardText: 'Un lavado muy suave para pieles sensibles.',
      enBref:
        'Hypoallergenic Shampoo N.º 4 de PinkPawPal es el champú suave de la gama, para gatos y perros con piel sensible o reactiva. Con manzanilla, aceite de coco y vitamina E, lava sin resecar y es apto para gatitos, cachorros y baños frecuentes. Cuesta 21 € en formato pequeño en Pet Beauty Store.',
      benefits: ['Lava con suavidad las pieles sensibles', 'No reseca el pelo', 'Con manzanilla y vitamina E'],
      usage: [
        'Moja todo el pelaje con agua tibia.',
        'Aplica el champú y haz espuma masajeando hasta la piel.',
        'Aclara abundantemente, hasta que el agua salga limpia.',
        'Termina con Nourishing Conditioner (N.º 7).',
      ],
      description: [
        'Algunas pieles reaccionan a los lavados frecuentes o a las fórmulas ricas en tensioactivos. El N.º 4 es la base suave de la gama PinkPawPal.',
        'Según la marca, es apto para gatitos, cachorros y hembras gestantes, y admite baños frecuentes.',
      ],
      actives: 'Manzanilla, aceite de coco, vitamina E',
      metaTitle: 'Champú hipoalergénico para gatos y perros – N.º 4',
    },
    3670: {
      cardText: 'Aviva los pelajes blancos o claros apagados y reduce el amarilleo, sin lejía.',
      enBref:
        'Whitening & Silky Shampoo N.º 5 de PinkPawPal es un champú para perros y gatos de pelo blanco o claro que amarillea. Con colágeno, queratina, aceite de coco y guisante de mariposa, devuelve el brillo y deja el pelo suave. No contiene lejía, parabenos, sulfatos ni silicona. Desde 21 €.',
      benefits: ['Aviva los pelajes blancos y claros', 'Pelo suave, más fácil de cepillar', 'Apto para gatos y perros'],
      usage: [
        'Moja bien el pelaje con agua tibia.',
        'Aplica el champú insistiendo en las zonas amarillentas.',
        'Masajea y aclara a fondo.',
        'Manchas rebeldes: mézclalo con Bling Bling Powder (N.º 9).',
      ],
      description: [
        'El pelo blanco amarillea por la saliva, las lágrimas, la orina o simplemente con el tiempo. El N.º 5 aviva el color natural del pelaje sin agentes agresivos.',
        'Se usa solo para el cuidado habitual, o con el polvo quitamanchas N.º 9 en las zonas más marcadas: hocico, barbilla, patas y cuartos traseros.',
      ],
      actives: 'Colágeno, queratina, aceite de coco, guisante de mariposa',
      freeFrom: 'Lejía, parabenos, sulfatos, silicona',
      metaTitle: 'Champú blanqueador para perros y gatos blancos – N.º 5',
    },
    3671: {
      cardText: 'Sanea la piel, calma el picor y limita la caída del pelo.',
      enBref:
        'Skincare Shampoo N.º 6 de PinkPawPal es el champú para pieles con problemas: caspa, picor y caída del pelo. Con queratina, biotina, colágeno y ácido salicílico, sanea la piel de gatos y perros y favorece que el pelo vuelva a crecer. Déjalo actuar de 3 a 5 minutos. Si los síntomas persisten, consulta al veterinario.',
      benefits: ['Sanea la piel', 'Calma el picor', 'Limita la caspa y la caída del pelo'],
      usage: [
        'Moja el pelaje con agua tibia.',
        'Aplica el champú hasta la piel, insistiendo en las zonas afectadas.',
        'Deja actuar de 3 a 5 minutos y aclara abundantemente.',
        'Último aclarado: Balancing Powder (N.º 11).',
      ],
      description: [
        'La caspa, las rojeces leves o el pelo que cae a calvas suelen indicar una piel desequilibrada. El N.º 6 limpia en profundidad y ayuda a la piel a recuperar su equilibrio.',
        'Este champú no sustituye un tratamiento: una calva, una costra o un picor fuerte deben verlo el veterinario.',
      ],
      actives: 'Queratina, biotina, colágeno, aceite de coco, ácido salicílico, nuez de lavado, guisante de mariposa',
      metaTitle: 'Champú antifúngico para perros y gatos – N.º 6',
    },
    3672: {
      cardText: 'Desenreda, evita nudos y electricidad estática, deja el pelo flexible y brillante.',
      enBref:
        'Nourishing Conditioner N.º 7 de PinkPawPal se aplica después del champú para nutrir el pelo de gatos y perros. Con aceite de coco, desenreda, limita los nudos y la electricidad estática y deja un pelaje flexible y brillante. Imprescindible para el pelo largo, cuesta 21,50 € en formato pequeño.',
      benefits: ['Desenreda y limita los nudos', 'Reduce la electricidad estática', 'Pelaje flexible y brillante'],
      usage: [
        'Después del champú, escurre suavemente el pelaje.',
        'Aplica el acondicionador en todo el pelo, de la raíz a las puntas.',
        'Deja actuar unos minutos.',
        'Aclara y pasa a Balancing Powder (N.º 11).',
      ],
      description: [
        'Un pelo largo lavado sin acondicionador se enreda enseguida al secarse. El acondicionador envuelve la fibra y facilita el peinado.',
        'El N.º 7 es el paso « nutrir » de la rutina PinkPawPal y completa todos los champús de la gama.',
      ],
      actives: 'Aceite de coco',
      metaTitle: 'Acondicionador nutritivo para gatos y perros – N.º 7',
    },
    3673: {
      cardText: 'Limpia y desodoriza el conducto auditivo.',
      enBref:
        'Skin & Ear Cleanser N.º 8 de PinkPawPal es una loción para limpiar los oídos de gatos y perros una vez por semana. Con aceite de árbol del té, disuelve el cerumen y limita los malos olores. Si la oreja está roja o duele, o si tu mascota sacude a menudo la cabeza, consulta al veterinario. Precio: 18 €.',
      benefits: ['Disuelve el cerumen', 'Limita los malos olores', 'Con aceite de árbol del té'],
      usage: [
        'Una vez por semana, echa unas gotas de loción en el conducto de cada oído.',
        'Masajea suavemente la base de la oreja durante 30 segundos.',
        'Deja que tu mascota sacuda la cabeza.',
        'Limpia el pabellón con una gasa, nunca con un bastoncillo.',
      ],
      description: [
        'El cerumen oscuro y los olores son frecuentes en los animales con orejas peludas o caídas. Una limpieza regular mantiene el conducto limpio y sano.',
        'La loción N.º 8 también sirve para pequeñas zonas de piel. No trata una otitis: una oreja roja o dolorida debe verla el veterinario.',
      ],
      actives: 'Aceite de árbol del té',
      metaTitle: 'Limpiador de oídos para gatos y perros – PinkPawPal N.º 8',
    },
    3674: {
      cardText: 'Potencia el champú blanqueador contra las manchas rebeldes. Sin lejía ni SLS.',
      enBref:
        'Bling Bling Powder N.º 9 de PinkPawPal es un polvo quitamanchas que se mezcla con el champú blanqueador N.º 5. Actúa sobre las manchas rebeldes de los pelajes blancos: hocico, barbilla y patas. Con alantoína y ácido salicílico, sin lejía ni SLS, cuesta 21,50 € en formato pequeño.',
      benefits: ['Actúa sobre las manchas rebeldes', 'Potencia el champú blanqueador', 'Sin lejía ni SLS'],
      usage: [
        'En un bol, mezcla una medida de polvo con un poco de Whitening Shampoo (N.º 5).',
        'Aplica la mezcla en las zonas manchadas del pelaje mojado.',
        'Deja actuar unos minutos, evitando los ojos.',
        'Aclara a fondo.',
      ],
      description: [
        'Algunas manchas resisten al champú normal: regueros bajo los ojos, barba teñida por la comida, patas amarillentas. El polvo N.º 9 concentra la acción quitamanchas en esas zonas.',
        'Nunca se usa solo: se mezcla siempre con el champú blanqueador N.º 5.',
      ],
      actives: 'Alantoína, ácido salicílico',
      freeFrom: 'Lejía, SLS',
      metaTitle: 'Polvo quitamanchas para pelajes blancos – N.º 9',
    },
    3667: {
      cardText: 'Spray de acabado: volumen, textura y desenredado fácil.',
      enBref:
        'Grooming Spray N.º 10 de PinkPawPal es el spray de acabado de la gama. Pulverizado sobre el pelo seco o húmedo, facilita el paso del peine y aporta volumen y cuerpo al pelaje. Con aceite de argán, es apto para gatos y perros y cuesta 18 € en formato pequeño.',
      benefits: ['Facilita el desenredado', 'Aporta volumen y cuerpo', 'Con aceite de argán'],
      usage: [
        'Pulveriza a unos 20 cm del pelaje, mechón a mechón.',
        'Peina en el sentido del pelo y luego a contrapelo para dar volumen.',
        'Repite en las zonas que se enredan.',
      ],
      description: [
        'Después del secado, el pelo largo necesita un último gesto para seguir desenredado y ganar volumen. El N.º 10 es ese gesto de acabado.',
        'También se usa entre baños, para refrescar el pelaje y facilitar el cepillado diario.',
      ],
      actives: 'Aceite de argán',
      metaTitle: 'Spray desenredante para gatos y perros – N.º 10',
    },
    3675: {
      cardText: 'Último aclarado: elimina los restos y deja un pelaje ligero y brillante.',
      enBref:
        'Balancing Powder N.º 11 de PinkPawPal se disuelve en el agua del último aclarado. Con extractos de cítricos, elimina los restos de champú y acondicionador, equilibra la piel y deja un pelaje ligero y brillante que se seca antes. Es apto para gatos y perros, desde 21,50 €.',
      benefits: ['Elimina los restos de producto', 'Equilibra la piel', 'Pelaje ligero y brillante'],
      usage: [
        'Disuelve el polvo en un barreño de agua tibia.',
        'Vierte la mezcla sobre todo el pelaje, después del acondicionador.',
        'Masajea ligeramente y escurre sin volver a aclarar.',
        'Seca como de costumbre.',
      ],
      description: [
        'Los restos de producto en el pelo lo apelmazan y pueden irritar la piel. El último aclarado con el N.º 11 los elimina.',
        'Es el paso « aclarar y equilibrar » de la rutina PinkPawPal, entre el acondicionador N.º 7 y el spray de acabado N.º 10.',
      ],
      actives: 'Extractos de cítricos',
      metaTitle: 'Polvo equilibrante para el pelaje – PinkPawPal N.º 11',
    },
    3676: {
      cardText: 'Nutre el pelo y la masa muscular desde dentro.',
      enBref:
        'Gorgeous Coat & Muscles de PinkPawPal es un complemento alimenticio en polvo para gatos y perros. Rico en proteínas, biotina y omega 3, nutre el pelo desde dentro y mantiene la masa muscular. Es apto también para gatitos y cachorros y se vende en botes de 150 g y 1 kg, desde 25 € en Pet Beauty Store.',
      benefits: ['Nutre el pelo desde dentro', 'Mantiene la masa muscular', 'Proteínas, biotina y omega 3'],
      usage: [
        'Animales de 1 a 4 kg: media cuchara dosificadora, dos veces al día, mezclada con la comida.',
        'Animales de más de 4 kg: una cuchara dosificadora, dos veces al día.',
        'Dáselo cada día durante varias semanas: el pelo se renueva despacio.',
        'Consulta a tu veterinario si tu mascota sigue una dieta especial.',
      ],
      description: [
        'Un pelaje apagado o seco suele indicar necesidades nutricionales no cubiertas del todo, sobre todo durante la muda, el crecimiento o la preparación de una exposición.',
        'Gorgeous Coat & Muscles completa la alimentación con proteínas, biotina y omega 3. El efecto en el pelo se nota al cabo de varias semanas.',
      ],
      actives: 'Proteínas, biotina, omega 3',
      metaTitle: 'Complemento para pelaje y músculos de gatos y perros',
    },
    3677: {
      cardText: 'Complemento diario con L-lisina para las defensas naturales.',
      enBref:
        'Immunity Booster de PinkPawPal es un complemento alimenticio con L-lisina para gatos y perros. Tomado cada día, ayuda a mantener las defensas naturales, sobre todo en criaderos, en épocas de estrés y en animales propensos a problemas respiratorios. También es apto para gatitos y cachorros. Precio: 26,50 €.',
      benefits: ['Con L-lisina', 'Ayuda a las defensas naturales', 'Gatos y perros, desde pequeños'],
      usage: [
        'Animales de 1 a 4 kg: media cuchara dosificadora (unos 60 mg), dos veces al día.',
        'Animales de más de 4 kg: una cuchara dosificadora (unos 125 mg), dos veces al día.',
        'Consulta al veterinario si tu mascota está enferma o en tratamiento.',
      ],
      description: [
        'La L-lisina es un aminoácido que se da a menudo a gatos y perros, sobre todo en criaderos y en momentos de cambio (mudanza, exposición, llegada de otro animal).',
        'Immunity Booster es un complemento: no cura ninguna enfermedad. Un animal que estornuda, tiene los ojos llorosos o come menos debe verlo el veterinario.',
      ],
      actives: 'L-lisina',
      metaTitle: 'Complemento de L-lisina para gatos y perros – PinkPawPal',
    },
    4574: {
      cardText: 'Desenredado y acabado del pelo largo.',
      enBref:
        'El peine de peluquería PinkPawPal es un peine de acero para desenredar y dar el acabado a los pelajes largos de gatos y perros. Sus púas llegan hasta la piel sin arrancar el pelo. Existe en dos modelos, desde 32,30 € en Pet Beauty Store, el distribuidor exclusivo en Francia.',
      benefits: ['Púas de acero, resistentes y lisas', 'Desenreda hasta la piel', 'Ideal para el acabado'],
      usage: [
        'Pulveriza Grooming Spray (N.º 10) en las zonas enredadas.',
        'Peina mechón a mechón, empezando por las puntas y subiendo hacia la piel.',
        'Termina a contrapelo para dar volumen.',
      ],
      description: [
        'Un peine de acero es la herramienta básica para el pelo largo: encuentra los nudos que el cepillo no ve.',
        'El peine PinkPawPal sirve tanto para el desenredado diario como para el acabado antes de una exposición.',
      ],
      actives: 'Acero',
      metaTitle: 'Peine de acero para peluquería canina y felina',
    },
    3877: {
      cardText: 'Puntas redondeadas para zonas delicadas: cara y patas.',
      enBref:
        'Las tijeras Ball Tip Curved de PinkPawPal son tijeras curvas de peluquería de 4,5 pulgadas con puntas redondeadas. De acero inoxidable 440C, permiten cortar con seguridad alrededor de los ojos, de la cara y de las almohadillas. Pensadas para peluqueros y criadores, cuestan 75 €.',
      benefits: ['Puntas redondeadas para zonas delicadas', 'Hoja curva para formas redondeadas', 'Acero inoxidable 440C'],
      usage: [
        'Mantén siempre las puntas hacia fuera respecto al animal.',
        'Usa la curva para redondear los pies y el contorno de la cara.',
        'Limpia y engrasa las hojas después de cada uso.',
      ],
      description: [
        'Las zonas delicadas, como el contorno de los ojos, las almohadillas y las orejas, piden tijeras que no pinchen. Las puntas de bola evitan heridas si el animal se mueve de golpe.',
        'La hoja curva de 4,5 pulgadas da acabados redondeados y naturales.',
      ],
      actives: 'Acero inoxidable 440C',
      metaTitle: 'Tijeras curvas punta redonda 4,5" – PinkPawPal',
    },
    3878: {
      cardText: 'Entresacado y acabado natural de los cortes.',
      enBref:
        'Las Sculpting Scissors de PinkPawPal son tijeras de esculpir de 4,5 pulgadas en acero inoxidable 440C. Su hoja dentada entresaca el pelo para difuminar los escalones y dar a los cortes un acabado natural. Pensadas para peluqueros y criadores que buscan un acabado preciso, cuestan 75 € en Pet Beauty Store.',
      benefits: ['Entresaca sin marcar', 'Acabado natural', 'Acero inoxidable 440C'],
      usage: [
        'Corta en el sentido de crecimiento del pelo.',
        'Trabaja por pequeños mechones para difuminar los escalones.',
        'Limpia y engrasa las hojas después de usarlas.',
      ],
      description: [
        'Después de un corte con tijeras rectas o con máquina suelen quedar escalones visibles. Las tijeras de esculpir quitan solo parte del pelo y suavizan la transición.',
        'Su formato de 4,5 pulgadas las hace precisas en zonas pequeñas: cabeza, patas y acabados.',
      ],
      actives: 'Acero inoxidable 440C',
      metaTitle: 'Tijeras de esculpir 4,5" para peluqueros – PinkPawPal',
    },
  },
  problems: {
    larmes: {
      title: '¿Cómo quitar las manchas lagrimales en gatos y perros?',
      metaTitle: 'Manchas lagrimales en gatos y perros: cómo quitarlas',
      symptoms: 'Regueros marrones en el lagrimal, frecuentes en persas, exóticos y perros blancos.',
      enBref:
        'Para quitar las manchas lagrimales, limpia cada día el contorno de los ojos con una loción suave sin alcohol, seca bien el pelo y aplica un polvo protector. El pelo ya manchado se aclara con los baños sucesivos. Si el ojo está rojo o hinchado, o si la secreción aparece de repente, acude al veterinario.',
      steps: [
        'Empapa una gasa con Eye & Facial Cleanser (N.º 2).',
        'Limpia del lagrimal hacia fuera, sin frotar, y seca.',
        'Aplica un poco de Wink-Eye Powder (N.º 1) bajo el ojo.',
        'En el baño, insiste en la zona con el champú blanqueador (N.º 5).',
      ],
      body: `## ¿Por qué aparecen las manchas lagrimales?
En las razas de hocico corto, las lágrimas se desbordan sobre el pelo en lugar de evacuarse por el conducto lagrimal. Con el aire se oxidan y tiñen el pelaje de marrón o rojizo, sobre todo si es claro.

## ¿Es grave?
Normalmente no: es una cuestión de higiene y de estética. En cambio, un ojo rojo, que se queda cerrado, o una secreción amarilla o verde deben verlos el veterinario.`,
      vetWarning: 'Estos consejos no sustituyen la opinión de un veterinario. Si hay rojez o dolor, o si el problema persiste, consúltalo.',
    },
    jaune: {
      title: '¿Cómo blanquear un pelo blanco que amarillea?',
      metaTitle: 'Pelo blanco amarillento en perros y gatos: qué hacer',
      symptoms: 'Pelaje blanco o crema apagado o amarillento en el hocico, la barbilla, las patas o los cuartos traseros.',
      enBref:
        'Para avivar un pelo blanco que amarillea, lava a tu perro o gato con un champú blanqueador sin lejía, insistiendo en las zonas amarillentas. Para las manchas rebeldes, añade al champú un polvo quitamanchas. Termina con un acondicionador para mantener el pelo suave, porque un pelo dañado retiene más la suciedad.',
      steps: [
        'Moja el pelaje con agua tibia.',
        'Aplica Whitening Shampoo (N.º 5) en las zonas amarillentas y masajea.',
        'Manchas rebeldes: mézclalo con Bling Bling Powder (N.º 9) y deja actuar.',
        'Aclara a fondo y aplica Nourishing Conditioner (N.º 7).',
      ],
      body: `## ¿Por qué amarillea el pelo blanco?
La saliva, las lágrimas, la comida, la orina y la contaminación tiñen poco a poco la fibra del pelo. El sebo fija esa suciedad: un pelo graso amarillea antes.

## ¿Cada cuánto usar un champú blanqueador?
Según la marca, el champú blanqueador es lo bastante suave para un uso regular. Entre baños, una limpieza localizada del hocico y de las patas limita el amarilleo.`,
      vetWarning: 'Estos consejos no sustituyen la opinión de un veterinario. Si hay rojez o dolor, o si el problema persiste, consúltalo.',
    },
    gras: {
      title: '¿Cómo desengrasar el pelo de un gato y evitar los nudos?',
      metaTitle: 'Pelo graso y nudos en el gato: cómo desengrasarlo',
      symptoms: 'Pelo pegajoso en la cola, el cuello o el lomo, nudos que vuelven enseguida, pelaje que seca mal.',
      enBref:
        'Para desengrasar el pelo de un gato o un perro, aplica una crema desengrasante en las zonas grasas antes del champú, y luego lava y nutre el pelo con un acondicionador. Tras el secado, un spray de acabado y un peine de acero evitan que se formen nudos. Este cuidado afecta sobre todo a los gatos de pelo largo.',
      steps: [
        'Antes del lavado: De-Greasing Cream (N.º 3) en las zonas grasas, con un masaje de 3 a 5 minutos.',
        'Lava con tu champú habitual.',
        'Aplica Nourishing Conditioner (N.º 7) y aclara.',
        'Tras el secado: Grooming Spray (N.º 10) y peine de acero.',
      ],
      body: `## ¿Por qué el pelo se vuelve graso?
Algunos animales producen más sebo, sobre todo en la cola y a lo largo del lomo. Los gatos de pelo largo, los machos enteros y los animales que se asean menos son los más afectados.

## ¿Por qué desengrasar antes del champú?
El agua resbala sobre el sebo sin disolverlo. Una crema trabajada en el pelaje se mezcla con la grasa, que después se va fácilmente con el champú.`,
      vetWarning: 'Estos consejos no sustituyen la opinión de un veterinario. Si hay rojez o dolor, o si el problema persiste, consúltalo.',
    },
    peau: {
      title: '¿Qué champú elegir para un gato o un perro que se rasca?',
      metaTitle: 'Gato o perro que se rasca: ¿qué champú elegir?',
      symptoms: 'Picor, caspa, pelo que cae a calvas, piel seca o reactiva.',
      enBref:
        'Para un animal que se rasca, elige un champú adaptado a su piel: un champú hipoalergénico para la piel sensible, un champú antifúngico si hay caspa o picor. Termina con un aclarado que elimine los restos. Si el picor persiste o aparecen calvas, hace falta la opinión del veterinario.',
      steps: [
        'Piel sensible: Hypoallergenic Shampoo (N.º 4).',
        'Caspa, picor: Skincare Shampoo (N.º 6), con 3 a 5 minutos de exposición.',
        'Último aclarado: Balancing Powder (N.º 11) diluido en agua.',
      ],
      body: `## ¿Por qué se rasca mi mascota?
Las causas son muchas: parásitos, alergias, piel seca, flora cutánea desequilibrada o restos de producto mal aclarados. Un champú adecuado alivia la piel, pero no sustituye la búsqueda de la causa.

## ¿Cuándo ir al veterinario?
Acude al veterinario si tu mascota se rasca hasta hacerse daño, si aparecen costras o calvas, o si el picor dura más de unos días.`,
      vetWarning: 'Estos consejos no sustituyen la opinión de un veterinario. Si hay rojez o dolor, o si el problema persiste, consúltalo.',
    },
    oreilles: {
      title: '¿Cómo limpiar los oídos de tu gato o de tu perro?',
      metaTitle: 'Limpiar los oídos de gatos y perros: los pasos',
      symptoms: 'Cerumen oscuro, mal olor, animal que sacude la cabeza o se rasca las orejas.',
      enBref:
        'Para limpiar los oídos de un gato o un perro, una vez por semana echa unas gotas de loción en el conducto, masajea la base de la oreja durante 30 segundos, deja que sacuda la cabeza y limpia el pabellón con una gasa. Nunca uses bastoncillos. Una oreja roja o dolorida debe verla el veterinario.',
      steps: [
        'Una vez por semana, echa unas gotas de Skin & Ear Cleanser (N.º 8) en el conducto.',
        'Masajea suavemente la base de la oreja durante 30 segundos.',
        'Deja que tu mascota sacuda la cabeza y limpia el pabellón con una gasa.',
      ],
      body: `## ¿Por qué limpiar los oídos?
El cerumen protege el conducto, pero se acumula en algunos animales, sobre todo en los de orejas peludas o caídas. El exceso favorece los olores y las molestias.

## ¿Por qué evitar los bastoncillos?
Empujan el cerumen al fondo del conducto y pueden dañar el tímpano. La loción y el masaje bastan para que la suciedad salga.`,
      vetWarning: 'Estos consejos no sustituyen la opinión de un veterinario. Si hay rojez o dolor, o si el problema persiste, consúltalo.',
    },
    terne: {
      title: '¿Cómo devolver el brillo a un pelaje apagado?',
      metaTitle: 'Pelaje apagado en gatos y perros: cómo darle brillo',
      symptoms: 'Pelo seco y sin brillo, muda abundante, pelaje poco denso.',
      enBref:
        'Un pelaje apagado se cuida por fuera y por dentro. En el baño, un acondicionador nutritivo devuelve la flexibilidad al pelo. En el comedero, un complemento rico en proteínas, biotina y omega 3 puede ayudar a que el pelo crezca más bonito. Si tienes dudas, consulta a tu veterinario.',
      steps: [
        'Gorgeous Coat & Muscles: proteínas, biotina y omega 3, cada día.',
        'Immunity Booster con L-lisina, cada día, para mantener las defensas naturales.',
        'En el baño: Nourishing Conditioner (N.º 7) para nutrir el pelo.',
        'Consulta a tu veterinario si tienes dudas.',
      ],
      body: `## ¿Por qué se apaga el pelaje?
La alimentación, la muda, la edad, el estrés o una enfermedad pueden apagar el pelo. Un cambio brusco en el aspecto del pelaje merece la opinión de un veterinario.

## ¿Cuánto tiempo hasta ver resultados?
El pelo se renueva despacio: cuenta varias semanas de complemento antes de notar una diferencia.`,
      vetWarning: 'Estos consejos no sustituyen la opinión de un veterinario. Si hay rojez o dolor, o si el problema persiste, consúltalo.',
    },
  },
  article: {
    title: 'Manchas lagrimales en el gato persa: ¿qué hacer?',
    metaTitle: 'Manchas lagrimales en el gato persa: ¿qué hacer?',
    enBref:
      'En el gato persa, las manchas lagrimales se tratan con una limpieza diaria: limpia el contorno de los ojos con una loción suave sin alcohol, seca bien el pelo y aplica un polvo protector. Si el ojo está rojo o hinchado, o si la secreción aparece de repente, acude al veterinario sin esperar.',
    keyPoints: [
      'Las manchas vienen de las lágrimas que se oxidan en el pelo.',
      'Una limpieza suave cada día evita que se instalen.',
      'El pelo ya manchado se aclara con los baños y al crecer de nuevo.',
      'Un ojo rojo o una secreción repentina justifican ir al veterinario.',
    ],
    body: [
      {
        blockType: 'text',
        heading: '¿Por qué el gato persa tiene manchas lagrimales?',
        citable: 'En el gato persa, las manchas lagrimales se deben a la forma de la cara, que impide que las lágrimas se evacuen con normalidad.',
        content: `En los gatos de hocico corto, como el persa o el exótico de pelo corto, el conducto lagrimal suele estar doblado o comprimido. Las lágrimas se desbordan entonces sobre el pelo en lugar de evacuarse hacia la nariz.

Con el aire se oxidan y tiñen el pelaje de marrón o rojizo. Se nota sobre todo en los pelajes blancos, crema o plateados.`,
      },
      {
        blockType: 'steps',
        heading: '¿Qué rutina seguir cada día?',
        items: [
          { title: 'Limpiar', text: 'Empapa una gasa con loción para ojos y pásala del lagrimal hacia fuera, sin frotar.' },
          { title: 'Secar', text: 'Seca con cuidado el pelo con una gasa limpia: la humedad mantiene las manchas.' },
          { title: 'Proteger', text: 'Aplica un poco de polvo bajo el ojo para mantener la zona seca hasta la siguiente limpieza.' },
        ],
      },
      {
        blockType: 'productCallout',
        heading: 'Los productos utilizados',
        note: 'La rutina de ojos de PinkPawPal se hace con dos productos, numerados en el orden de uso.',
      },
      {
        blockType: 'text',
        heading: '¿Cómo hacer desaparecer las manchas que ya existen?',
        content: `El pelo ya manchado no vuelve a ser blanco de un día para otro. Se aclara con los baños con un champú blanqueador y desaparece al crecer de nuevo.

En el baño, insiste en el contorno de los ojos con Whitening & Silky Shampoo (N.º 5), evitando con cuidado el ojo.`,
      },
      {
        blockType: 'mistakes',
        heading: 'Los errores que hay que evitar',
        items: [
          { text: 'Frotar fuerte o usar toallitas para personas.' },
          { text: 'Cortar el pelo a ras del ojo: pincha y hace llorar más.' },
          { text: 'Dejar el pelo húmedo después de limpiar.' },
          { text: 'Usar un producto blanqueador cerca del ojo.' },
        ],
      },
    ],
  },
  pages: {
    home: {
      title: 'Inicio',
      slug: 'inicio',
      metaTitle: 'PinkPawPal Francia – cuidados de aseo para gatos y perros',
      enBref:
        'PinkPawPal es una marca de cuidados de peluquería para gatos y perros, creada en Tailandia por criadores de gatos persas. En Francia, sus 16 productos los vende Pet Beauty Store, su distribuidor exclusivo, de 17,99 € a 75 €, con envío a toda la Unión Europea.',
      layout: [
        {
          blockType: 'hero',
          title: 'El cuidado PinkPawPal adecuado para tu gato o tu perro',
          text: 'Productos de peluquería profesionales, fáciles de usar en casa. Cuéntanos qué le pasa y te enseñamos qué hacer.',
          image: 'product:3670',
          links: [
            { ref: 'page:solutions', label: 'Encontrar una solución' },
            { ref: 'page:products', label: 'Ver los 16 productos' },
          ],
        },
        { blockType: 'problemGrid', heading: '¿Qué problema tiene tu mascota?' },
        {
          blockType: 'features',
          items: [
            { icon: 'truck', title: 'Envíos a Europa', text: 'Gratis desde 69 € en Francia' },
            { icon: 'shield', title: 'Distribuidor exclusivo', text: 'Importados directamente de Tailandia' },
            { icon: 'chat', title: 'Asesoramiento gratuito', text: '¿Una duda? Te respondemos' },
          ],
        },
        {
          blockType: 'steps',
          heading: '¿Cómo funciona?',
          style: 'cards',
          items: [
            { title: 'Elige el problema', text: 'Manchas, pelo amarillento, nudos, piel, oídos…' },
            { title: 'Sigue la guía', text: 'Los gestos y los productos, paso a paso.' },
            { title: 'Pide en línea', text: 'En Pet Beauty Store, con entrega a domicilio en Europa.' },
          ],
        },
        {
          blockType: 'productGrid',
          heading: 'Los productos más pedidos',
          products: [3670, 3666, 3668, 3672],
          link: [{ ref: 'page:products', label: 'Ver todos los productos' }],
        },
        {
          blockType: 'duo',
          heading: '¿Quiénes somos?',
          columns: [
            {
              image: 'logo:pinkpawpal',
              title: 'La marca',
              text: 'Pat y Chate crían gatos persas en Bangkok desde 2012. Crearon estos cuidados para sus propios gatos de exposición.',
            },
            {
              image: 'logo:petbeautystore',
              title: 'El distribuidor',
              text: 'Tienda francesa de peluquería, Pet Beauty Store importa la gama y la envía a particulares y profesionales.',
            },
          ],
          link: [{ ref: 'page:about', label: 'Nuestra historia' }],
        },
        {
          blockType: 'faq',
          heading: 'Tus preguntas',
          source: 'selected',
          faqs: ['ou-acheter', 'prix', 'chiens'],
          link: [{ ref: 'page:faq', label: 'Todas las preguntas' }],
        },
        {
          blockType: 'callout',
          title: '¿Eres peluquero, criador o tienda de animales?',
          text: 'Pide nuestros precios profesionales.',
          tone: 'navy',
          link: [{ ref: 'page:pros', label: 'Espacio profesional' }],
        },
      ],
    },
    solutions: {
      title: 'Encontrar una solución',
      slug: 'soluciones',
      metaTitle: 'Problemas de pelaje en gatos y perros: solución PinkPawPal',
      enBref:
        'Manchas lagrimales, pelo blanco que amarillea, pelo graso, piel que pica, oídos sucios o pelaje apagado: elige el problema de tu gato o de tu perro. Para cada uno te explicamos qué hacer paso a paso y qué productos PinkPawPal usar, recordándote cuándo acudir al veterinario.',
      layout: [
        {
          blockType: 'hero',
          title: 'Encontrar una solución',
          text: 'Elige qué le pasa: te explicamos qué hacer y qué productos usar.',
        },
        {
          blockType: 'steps',
          heading: 'El baño completo en 6 pasos',
          intro: 'Los productos PinkPawPal llevan un número en la etiqueta: te ayuda a usarlos en el orden correcto.',
          style: 'list',
          items: [
            { title: 'Desengrasar', text: 'las zonas grasas con De-Greasing Cream (N.º 3).' },
            { title: 'Lavar', text: 'con el champú adecuado: N.º 4 piel sensible, N.º 5 pelo blanco, N.º 6 piel con problemas.' },
            { title: 'Quitar manchas', text: 'si hace falta con Bling Bling Powder (N.º 9).' },
            { title: 'Nutrir', text: 'con Nourishing Conditioner (N.º 7).' },
            { title: 'Aclarar', text: 'una última vez con Balancing Powder (N.º 11).' },
            { title: 'Secar y peinar', text: 'con Grooming Spray (N.º 10) y el peine.' },
          ],
        },
      ],
    },
    products: {
      title: 'Productos',
      slug: 'productos',
      metaTitle: 'Todos los productos PinkPawPal: precios y consejos',
      enBref:
        'La gama PinkPawPal vendida en Francia tiene 16 productos: 11 cuidados numerados del N.º 1 al N.º 11, 2 complementos alimenticios y 3 herramientas de peluquería. Los precios van de 17,99 € a 75 € en Pet Beauty Store. Los champús cuestan 21 € en formato pequeño.',
      layout: [
        {
          blockType: 'hero',
          title: 'Todos los productos PinkPawPal',
          text: '16 productos para el baño, los ojos, los oídos y el pelaje. Precios comprobados en Pet Beauty Store en diciembre de 2026.',
          links: [{ ref: 'page:solutions', label: '¿No sabes qué elegir?' }],
        },
        { blockType: 'productGrid', groupByFamily: true },
        {
          blockType: 'table',
          heading: '¿Qué champú elegir?',
          columns: [{ label: 'Champú' }, { label: '¿Para quién?' }, { label: 'Ingredientes clave' }],
          rows: [
            { cells: [{ value: 'Hypoallergenic (N.º 4)' }, { value: 'Piel sensible, gatitos y cachorros' }, { value: 'Manzanilla, coco, vitamina E' }] },
            { cells: [{ value: 'Whitening (N.º 5)' }, { value: 'Pelo blanco o claro que amarillea' }, { value: 'Colágeno, queratina, coco, guisante de mariposa' }] },
            { cells: [{ value: 'Skincare (N.º 6)' }, { value: 'Picor, caspa' }, { value: 'Queratina, biotina, ácido salicílico' }] },
          ],
        },
      ],
    },
    articles: {
      title: 'Consejos',
      slug: 'consejos',
      metaTitle: 'Consejos de peluquería para gatos y perros – PinkPawPal',
      enBref:
        'Nuestros consejos de peluquería responden de forma sencilla a las preguntas del día a día: cómo quitar las manchas lagrimales, blanquear un pelo que amarillea, desengrasar el pelaje, limpiar los oídos o preparar un gato para una exposición. Cada artículo lo escribe y lo fecha el equipo de Pet Beauty Store.',
      layout: [
        {
          blockType: 'hero',
          title: 'Consejos de peluquería',
          text: 'Respuestas sencillas a las preguntas del día a día sobre el baño, los ojos, los oídos y el pelaje.',
        },
        { blockType: 'problemGrid', heading: 'Por problema' },
        { blockType: 'articleList', heading: 'Todos los artículos', limit: 24 },
      ],
    },
    faq: {
      title: 'Preguntas frecuentes',
      slug: 'preguntas',
      metaTitle: 'PinkPawPal: preguntas frecuentes (precios, compra, uso)',
      enBref:
        'Aquí encontrarás las respuestas a las preguntas más habituales sobre PinkPawPal: dónde comprar la marca en Francia, cuánto cuestan los productos, cómo se envían, cómo usarlos y cómo ser revendedor. Pet Beauty Store, distribuidor exclusivo, responde a cualquier otra pregunta por correo electrónico o por teléfono.',
      layout: [
        {
          blockType: 'hero',
          title: 'Preguntas frecuentes',
          text: 'Las respuestas a las preguntas que más nos hacen.',
        },
        { blockType: 'faq', source: 'all' },
        {
          blockType: 'callout',
          title: '¿No encuentras tu respuesta?',
          tone: 'cream',
          link: [{ ref: 'page:contact', label: 'Escríbenos' }],
        },
      ],
    },
    pros: {
      title: 'Profesionales',
      slug: 'profesionales',
      metaTitle: 'PinkPawPal para peluqueros y criadores: cuenta pro',
      enBref:
        'Peluqueros, criadores y handlers pueden comprar los cuidados PinkPawPal a precio profesional en Pet Beauty Store, el distribuidor exclusivo en Francia. Basta con crear una cuenta profesional en la tienda. Los formatos grandes T2 y T3 están pensados para el uso diario en la peluquería o el criadero, con envío a toda Europa.',
      layout: [
        {
          blockType: 'hero',
          title: 'PinkPawPal para peluqueros y criadores',
          text: 'Cuidados creados por criadores de persas para sus gatos de exposición, en formatos y a precios profesionales.',
          links: [{ ref: 'url:#compte-pro', label: 'Crear mi cuenta profesional' }],
        },
        {
          blockType: 'features',
          heading: 'Por qué los profesionales eligen PinkPawPal',
          items: [
            { icon: 'trophy', title: 'Pensado para exposiciones', text: 'Creado por criadores y jueces de exposiciones felinas.' },
            { icon: 'box', title: 'Formatos grandes', text: 'Envases T2 y T3 para la peluquería y el criadero.' },
            { icon: 'tag', title: 'Precio profesional', text: 'Precios específicos con una cuenta pro de Pet Beauty Store.' },
            { icon: 'truck', title: 'Envíos a Europa', text: 'Envío a los 27 países de la UE.' },
          ],
        },
        {
          blockType: 'steps',
          heading: 'Una rutina de baño numerada, fácil de transmitir',
          intro: 'Cada producto lleva un número: tu equipo sigue el mismo orden, baño tras baño.',
          style: 'list',
          items: [
            { title: 'Desengrasar', text: 'antes de mojar, con De-Greasing Cream (N.º 3).' },
            { title: 'Lavar', text: 'con el champú adecuado al pelaje: N.º 4, N.º 5 o N.º 6.' },
            { title: 'Nutrir y aclarar', text: 'con Nourishing Conditioner (N.º 7) y Balancing Powder (N.º 11).' },
            { title: 'Dar el acabado', text: 'con Grooming Spray (N.º 10), el peine y las tijeras PinkPawPal.' },
          ],
        },
        {
          blockType: 'contactCta',
          heading: 'Abrir una cuenta profesional',
          intro: 'El registro se hace en Pet Beauty Store. Una vez validada tu cuenta, los precios profesionales aparecen en toda la gama PinkPawPal.',
          target: 'pro',
          showContactCard: true,
        },
        { blockType: 'faq', heading: 'Preguntas de los profesionales', source: 'selected', faqs: ['compte-pro', 'qui-distribue', 'blanchissant-taille'] },
        {
          blockType: 'callout',
          title: '¿Tienes una tienda de animales o una boutique?',
          text: 'Descubre nuestras condiciones para revender PinkPawPal.',
          tone: 'navy',
          link: [{ ref: 'page:resellers', label: 'Espacio revendedores' }],
        },
      ],
    },
    resellers: {
      title: 'Revendedores',
      slug: 'revendedores',
      metaTitle: 'Revender PinkPawPal: hazte revendedor',
      enBref:
        'Tiendas de animales, boutiques especializadas y tiendas en línea pueden revender PinkPawPal comprando a Pet Beauty Store, el distribuidor mayorista exclusivo de la marca en Francia. Abrir una cuenta profesional en la tienda da acceso a los precios mayoristas de los 16 productos, con envío a toda la Unión Europea.',
      layout: [
        {
          blockType: 'hero',
          title: 'Hazte revendedor de PinkPawPal',
          text: 'Tiendas de animales, boutiques y tiendas en línea: ofrece a tus clientes una marca de cuidados reconocida por los criadores, directamente del distribuidor exclusivo.',
          links: [{ ref: 'url:#compte-pro', label: 'Crear mi cuenta profesional' }],
        },
        {
          blockType: 'features',
          heading: '¿Por qué revender PinkPawPal?',
          items: [
            { icon: 'shield', title: 'Distribuidor exclusivo', text: 'Productos auténticos, importados directamente de Tailandia.' },
            { icon: 'paw', title: 'Una gama clara', text: '16 productos numerados, fáciles de recomendar.' },
            { icon: 'chat', title: 'Contenidos de asesoramiento', text: 'Guías en 5 idiomas para tus clientes.' },
            { icon: 'truck', title: 'Envíos a Europa', text: 'Reposiciones enviadas a toda la UE.' },
          ],
        },
        {
          blockType: 'steps',
          heading: '¿Cómo hacerse revendedor?',
          style: 'cards',
          items: [
            { title: 'Crea tu cuenta pro', text: 'En Pet Beauty Store, con los datos de tu empresa.' },
            { title: 'Accede a los precios mayoristas', text: 'Una vez validada la cuenta, en toda la gama PinkPawPal.' },
            { title: 'Pide y revende', text: 'Envíos a Francia y a toda la Unión Europea.' },
          ],
        },
        {
          blockType: 'contactCta',
          heading: 'Abre tu cuenta de revendedor',
          intro: '¿Una duda sobre las condiciones de reventa antes de registrarte? Llámanos o escríbenos.',
          target: 'pro',
          showContactCard: true,
        },
        { blockType: 'faq', heading: 'Preguntas de los revendedores', source: 'selected', faqs: ['revendeur', 'qui-distribue', 'authentiques'] },
      ],
    },
    about: {
      title: 'Quiénes somos',
      slug: 'quienes-somos',
      metaTitle: 'PinkPawPal y Pet Beauty Store: ¿quiénes somos?',
      enBref:
        'PinkPawPal es una marca tailandesa de cuidados de peluquería para gatos y perros, creada por Pat y Chate, criadores de gatos persas desde 2012. Pet Beauty Store, tienda de peluquería con sede en Angliers, en Charente-Maritime, es su distribuidor mayorista exclusivo en Francia y envía a toda la Unión Europea.',
      layout: [
        {
          blockType: 'hero',
          title: '¿Quiénes somos?',
          text: 'Una marca creada por criadores y distribuida en Francia por una tienda de peluquería.',
        },
        {
          blockType: 'duo',
          columns: [
            {
              image: 'logo:pinkpawpal',
              title: 'La marca',
              text: 'Pat y Chate viven en Bangkok con tres generaciones de su familia y comparten su vida con gatos desde hace más de 14 años. En 2012 abrieron su criadero de persas. Para sus gatos de exposición crearon sus propios cuidados, que hoy se fabrican en su planta de Tailandia.',
            },
            {
              image: 'logo:petbeautystore',
              title: 'El distribuidor',
              text: 'Pet Beauty Store es una tienda francesa especializada en peluquería, cuidados y material para animales. Importa PinkPawPal directamente y envía a particulares y profesionales de toda Europa.',
              link: [{ ref: 'url:https://www.petbeautystore.com/es/', label: 'Visitar la tienda' }],
            },
          ],
        },
        { blockType: 'identity', heading: 'PinkPawPal en pocas palabras' },
        { blockType: 'faq', heading: 'Preguntas sobre la marca', source: 'selected', faqs: ['origine', 'qui-distribue', 'authentiques'] },
      ],
    },
    contact: {
      title: 'Contacto',
      slug: 'contacto',
      metaTitle: 'Contactar con PinkPawPal Francia – Pet Beauty Store',
      enBref:
        'Para cualquier pregunta sobre un producto PinkPawPal o un pedido, contacta con Pet Beauty Store, el distribuidor exclusivo en Francia: por teléfono en el +33 9 52 71 07 97, por correo electrónico en contact@petbeautystore.com o desde la página de contacto de la tienda. El equipo responde en francés, inglés, italiano, español y alemán.',
      layout: [
        {
          blockType: 'hero',
          title: 'Contáctanos',
          text: '¿Una pregunta sobre un producto o un pedido? El equipo de Pet Beauty Store responde en francés, inglés, italiano, español y alemán.',
        },
        {
          blockType: 'contactCta',
          heading: 'Pet Beauty Store, distribuidor exclusivo',
          intro: 'Escríbenos o llámanos: te aconsejamos el cuidado adecuado y hacemos el seguimiento de tu pedido.',
          target: 'contact',
          showContactCard: true,
        },
        { blockType: 'faq', heading: 'Antes de escribirnos', source: 'selected', faqs: ['ou-acheter', 'livraison-gratuite', 'etranger'] },
      ],
    },
    legal: {
      title: 'Aviso legal',
      slug: 'aviso-legal',
      enBref:
        'El sitio PinkPawPal France lo publica Pet Beauty Store, sociedad por acciones simplificada con un capital de 200 €, 16 rue des Boulines, 17540 Angliers, Francia, distribuidor exclusivo de la marca PinkPawPal en Francia. Lo aloja OVH en Roubaix. Esta página indica el editor, la directora de la publicación, el alojamiento y las normas de propiedad intelectual.',
      layout: [
        { blockType: 'hero', title: 'Aviso legal' },
        {
          blockType: 'richText',
          content: `## Editor
El sitio PinkPawPal France lo publica la sociedad **Pet Beauty Store**, sociedad por acciones simplificada (SAS) de derecho francés con un capital de 200 €, inscrita en el Registro Mercantil de La Rochelle con el número 832 104 731.

Domicilio social: 16 rue des Boulines, 17540 Angliers, Francia. SIRET: 832 104 731 00027. NIF intracomunitario: FR 96 832 104 731. Teléfono: +33 9 52 71 07 97. Correo electrónico: contact@petbeautystore.com.

Directora de la publicación: Céline Bruel.

## Alojamiento
OVH SAS, 2 rue Kellermann, 59100 Roubaix, Francia ([ovhcloud.com](https://www.ovhcloud.com/es-es/)).

## Objeto del sitio
Este sitio presenta la marca PinkPawPal y ofrece consejos de peluquería. No vende nada directamente: los botones « Comprar » llevan a la tienda [petbeautystore.com](https://www.petbeautystore.com/es/), cuyas condiciones generales de venta se aplican a los pedidos.

La información publicada no constituye un consejo veterinario. Para un animal enfermo o herido, acude a un veterinario.

## Propiedad intelectual
La marca PinkPawPal, sus logotipos y sus imágenes pertenecen a su titular y Pet Beauty Store los utiliza en el marco de su distribución exclusiva. Los textos de este sitio son propiedad de Pet Beauty Store. Queda prohibida cualquier reproducción sin autorización previa por escrito.

## Enlaces externos
El sitio remite a sitios de terceros, en particular a la tienda Pet Beauty Store. Pet Beauty Store no responde del contenido de los sitios que no controla.

## Legislación aplicable
El presente aviso legal se rige por el derecho francés.`,
        },
      ],
    },
    privacy: {
      title: 'Política de privacidad',
      slug: 'privacidad',
      enBref:
        'El sitio PinkPawPal France no tiene formularios ni pide ningún dato personal. Solo una medición de audiencia anónima, realizada con Matomo alojado en Europa y sin cookies, cuenta las visitas para mejorar el sitio. Los pedidos y los intercambios con Pet Beauty Store se rigen por la política de privacidad de la propia tienda.',
      layout: [
        { blockType: 'hero', title: 'Política de privacidad' },
        {
          blockType: 'richText',
          content: `## Responsable del tratamiento
Pet Beauty Store, 16 rue des Boulines, 17540 Angliers, Francia. Correo electrónico: contact@petbeautystore.com.

## Datos recogidos en este sitio
No se pide ningún dato personal: el sitio no tiene formularios, cuentas ni boletín.

## Medición de audiencia
Usamos Matomo, alojado en la Unión Europea, configurado sin cookies y con direcciones IP anonimizadas. Estas estadísticas solo sirven para saber qué páginas son útiles y nunca se ceden a terceros.

## Enlaces a la tienda
Cuando haces clic en « Comprar » o « Contactar con Pet Beauty Store », sales de este sitio. Tus datos se tratan entonces según [la política de Pet Beauty Store](https://www.petbeautystore.com/es/).

## Tus derechos
Para cualquier pregunta sobre tus datos, escribe a contact@petbeautystore.com. También puedes dirigirte a la autoridad francesa de protección de datos, la CNIL ([cnil.fr](https://www.cnil.fr)).`,
        },
      ],
    },
    cookies: {
      title: 'Cookies',
      slug: 'cookies',
      enBref:
        'El sitio PinkPawPal France no instala cookies publicitarias ni cookies de seguimiento. La medición de audiencia con Matomo funciona sin cookies y con direcciones IP anonimizadas, lo que la exime del consentimiento según las recomendaciones de la CNIL. Por eso no se te muestra ningún aviso de cookies al navegar por el sitio.',
      layout: [
        { blockType: 'hero', title: 'Cookies' },
        {
          blockType: 'richText',
          content: `## Cookies instaladas
Ninguna. El sitio no instala cookies publicitarias, ni cookies de redes sociales, ni cookies de medición de audiencia.

## Medición de audiencia sin cookies
Matomo, alojado en la Unión Europea, cuenta las visitas sin cookies y con direcciones IP anonimizadas. Esta configuración cumple la exención de consentimiento prevista por la CNIL.

## Sitios de terceros
La tienda Pet Beauty Store, a la que llevan los botones « Comprar », gestiona sus propias cookies y su propio aviso de consentimiento.`,
        },
      ],
    },
  },
}
