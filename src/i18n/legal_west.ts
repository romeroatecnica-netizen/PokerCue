import {LegalAndTrustBundle} from './types';

export const LEGAL_WEST: Record<'en' | 'es' | 'fr' | 'de' | 'pt', LegalAndTrustBundle> = {
  en: {
    navAbout: 'About',
    footerPrivacy: 'Privacy Policy',
    footerCookies: 'Cookies Policy',
    footerLegal: 'Legal Notice',
    footerContact: 'Contact',
    footerAbout: 'About Us',
    footerCookieSettings: 'Cookie Settings',
    backToTool: 'Back to Trainer & Simulator',

    editorialOverviewHeading: 'How PokerCue Calculates Real Table Odds & Multiway Equity',
    editorialOverviewP1:
      'PokerCue is an educational poker probability trainer and deterministic equity laboratory built for players who want to replace guesswork with exact combinatorial reasoning. Every hand evaluation, out count, and Monte Carlo showdown simulation runs locally in your browser using a 52-card bitmask evaluator and deterministic seeded sampling, requiring zero external servers or real-money wagers.',
    editorialOverviewP2:
      'Most quick poker charts only tell you how often a draw hits heads-up, ignoring two critical realities at live and online tables: active opponent count (from 2 to 9 players) and known dead or discarded cards. PokerCue models both variables simultaneously alongside pot odds so you can calibrate intuition before risking chips.',
    workedExampleHeading: 'Worked Numerical Example: Nut Flush Draw vs. 3-Player Table',
    workedExampleBody:
      'Suppose you hold Ace-King of Hearts (A♥ K♥) on a Ten-Seven-Two flop with two Hearts (T♥ 7♥ 2♣) in a 3-player pot of 100 chips facing a 35-chip bet:',
    workedExampleBullets: [
      'Exact Draw Outs: 9 remaining Hearts out of 47 unseen cards yield a 34.97% chance to complete the flush by the river (versus 36.0% using the Rule of 4 shortcut) and 19.15% on the turn card alone.',
      'Pot Odds Break-Even: Calling 35 into a total pot of 135 requires 35 / 135 = 25.93% equity to break even mathematically.',
      'Multiway Showdown Equity & Decision: Even with 2 active opponents, your nut flush draw plus two live overcards holds roughly 44%–48% total showdown equity, making a call clearly +EV.',
    ],

    aboutTitle: 'About PokerCue & Bastelar',
    aboutLead:
      'Independent quantitative software and educational math utilities built in Spain for analytical practice.',
    aboutParagraphs: [
      'Bastelar (bastelar.com) is an independent web engineering and educational tools studio based in Madrid, Spain. Our mission is to design fast, self-contained browser utilities that make complex probability, combinatorics, and structured practice accessible to anyone without paywalls, cluttered interfaces, or opaque black-box predictions.',
      'PokerCue was developed as a pure educational mathematics laboratory for card-game combinatorics. Rather than offering gambling services or real-money play, the platform focuses strictly on teaching how outs, card removal, discard exchanges, table size (2 to 9 players), and pot odds interact mathematically.',
      'Every formula and simulation in PokerCue is verified against exact combinatorial benchmarks (such as 47-card flop and 46-card turn denominators, 5/6/7-card lexicographic hand rankings, and multiway showdown equity tables). Content is reviewed regularly to ensure full clarity across all 10 supported languages.',
    ],
    aboutPrinciplesTitle: 'Editorial & Engineering Standards',
    aboutPrinciples: [
      '100% deterministic client-side TypeScript calculations with reproducible seeds.',
      'Educational focus only: zero real-money betting, deposits, or casino operations.',
      'Transparent methodology showing both mental shortcuts (Rule of 4 & 2) and exact percentages.',
    ],

    privacyTitle: 'Privacy Policy',
    privacyUpdated: 'Last updated: December 2026',
    privacySections: [
      {
        heading: '1. Data Controller & Local-First Architecture',
        paragraphs: [
          'PokerCue (https://pokercue.bastelar.com), part of the Bastelar web project (bastelar.com, Madrid, Spain), operates primarily on your device. Training accuracy, saved hand spots, study notes, and language preferences are stored exclusively in your browser localStorage and are never transmitted to our servers.',
          'For any privacy inquiry or GDPR request, you can reach the data controller directly at contacto@bastelar.com.',
        ],
      },
      {
        heading: '2. Google AdSense & Third-Party Advertising Cookies',
        paragraphs: [
          'This website uses Google AdSense to display advertisements. Third-party vendors, including Google, use cookies (such as the DoubleClick cookie) to serve ads based on a user’s prior visits to this website or to other websites on the Internet.',
          'Google’s use of advertising cookies enables it and its partners to serve ads to users based on their visit to bastelar.com / pokercue.bastelar.com and/or other sites on the Internet.',
          'Users may opt out of personalized advertising at any time by visiting Google Ads Settings or by managing third-party vendor cookies via the Network Advertising Initiative / Digital Advertising Alliance opt-out page below.',
        ],
      },
      {
        heading: '3. Affiliate Links (Amazon Spain)',
        paragraphs: [
          'Some educational gear and book recommendations link to Amazon.es using the associate identifier tag=bastelar-21. Clicking those outbound links may allow Amazon EU S.à r.l. to set attribution cookies according to Amazon’s own privacy policy.',
        ],
      },
      {
        heading: '4. Your GDPR & Data Protection Rights',
        paragraphs: [
          'Under the EU General Data Protection Regulation (GDPR) and Spanish LOPDGDD, you have the right to access, rectify, erase, restrict, or object to the processing of personal data, as well as to withdraw cookie consent at any time via Cookie Settings. Contact contacto@bastelar.com to exercise any right.',
        ],
      },
    ],
    privacyAdSenseOptOutLabel: 'Opt out of personalized ads at Google Ads Settings (adssettings.google.com)',
    privacyAboutAdsLabel: 'Manage third-party advertising cookies at aboutads.info',

    cookiesTitle: 'Cookies Policy',
    cookiesUpdated: 'Last updated: December 2026',
    cookiesIntro:
      'PokerCue uses browser storage (localStorage) for essential study features and, subject to your consent in the European Economic Area (EEA) and UK, advertising cookies served by Google AdSense and partner technologies.',
    cookiesTableHeaders: ['Name / Provider', 'Category', 'Purpose', 'Duration'],
    cookiesRows: [
      ['pokercue_state_v1 (Bastelar)', 'Necessary', 'Saves trainer accuracy, streak, notes, and saved spots locally.', 'Persistent (local)'],
      ['pokercue_lang (Bastelar)', 'Necessary', 'Remembers your selected interface language across 10 locales.', 'Persistent (local)'],
      ['pokercue_consent_v1 (Bastelar)', 'Necessary', 'Stores your GDPR / TCF consent choice and timestamp.', '12 months'],
      ['IDE / __gads / __gpi (Google AdSense & DoubleClick)', 'Advertising', 'Delivers, caps frequency, and personalizes ads when consented.', 'Up to 13 months'],
      ['Amazon.es (tag=bastelar-21)', 'Third-party / Affiliate', 'Attributes qualifying purchases only if you click an Amazon.es link.', '24 hours (Amazon)'],
    ],
    cookiesManageTitle: 'Manage Your Consent Preferences',
    cookiesManageBody:
      'You can accept, reject, or customize non-essential advertising cookies at any moment. Rejecting advertising cookies disables personalized ad targeting while keeping the calculator 100% functional.',
    cookiesManageBtn: 'Open Cookie Preferences',

    legalTitle: 'Legal Notice',
    legalUpdated: 'Last updated: December 2026',
    legalIdentityTitle: 'Website Owner & Operator Identity (LSSI-CE)',
    legalIdentityItems: [
      {label: 'Project & Holder', value: 'Bastelar — Proyecto Editorial y Herramientas Web (bastelar.com)'},
      {label: 'Location', value: 'Madrid, Spain'},
      {label: 'Contact Email', value: 'contacto@bastelar.com'},
      {label: 'Canonical Subdomain', value: 'https://pokercue.bastelar.com'},
      {label: 'Activity', value: 'Educational software & mathematical probability simulation (non-gambling)'},
    ],
    legalSections: [
      {
        heading: '1. Educational Purpose & No Gambling Services',
        body: 'PokerCue is strictly an educational and analytical probability tool. No real-money bets, deposits, payouts, or games of chance take place on this domain.',
      },
      {
        heading: '2. Intellectual Property',
        body: 'All source code, combinatorial evaluation algorithms, SVG visualizations, and multilingual editorial texts belong to Bastelar (bastelar.com) and may not be republished commercially without prior authorization.',
      },
      {
        heading: '3. Limitation of Liability & Applicable Law',
        body: 'Calculations are provided for educational practice without warranty of financial outcome. This notice is governed by Spanish Law (LSSI-CE 34/2002) and applicable European Union regulations.',
      },
    ],

    contactTitle: 'Contact Bastelar & PokerCue',
    contactIntro:
      'Have a question about poker math, found a translation issue, or want to exercise your GDPR privacy rights? Write directly to our team.',
    contactReasonsTitle: 'When to Contact Us',
    contactReasons: [
      'Technical support, bug reports, or browser compatibility issues.',
      'Suggestions for new training drills, hand scenarios, or probability guides.',
      'Privacy, GDPR data-subject inquiries, cookie consent, or legal notices.',
    ],
    contactDirectEmailLabel: 'Direct Email',
    contactFormName: 'Your Name',
    contactFormEmail: 'Your Email',
    contactFormTopic: 'Subject / Category',
    contactTopics: ['Technical Support', 'Suggestions & Math Feedback', 'Privacy & GDPR Rights', 'Legal Inquiry'],
    contactFormMessage: 'Message',
    contactFormSubmit: 'Send Message via Email',
    contactFormSuccess: 'Your email client has been prepared with your message to contacto@bastelar.com. You can also copy our address directly.',
    contactFormError: 'Please fill in your name, a valid email address, and a message of at least 10 characters.',
    contactCopyEmailBtn: 'Copy Email Address',
    contactEmailCopied: 'contacto@bastelar.com copied',

    cmpTitle: 'Your Privacy & Cookie Choices (GDPR)',
    cmpBody:
      'PokerCue uses essential browser storage to save your training progress locally, and Google AdSense cookies to serve and measure ads. Under EU/Spain regulations, you may accept, reject non-essential cookies, or customize preferences.',
    cmpAcceptAll: 'Accept All',
    cmpRejectNonEssential: 'Reject Non-Essential',
    cmpConfigure: 'Configure',
    cmpSavePreferences: 'Save Preferences',
    cmpNecessaryLabel: 'Strictly Necessary Storage',
    cmpNecessaryDesc: 'Required for local trainer stats, language choice, and saving your consent preference.',
    cmpAdvertisingLabel: 'Advertising & Personalization (Google AdSense)',
    cmpAdvertisingDesc: 'Allows Google and partners to use cookies (including DoubleClick) for ad delivery and measurement.',
    cmpPrivacyLinkText: 'Privacy Policy',
    cmpCookiesLinkText: 'Cookies Policy',
  },

  es: {
    navAbout: 'Sobre nosotros',
    footerPrivacy: 'Política de Privacidad',
    footerCookies: 'Política de Cookies',
    footerLegal: 'Aviso Legal',
    footerContact: 'Contacto',
    footerAbout: 'Sobre nosotros',
    footerCookieSettings: 'Configurar Cookies',
    backToTool: 'Volver al Entrenador y Simulador',

    editorialOverviewHeading: 'Cómo Calcula PokerCue las Probabilidades Reales y Equidad Multiway',
    editorialOverviewP1:
      'PokerCue es un entrenador educativo de probabilidades de póker y laboratorio determinista de equidad diseñado para sustituir las corazonadas por razonamiento combinatorio exacto. Toda la evaluación de manos, el conteo de outs y las simulaciones Monte Carlo con semilla fija se ejecutan en tu navegador mediante máscaras de bits sobre 52 cartas, sin servidores externos ni apuestas con dinero real.',
    editorialOverviewP2:
      'Las tablas estáticas tradicionales solo muestran cuánto liga un proyecto en mano a mano, ignorando dos variables decisivas en mesas reales: el número de jugadores activos (de 2 a 9) y las cartas descartadas o expuestas. PokerCue combina ambos factores con las pot odds para calibrar tu intuición matemática.',
    workedExampleHeading: 'Ejemplo Práctico: Proyecto de Color Máximo en Mesa de 3 Jugadores',
    workedExampleBody:
      'Imagina que sostienes As-Rey de Corazones (A♥ K♥) sobre un flop Diez-Siete-Dos con dos corazones (T♥ 7♥ 2♣) en un bote de 100 fichas frente a una apuesta de 35 fichas:',
    workedExampleBullets: [
      'Outs exactos de color: 9 corazones restantes entre 47 cartas ocultas ofrecen un 34,97 % exacto hasta el river (frente al 36,0 % de la regla del 4) y un 19,15 % en la siguiente carta.',
      'Umbral de Pot Odds: Igualar 35 fichas para optar a un bote total de 135 requiere 35 / 135 = 25,93 % de equidad mínima para ser rentable.',
      'Equidad multiway y decisión: Incluso ante 2 rivales activos, tu proyecto máximo más dos overcards vivas retiene en torno al 44 %–48 % de equidad al showdown, convirtiendo el call en una jugada claramente +EV.',
    ],

    aboutTitle: 'Sobre Nosotros — Bastelar y PokerCue',
    aboutLead:
      'Ingeniería web independiente y herramientas matemáticas educativas desarrolladas en España.',
    aboutParagraphs: [
      'Bastelar (bastelar.com) es un proyecto independiente de desarrollo web y utilidades analíticas con sede en Madrid, España. Nuestro propósito es crear herramientas rápidas, limpias y 100 % ejecutables en el navegador que acerquen la probabilidad, la combinatoria y la práctica estructurada sin muros de pago ni cajas negras.',
      'PokerCue nace como un laboratorio educativo centrado exclusivamente en la matemática del póker y la teoría de probabilidades. No ofrecemos servicios de apuestas, depósitos ni juego con dinero real: el objetivo es entrenar la lectura de outs, descartes, equidad frente a 2–9 jugadores y comparación frente a pot odds.',
      'Todos los algoritmos y guías editoriales se validan frente a fórmulas combinatorias exactas (denominadores reales de 47 cartas en flop y 46 en turn, evaluación lexicográfica de 5, 6 y 7 cartas y simulaciones reproducibles). Revisamos periódicamente los contenidos en los 10 idiomas para garantizar rigor y claridad.',
    ],
    aboutPrinciplesTitle: 'Criterios Editoriales y Técnicos',
    aboutPrinciples: [
      'Cálculo 100 % determinista en TypeScript dentro del cliente, con resultados reproducibles.',
      'Uso estrictamente educativo y analítico: sin juego online ni transacciones con dinero real.',
      'Transparencia matemática mostrando tanto atajos mentales (regla del 4 y 2) como valores exactos.',
    ],

    privacyTitle: 'Política de Privacidad',
    privacyUpdated: 'Última actualización: diciembre de 2026',
    privacySections: [
      {
        heading: '1. Responsable del Tratamiento y Arquitectura Local',
        paragraphs: [
          'PokerCue (https://pokercue.bastelar.com), perteneciente al proyecto Bastelar (bastelar.com, Madrid, España), procesa los cálculos estadísticos y simulaciones directamente en tu navegador. Tus aciertos, rachas, notas y jugadas guardadas permanecen exclusivamente en el localStorage de tu dispositivo.',
          'Para cualquier consulta sobre privacidad o ejercicio de derechos RGPD, puedes escribir a contacto@bastelar.com.',
        ],
      },
      {
        heading: '2. Cláusula Específica de Google AdSense y Publicidad de Terceros',
        paragraphs: [
          'Este sitio web utiliza Google AdSense para mostrar anuncios publicitarios. Terceros proveedores, incluido Google, utilizan cookies (como la cookie de DoubleClick) para mostrar anuncios basados en las visitas anteriores del usuario a este sitio web o a otros sitios web en Internet.',
          'El uso de cookies publicitarias por parte de Google permite tanto a Google como a sus socios mostrar anuncios a los usuarios en función de las visitas que realicen a bastelar.com / pokercue.bastelar.com y/o a otros sitios de Internet.',
          'Los usuarios pueden inhabilitar la publicidad personalizada en cualquier momento accediendo a la Configuración de Anuncios de Google o gestionando las cookies de proveedores externos mediante los enlaces oficiales indicados a continuación.',
        ],
      },
      {
        heading: '3. Enlaces de Afiliados (Amazon España)',
        paragraphs: [
          'Las recomendaciones contextuales de libros de teoría y material de práctica apuntan a Amazon.es con el identificador tag=bastelar-21. Al pulsar dichos enlaces salientes, Amazon EU S.à r.l. podrá utilizar cookies de atribución conforme a su propia política de privacidad.',
        ],
      },
      {
        heading: '4. Derechos RGPD y LOPDGDD',
        paragraphs: [
          'Conforme al Reglamento General de Protección de Datos (RGPD) y la LOPDGDD española, puedes ejercer tus derechos de acceso, rectificación, supresión, limitación u oposición, así como revocar tu consentimiento de cookies en cualquier momento desde "Configurar Cookies" o escribiendo a contacto@bastelar.com.',
        ],
      },
    ],
    privacyAdSenseOptOutLabel: 'Inhabilitar publicidad personalizada en Configuración de Anuncios de Google (adssettings.google.com)',
    privacyAboutAdsLabel: 'Gestionar cookies publicitarias de terceros en aboutads.info',

    cookiesTitle: 'Política de Cookies',
    cookiesUpdated: 'Última actualización: diciembre de 2026',
    cookiesIntro:
      'PokerCue utiliza almacenamiento local técnico (localStorage) para conservar tu progreso de entrenamiento y, previo consentimiento en España/UE y Reino Unido, cookies publicitarias de Google AdSense.',
    cookiesTableHeaders: ['Identificador / Proveedor', 'Categoría', 'Finalidad', 'Duración'],
    cookiesRows: [
      ['pokercue_state_v1 (Bastelar)', 'Necesaria', 'Guarda precisión, racha, notas y simulaciones en localStorage.', 'Persistente (local)'],
      ['pokercue_lang (Bastelar)', 'Necesaria', 'Conserva el idioma elegido entre los 10 disponibles.', 'Persistente (local)'],
      ['pokercue_consent_v1 (Bastelar)', 'Necesaria', 'Registra tu elección de consentimiento RGPD y su fecha.', '12 meses'],
      ['IDE / __gads / __gpi (Google AdSense / DoubleClick)', 'Publicidad', 'Muestra anuncios, limita frecuencia y personaliza publicidad si se acepta.', 'Hasta 13 meses'],
      ['Amazon.es (tag=bastelar-21)', 'Terceros / Afiliación', 'Atribución de compras únicamente al pulsar un enlace hacia Amazon.es.', '24 horas (Amazon)'],
    ],
    cookiesManageTitle: 'Gestionar Preferencias de Cookies',
    cookiesManageBody:
      'Puedes aceptar, rechazar o configurar las cookies no esenciales en cualquier momento. Si rechazas las cookies publicitarias, la calculadora y el entrenador siguen funcionando al 100 %.',
    cookiesManageBtn: 'Abrir Configuración de Cookies',

    legalTitle: 'Aviso Legal',
    legalUpdated: 'Última actualización: diciembre de 2026',
    legalIdentityTitle: 'Identidad del Titular y Responsable (LSSI-CE)',
    legalIdentityItems: [
      {label: 'Titular / Proyecto', value: 'Bastelar — Proyecto Editorial y Herramientas Web (bastelar.com)'},
      {label: 'Domicilio / Ciudad', value: 'Madrid, España'},
      {label: 'Correo Electrónico', value: 'contacto@bastelar.com'},
      {label: 'Subdominio Canónico', value: 'https://pokercue.bastelar.com'},
      {label: 'Actividad', value: 'Software educativo y simulación matemática de probabilidades (sin apuestas)'},
    ],
    legalSections: [
      {
        heading: '1. Objeto Educativo y Ausencia de Juego con Dinero Real',
        body: 'PokerCue es una herramienta estrictamente educativa y analítica sobre combinatoria y probabilidad matemática en póker. No se realizan apuestas, depósitos ni operaciones de juego online.',
      },
      {
        heading: '2. Propiedad Intelectual e Industrial',
        body: 'El código fuente, los algoritmos deterministas, las gráficas SVG y los textos multilingües pertenecen a Bastelar (bastelar.com). Queda prohibida su reproducción comercial no autorizada.',
      },
      {
        heading: '3. Limitación de Responsabilidad y Legislación Aplicable',
        body: 'Los cálculos tienen carácter informativo y formativo. Este Aviso Legal se rige por la Ley 34/2002 (LSSI-CE) y la normativa vigente en España y la Unión Europea.',
      },
    ],

    contactTitle: 'Contacto — Bastelar y PokerCue',
    contactIntro:
      '¿Tienes dudas sobre alguna fórmula, sugerencias de mejora o solicitudes sobre privacidad y RGPD? Escríbenos mediante el formulario o nuestro correo directo.',
    contactReasonsTitle: 'Motivos de Contacto Habituales',
    contactReasons: [
      'Soporte técnico, errores visuales o compatibilidad en navegadores.',
      'Sugerencias de nuevos escenarios de entrenamiento, variantes o guías.',
      'Ejercicio de derechos de privacidad (RGPD), cookies o consultas legales.',
    ],
    contactDirectEmailLabel: 'Correo Directo del Dominio',
    contactFormName: 'Nombre',
    contactFormEmail: 'Correo Electrónico',
    contactFormTopic: 'Motivo de Consulta',
    contactTopics: ['Soporte Técnico', 'Sugerencias y Matemáticas', 'Privacidad y Derechos RGPD', 'Aviso Legal'],
    contactFormMessage: 'Mensaje',
    contactFormSubmit: 'Enviar Mensaje por Correo',
    contactFormSuccess: 'Se ha preparado tu mensaje para contacto@bastelar.com en tu cliente de correo. También puedes copiar la dirección directamente.',
    contactFormError: 'Por favor, completa tu nombre, un correo válido y un mensaje de al menos 10 caracteres.',
    contactCopyEmailBtn: 'Copiar Correo',
    contactEmailCopied: 'contacto@bastelar.com copiado',

    cmpTitle: 'Privacidad y Preferencias de Cookies (RGPD)',
    cmpBody:
      'PokerCue utiliza almacenamiento técnico local para guardar tu entrenamiento y cookies de Google AdSense para mostrar anuncios. Conforme a la normativa española y europea (RGPD), puedes aceptar todas, rechazar las no esenciales o configurar tus preferencias.',
    cmpAcceptAll: 'Aceptar Todo',
    cmpRejectNonEssential: 'Rechazar No Esenciales',
    cmpConfigure: 'Configurar',
    cmpSavePreferences: 'Guardar Preferencias',
    cmpNecessaryLabel: 'Almacenamiento Técnico Necesario',
    cmpNecessaryDesc: 'Imprescindible para guardar estadísticas locales, idioma y tu elección de consentimiento.',
    cmpAdvertisingLabel: 'Publicidad y Personalización (Google AdSense)',
    cmpAdvertisingDesc: 'Permite a Google y sus socios usar cookies (incluida DoubleClick) para mostrar y medir anuncios.',
    cmpPrivacyLinkText: 'Política de Privacidad',
    cmpCookiesLinkText: 'Política de Cookies',
  },

  fr: {
    navAbout: 'À propos',
    footerPrivacy: 'Confidentialité',
    footerCookies: 'Politique de Cookies',
    footerLegal: 'Mentions Légales',
    footerContact: 'Contact',
    footerAbout: 'À propos',
    footerCookieSettings: 'Gérer les Cookies',
    backToTool: 'Retour à l’Outil',

    editorialOverviewHeading: 'Comment PokerCue Calcule les Probabilités Réelles et l’Équité Multiway',
    editorialOverviewP1:
      'PokerCue est un entraîneur pédagogique de probabilités poker et un simulateur déterministe d’équité fonctionnant entièrement dans votre navigateur. Chaque évaluation de main et chaque tirage Monte Carlo s’exécutent localement sans serveur externe ni argent réel.',
    editorialOverviewP2:
      'Contrairement aux tableaux statiques limités au tête-à-tête, PokerCue intègre simultanément le nombre de joueurs actifs (2 à 9), les cartes connues ou défaussées et les cotes du pot pour développer un jugement mathématique rigoureux.',
    workedExampleHeading: 'Exemple Chiffré : Tirage Couleur Max contre 3 Joueurs',
    workedExampleBody:
      'Avec As-Roi de Cœur (A♥ K♥) sur un flop T♥ 7♥ 2♣ dans un pot de 100 jetons face à une mise de 35 jetons :',
    workedExampleBullets: [
      'Outs exacts : 9 cœurs restants sur 47 cartes inconnues donnent 34,97 % exact jusqu’à la river (contre 36,0 % selon la règle du 4).',
      'Seuil de cote du pot : Payer 35 dans un pot total de 135 exige 35 / 135 = 25,93 % d’équité.',
      'Décision : Avec deux overcards vivantes et le tirage couleur max, l’équité multiway atteint ~44 %–48 %, rendant le suivi nettement +EV.',
    ],

    aboutTitle: 'À propos de PokerCue & Bastelar',
    aboutLead:
      'Studio indépendant d’outils mathématiques et éducatifs basé en Espagne.',
    aboutParagraphs: [
      'Bastelar (bastelar.com) conçoit des applications web rapides et autonomes dédiées à l’apprentissage des probabilités et de la combinatoire, accessibles gratuitement sans inscription.',
      'PokerCue est strictement conçu comme un outil analytique et éducatif, sans paris, dépôts ni jeux d’argent réel. Il permet d’étudier les outs, les échanges de cartes et l’équité multi-joueurs.',
      'Tous les calculs sont vérifiés par combinatoire exacte (47/46 cartes restantes) et évaluation déterministe en TypeScript sur les 10 langues proposées.',
    ],
    aboutPrinciplesTitle: 'Engagements Éditoriaux',
    aboutPrinciples: [
      'Calculs déterministes 100 % côté client.',
      'Outil exclusivement éducatif, sans jeu d’argent réel.',
      'Transparence entre règles mentales rapides et probabilités exactes.',
    ],

    privacyTitle: 'Politique de Confidentialité',
    privacyUpdated: 'Mise à jour : décembre 2026',
    privacySections: [
      {
        heading: '1. Responsable du Traitement',
        paragraphs: [
          'PokerCue (https://pokercue.bastelar.com), édité par Bastelar (bastelar.com, Madrid, Espagne), stocke vos statistiques et notes uniquement dans le localStorage de votre navigateur. Contact RGPD : contacto@bastelar.com.',
        ],
      },
      {
        heading: '2. Google AdSense & Cookies Publicitaires',
        paragraphs: [
          'Ce site utilise Google AdSense. Des fournisseurs tiers, y compris Google, utilisent des cookies (tels que le cookie DoubleClick) pour diffuser des annonces en fonction des visites précédentes des utilisateurs sur ce site ou sur d’autres sites Web.',
          'L’utilisation de cookies publicitaires permet à Google et à ses partenaires de diffuser des annonces personnalisées. Vous pouvez désactiver la publicité personnalisée via les liens ci-dessous.',
        ],
      },
      {
        heading: '3. Liens d’Affiliation (Amazon Espagne)',
        paragraphs: [
          'Les liens vers Amazon.es utilisent l’identifiant tag=bastelar-21 et peuvent déposer des cookies d’attribution gérés par Amazon EU S.à r.l.',
        ],
      },
      {
        heading: '4. Vos Droits RGPD',
        paragraphs: [
          'Vous disposez des droits d’accès, de rectification, d’effacement et d’opposition en écrivant à contacto@bastelar.com, et pouvez modifier votre consentement cookies à tout moment.',
        ],
      },
    ],
    privacyAdSenseOptOutLabel: 'Désactiver les annonces personnalisées sur adssettings.google.com',
    privacyAboutAdsLabel: 'Gérer les cookies tiers sur aboutads.info',

    cookiesTitle: 'Politique de Cookies',
    cookiesUpdated: 'Mise à jour : décembre 2026',
    cookiesIntro:
      'PokerCue utilise le stockage local nécessaire à son fonctionnement et, avec votre consentement dans l’EEE/UE, les cookies publicitaires Google AdSense.',
    cookiesTableHeaders: ['Nom / Fournisseur', 'Catégorie', 'Finalité', 'Durée'],
    cookiesRows: [
      ['pokercue_state_v1 (Bastelar)', 'Nécessaire', 'Enregistre statistiques, notes et simulations localement.', 'Persistant'],
      ['pokercue_lang (Bastelar)', 'Nécessaire', 'Mémorise la langue choisie.', 'Persistant'],
      ['pokercue_consent_v1 (Bastelar)', 'Nécessaire', 'Enregistre votre choix de consentement RGPD.', '12 mois'],
      ['IDE / __gads / __gpi (Google AdSense / DoubleClick)', 'Publicité', 'Diffusion et personnalisation des annonces si consentement.', 'Jusqu’à 13 mois'],
      ['Amazon.es (tag=bastelar-21)', 'Affiliation', 'Suivi des achats après clic vers Amazon.es.', '24 heures'],
    ],
    cookiesManageTitle: 'Gérer Vos Préférences',
    cookiesManageBody: 'Modifiez ou révoquez votre consentement aux cookies publicitaires à tout moment.',
    cookiesManageBtn: 'Configurer les Cookies',

    legalTitle: 'Mentions Légales',
    legalUpdated: 'Mise à jour : décembre 2026',
    legalIdentityTitle: 'Identité de l’Éditeur',
    legalIdentityItems: [
      {label: 'Éditeur', value: 'Bastelar — Proyecto Editorial y Herramientas Web (bastelar.com)'},
      {label: 'Ville / Pays', value: 'Madrid, Espagne'},
      {label: 'E-mail', value: 'contacto@bastelar.com'},
      {label: 'Sous-domaine', value: 'https://pokercue.bastelar.com'},
      {label: 'Activité', value: 'Outil éducatif de probabilités mathématiques (sans jeu d’argent)'},
    ],
    legalSections: [
      {
        heading: '1. Objet Éducatif',
        body: 'PokerCue est un simulateur mathématique gratuit sans paris ni transactions financières.',
      },
      {
        heading: '2. Propriété Intellectuelle',
        body: 'Les algorithmes, graphiques SVG et contenus rédactionnels appartiennent à Bastelar (bastelar.com).',
      },
      {
        heading: '3. Droit Applicable',
        body: 'Ces mentions sont régies par la loi espagnole (LSSI-CE) et le droit de l’Union européenne.',
      },
    ],

    contactTitle: 'Contactez Bastelar & PokerCue',
    contactIntro:
      'Pour toute question technique, suggestion mathématique ou demande RGPD, utilisez le formulaire ou écrivez directement à contacto@bastelar.com.',
    contactReasonsTitle: 'Sujets Pris en Charge',
    contactReasons: [
      'Support technique et compatibilité navigateur.',
      'Suggestions d’exercices et retours sur les calculs.',
      'Droits RGPD, gestion des cookies et mentions légales.',
    ],
    contactDirectEmailLabel: 'E-mail Direct',
    contactFormName: 'Nom',
    contactFormEmail: 'E-mail',
    contactFormTopic: 'Sujet',
    contactTopics: ['Support Technique', 'Suggestions & Mathématiques', 'Confidentialité & RGPD', 'Mentions Légales'],
    contactFormMessage: 'Message',
    contactFormSubmit: 'Envoyer par E-mail',
    contactFormSuccess: 'Votre client e-mail est prêt pour envoyer votre message à contacto@bastelar.com.',
    contactFormError: 'Veuillez saisir un nom, un e-mail valide et un message d’au moins 10 caractères.',
    contactCopyEmailBtn: 'Copier l’adresse',
    contactEmailCopied: 'contacto@bastelar.com copié',

    cmpTitle: 'Gestion des Cookies & Confidentialité (RGPD)',
    cmpBody:
      'PokerCue utilise un stockage local nécessaire et des cookies Google AdSense pour diffuser des annonces. Vous pouvez accepter, refuser ou personnaliser vos choix.',
    cmpAcceptAll: 'Tout Accepter',
    cmpRejectNonEssential: 'Refuser Non Essentiels',
    cmpConfigure: 'Configurer',
    cmpSavePreferences: 'Enregistrer',
    cmpNecessaryLabel: 'Stockage Strictement Nécessaire',
    cmpNecessaryDesc: 'Requis pour sauvegarder vos statistiques locales, la langue et votre consentement.',
    cmpAdvertisingLabel: 'Publicité (Google AdSense)',
    cmpAdvertisingDesc: 'Permet à Google et ses partenaires d’utiliser des cookies (dont DoubleClick) pour les annonces.',
    cmpPrivacyLinkText: 'Confidentialité',
    cmpCookiesLinkText: 'Politique de Cookies',
  },

  de: {
    navAbout: 'Über uns',
    footerPrivacy: 'Datenschutz',
    footerCookies: 'Cookie-Richtlinie',
    footerLegal: 'Impressum',
    footerContact: 'Kontakt',
    footerAbout: 'Über uns',
    footerCookieSettings: 'Cookie-Einstellungen',
    backToTool: 'Zurück zum Rechner',

    editorialOverviewHeading: 'Wie PokerCue Echte Wahrscheinlichkeiten & Multiway-Equity Berechnet',
    editorialOverviewP1:
      'PokerCue ist ein deterministischer Poker-Wahrscheinlichkeitstrainer für exakte Kombinatorik direkt im Browser. Alle Auswertungen und Monte-Carlo-Läufe erfolgen lokal ohne externe Server oder Echtgeldspiele.',
    editorialOverviewP2:
      'Im Gegensatz zu reinen Heads-up-Tabellen berücksichtigt PokerCue gleichzeitig 2 bis 9 aktive Spieler, bekannte tote Karten sowie Kartentausch und stellt diese direkt den Pot Odds gegenüber.',
    workedExampleHeading: 'Rechenbeispiel: Nut Flush Draw gegen 3 Spieler',
    workedExampleBody:
      'Sie halten A♥ K♥ auf dem Flop T♥ 7♥ 2♣ im 100-Chip-Pot gegen einen Einsatz von 35 Chips:',
    workedExampleBullets: [
      'Exakte Outs: 9 verbliebene Herzen von 47 unbekannten Karten ergeben 34,97 % bis zum River (gegenüber 36,0 % nach der 4er-Regel).',
      'Pot Odds: 35 Chips in einen Gesamtpot von 135 erfordern 25,93 % Equity.',
      'Entscheidung: Mit zwei lebenden Overcards liegt die Showdown-Equity bei ~44 %–48 % — ein klarer +EV-Call.',
    ],

    aboutTitle: 'Über PokerCue & Bastelar',
    aboutLead: 'Unabhängiges Web-Labor für mathematische Lernwerkzeuge aus Spanien.',
    aboutParagraphs: [
      'Bastelar (bastelar.com) mit Sitz in Madrid entwickelt schnelle, autarke Browser-Tools für Wahrscheinlichkeitsrechnung und Kombinatorik ohne Bezahlschranken.',
      'PokerCue ist ein rein pädagogisches Mathematik-Werkzeug ohne Glücksspiel, Einsätze oder Echtgeld-Transaktionen.',
      'Alle Berechnungen werden gegen exakte kombinatorische Referenzen (47/46 Restkarten, 5/6/7-Karten-Auswertung) geprüft und in 10 Sprachen gepflegt.',
    ],
    aboutPrinciplesTitle: 'Qualitätsprinzipien',
    aboutPrinciples: [
      '100 % deterministische Client-Berechnung in TypeScript.',
      'Rein analytisch-pädagogischer Zweck ohne Glücksspiel.',
      'Transparente Darstellung von Faustregeln und exakter Mathematik.',
    ],

    privacyTitle: 'Datenschutzerklärung',
    privacyUpdated: 'Stand: Dezember 2026',
    privacySections: [
      {
        heading: '1. Verantwortlicher & Lokale Verarbeitung',
        paragraphs: [
          'PokerCue (https://pokercue.bastelar.com), betrieben von Bastelar (bastelar.com, Madrid, Spanien), speichert Trainingsdaten ausschließlich lokal im localStorage Ihres Browsers. Kontakt: contacto@bastelar.com.',
        ],
      },
      {
        heading: '2. Google AdSense & Werbe-Cookies',
        paragraphs: [
          'Diese Website nutzt Google AdSense. Drittanbieter, einschließlich Google, verwenden Cookies (wie das DoubleClick-Cookie), um Anzeigen basierend auf vorherigen Besuchen auf dieser oder anderen Websites zu schalten.',
          'Durch die Verwendung von Werbe-Cookies können Google und seine Partner Nutzern Anzeigen basierend auf ihren Besuchen auf bastelar.com / pokercue.bastelar.com und anderen Websites anzeigen.',
          'Sie können personalisierte Werbung jederzeit über die Google-Anzeigeneinstellungen oder aboutads.info deaktivieren.',
        ],
      },
      {
        heading: '3. Affiliate-Links (Amazon Spanien)',
        paragraphs: [
          'Empfehlungen für Fachbücher und Trainingszubehör verlinken auf Amazon.es mit dem Tag tag=bastelar-21.',
        ],
      },
      {
        heading: '4. DSGVO-Rechte',
        paragraphs: [
          'Sie haben jederzeit das Recht auf Auskunft, Berichtigung, Löschung und Widerruf Ihrer Einwilligung über die Cookie-Einstellungen oder per E-Mail an contacto@bastelar.com.',
        ],
      },
    ],
    privacyAdSenseOptOutLabel: 'Personalisierte Werbung deaktivieren (adssettings.google.com)',
    privacyAboutAdsLabel: 'Drittanbieter-Cookies verwalten (aboutads.info)',

    cookiesTitle: 'Cookie-Richtlinie',
    cookiesUpdated: 'Stand: Dezember 2026',
    cookiesIntro:
      'PokerCue nutzt notwendigen lokalen Speicher für Trainingsdaten sowie – nach Ihrer DSGVO-Einwilligung – Werbe-Cookies von Google AdSense.',
    cookiesTableHeaders: ['Name / Anbieter', 'Kategorie', 'Zweck', 'Dauer'],
    cookiesRows: [
      ['pokercue_state_v1 (Bastelar)', 'Notwendig', 'Speichert Trainingsstatistik, Notizen und Spots lokal.', 'Dauerhaft'],
      ['pokercue_lang (Bastelar)', 'Notwendig', 'Speichert die gewählte Sprache.', 'Dauerhaft'],
      ['pokercue_consent_v1 (Bastelar)', 'Notwendig', 'Speichert Ihre DSGVO-Einwilligung.', '12 Monate'],
      ['IDE / __gads / __gpi (Google AdSense / DoubleClick)', 'Werbung', 'Anzeigenschaltung und Personalisierung nach Zustimmung.', 'Bis 13 Monate'],
      ['Amazon.es (tag=bastelar-21)', 'Affiliate', 'Zuordnung beim Klick auf Amazon.es-Links.', '24 Stunden'],
    ],
    cookiesManageTitle: 'Einwilligung Verwalten',
    cookiesManageBody: 'Sie können Ihre Cookie-Auswahl jederzeit anpassen oder widerrufen.',
    cookiesManageBtn: 'Cookie-Einstellungen Öffnen',

    legalTitle: 'Impressum / Rechtlicher Hinweis',
    legalUpdated: 'Stand: Dezember 2026',
    legalIdentityTitle: 'Betreiberangaben (LSSI-CE)',
    legalIdentityItems: [
      {label: 'Betreiber', value: 'Bastelar — Proyecto Editorial y Herramientas Web (bastelar.com)'},
      {label: 'Standort', value: 'Madrid, Spanien'},
      {label: 'Kontakt-E-Mail', value: 'contacto@bastelar.com'},
      {label: 'Domain', value: 'https://pokercue.bastelar.com'},
      {label: 'Zweck', value: 'Pädagogische Wahrscheinlichkeitssoftware (kein Glücksspiel)'},
    ],
    legalSections: [
      {
        heading: '1. Bildungszweck',
        body: 'Auf PokerCue finden keine Echtgeldwetten oder Glücksspiele statt.',
      },
      {
        heading: '2. Urheberrecht',
        body: 'Alle Algorithmen, SVG-Diagramme und Texte unterliegen dem Urheberrecht von Bastelar (bastelar.com).',
      },
      {
        heading: '3. Anwendbares Recht',
        body: 'Es gilt spanisches Recht (LSSI-CE) sowie EU-Recht.',
      },
    ],

    contactTitle: 'Kontakt zu Bastelar & PokerCue',
    contactIntro:
      'Fragen zu Berechnungen, Verbesserungsvorschläge oder DSGVO-Anfragen? Schreiben Sie uns direkt.',
    contactReasonsTitle: 'Kontaktgründe',
    contactReasons: [
      'Technischer Support und Browser-Kompatibilität.',
      'Vorschläge für Trainingsaufgaben und Leitfäden.',
      'Datenschutz-, DSGVO- und Rechtsanfragen.',
    ],
    contactDirectEmailLabel: 'Direkte E-Mail',
    contactFormName: 'Name',
    contactFormEmail: 'E-Mail-Adresse',
    contactFormTopic: 'Thema',
    contactTopics: ['Technischer Support', 'Vorschläge & Mathematik', 'Datenschutz & DSGVO', 'Rechtliches'],
    contactFormMessage: 'Nachricht',
    contactFormSubmit: 'Per E-Mail Senden',
    contactFormSuccess: 'Ihr E-Mail-Programm wurde für eine Nachricht an contacto@bastelar.com vorbereitet.',
    contactFormError: 'Bitte geben Sie Namen, gültige E-Mail und mindestens 10 Zeichen Nachricht ein.',
    contactCopyEmailBtn: 'Adresse Kopieren',
    contactEmailCopied: 'contacto@bastelar.com kopiert',

    cmpTitle: 'Datenschutz & Cookie-Einstellungen (DSGVO)',
    cmpBody:
      'PokerCue nutzt lokalen Speicher für Lernfortschritte sowie Google AdSense Cookies. Sie können alle akzeptieren, nicht notwendige ablehnen oder Einstellungen anpassen.',
    cmpAcceptAll: 'Alle Akzeptieren',
    cmpRejectNonEssential: 'Nur Notwendige',
    cmpConfigure: 'Anpassen',
    cmpSavePreferences: 'Speichern',
    cmpNecessaryLabel: 'Notwendiger Speicher',
    cmpNecessaryDesc: 'Erforderlich für lokale Statistiken, Sprache und Einwilligungsstatus.',
    cmpAdvertisingLabel: 'Werbung (Google AdSense)',
    cmpAdvertisingDesc: 'Ermöglicht Google und Partnern die Nutzung von Cookies (inkl. DoubleClick) für Anzeigen.',
    cmpPrivacyLinkText: 'Datenschutz',
    cmpCookiesLinkText: 'Cookies',
  },

  pt: {
    navAbout: 'Sobre nós',
    footerPrivacy: 'Privacidade',
    footerCookies: 'Política de Cookies',
    footerLegal: 'Aviso Legal',
    footerContact: 'Contato',
    footerAbout: 'Sobre nós',
    footerCookieSettings: 'Configurar Cookies',
    backToTool: 'Voltar à Ferramenta',

    editorialOverviewHeading: 'Como o PokerCue Calcula Probabilidades Reais e Equidade Multiway',
    editorialOverviewP1:
      'O PokerCue é um treinador educativo de probabilidades de pôquer e simulador determinista executado 100 % no navegador. Todas as avaliações de mãos e simulações ocorrem localmente sem servidores externos ou apostas reais.',
    editorialOverviewP2:
      'Ao contrário de tabelas estáticas restritas ao mano a mano, o PokerCue considera de 2 a 9 jogadores ativos, cartas mortas ou descartadas e pot odds para calibrar decisões matemáticas reais.',
    workedExampleHeading: 'Exemplo Prático: Nut Flush Draw contra 3 Jogadores',
    workedExampleBody:
      'Com Ás-Rei de Copas (A♥ K♥) em um flop T♥ 7♥ 2♣ num pote de 100 fichas enfrentando uma aposta de 35 fichas:',
    workedExampleBullets: [
      'Outs exatos: 9 copas restantes entre 47 cartas ocultas oferecem 34,97 % exato até o river (vs 36,0 % na regra do 4).',
      'Pot Odds: Pagar 35 num pote total de 135 exige 25,93 % de equidade para empatar no longo prazo.',
      'Decisão: Com duas overcards vivas, sua equidade multiway fica em ~44 %–48 %, tornando o call claramente +EV.',
    ],

    aboutTitle: 'Sobre o PokerCue & Bastelar',
    aboutLead: 'Estúdio independente de ferramentas matemáticas educativas com sede na Espanha.',
    aboutParagraphs: [
      'A Bastelar (bastelar.com), sediada em Madri, Espanha, cria utilitários web rápidos e autônomos para ensino de probabilidade e combinatória sem assinaturas.',
      'O PokerCue é estritamente uma ferramenta educacional e analítica, sem apostas, depósitos ou jogos com dinheiro real.',
      'Cada modelo é validado contra combinatória exata (47/46 cartas restantes) e mantido em 10 idiomas.',
    ],
    aboutPrinciplesTitle: 'Princípios Editoriais',
    aboutPrinciples: [
      'Cálculos deterministas 100 % no navegador em TypeScript.',
      'Foco exclusivamente educativo, sem apostas reais.',
      'Transparência entre atalhos mentais e porcentagens exatas.',
    ],

    privacyTitle: 'Política de Privacidade',
    privacyUpdated: 'Última atualização: dezembro de 2026',
    privacySections: [
      {
        heading: '1. Controlador de Dados e Armazenamento Local',
        paragraphs: [
          'O PokerCue (https://pokercue.bastelar.com), projeto da Bastelar (bastelar.com, Madri, Espanha), armazena suas estatísticas e notas apenas no localStorage do seu navegador. Contato RGPD: contacto@bastelar.com.',
        ],
      },
      {
        heading: '2. Google AdSense e Cookies de Publicidade',
        paragraphs: [
          'Este site utiliza o Google AdSense. Fornecedores terceiros, incluindo o Google, utilizam cookies (como o cookie DoubleClick) para exibir anúncios com base nas visitas anteriores do usuário a este site ou a outros sites na Internet.',
          'O uso de cookies de publicidade pelo Google permite que ele e seus parceiros exibam anúncios com base nas visitas dos usuários a bastelar.com / pokercue.bastelar.com e/ou outros sites.',
          'Você pode desativar a publicidade personalizada a qualquer momento através das Configurações de Anúncios do Google ou em aboutads.info.',
        ],
      },
      {
        heading: '3. Links de Afiliado (Amazon Espanha)',
        paragraphs: [
          'As recomendações de estudo apontam para a Amazon.es com o identificador tag=bastelar-21.',
        ],
      },
      {
        heading: '4. Direitos de Privacidade (RGPD)',
        paragraphs: [
          'Você pode exercer direitos de acesso, retificação, exclusão e oposição escrevendo para contacto@bastelar.com ou gerenciando o consentimento de cookies.',
        ],
      },
    ],
    privacyAdSenseOptOutLabel: 'Desativar anúncios personalizados em adssettings.google.com',
    privacyAboutAdsLabel: 'Gerenciar cookies de terceiros em aboutads.info',

    cookiesTitle: 'Política de Cookies',
    cookiesUpdated: 'Última atualização: dezembro de 2026',
    cookiesIntro:
      'O PokerCue usa armazenamento local essencial para suas estatísticas e, mediante consentimento no EEE/UE, cookies publicitários do Google AdSense.',
    cookiesTableHeaders: ['Nome / Provedor', 'Categoria', 'Finalidade', 'Duração'],
    cookiesRows: [
      ['pokercue_state_v1 (Bastelar)', 'Necessário', 'Salva estatísticas, notas e simulações localmente.', 'Persistente'],
      ['pokercue_lang (Bastelar)', 'Necessário', 'Lembra o idioma escolhido.', 'Persistente'],
      ['pokercue_consent_v1 (Bastelar)', 'Necessário', 'Registra sua escolha de consentimento RGPD.', '12 meses'],
      ['IDE / __gads / __gpi (Google AdSense / DoubleClick)', 'Publicidade', 'Exibição e personalização de anúncios quando aceito.', 'Até 13 meses'],
      ['Amazon.es (tag=bastelar-21)', 'Afiliado', 'Atribuição ao clicar em links da Amazon.es.', '24 horas'],
    ],
    cookiesManageTitle: 'Gerenciar Preferências',
    cookiesManageBody: 'Altere ou revogue seu consentimento de cookies a qualquer momento.',
    cookiesManageBtn: 'Abrir Preferências de Cookies',

    legalTitle: 'Aviso Legal',
    legalUpdated: 'Última atualização: dezembro de 2026',
    legalIdentityTitle: 'Identidade do Responsável',
    legalIdentityItems: [
      {label: 'Titular', value: 'Bastelar — Proyecto Editorial y Herramientas Web (bastelar.com)'},
      {label: 'Cidade / País', value: 'Madri, Espanha'},
      {label: 'E-mail', value: 'contacto@bastelar.com'},
      {label: 'Domínio', value: 'https://pokercue.bastelar.com'},
      {label: 'Atividade', value: 'Software educativo de probabilidade matemática (sem apostas)'},
    ],
    legalSections: [
      {
        heading: '1. Finalidade Educativa',
        body: 'O PokerCue não oferece apostas com dinheiro real nem jogos de azar.',
      },
      {
        heading: '2. Propriedade Intelectual',
        body: 'Código-fonte, algoritmos e textos pertencem à Bastelar (bastelar.com).',
      },
      {
        heading: '3. Legislação Aplicável',
        body: 'Regido pela lei espanhola (LSSI-CE) e normas da União Europeia.',
      },
    ],

    contactTitle: 'Contato — Bastelar & PokerCue',
    contactIntro:
      'Dúvidas técnicas, sugestões ou solicitações de privacidade (RGPD)? Utilize o formulário ou escreva para contacto@bastelar.com.',
    contactReasonsTitle: 'Motivos de Contato',
    contactReasons: [
      'Suporte técnico e compatibilidade de navegadores.',
      'Sugestões de cenários e melhorias matemáticas.',
      'Direitos de privacidade (RGPD) e questões legais.',
    ],
    contactDirectEmailLabel: 'E-mail Direto',
    contactFormName: 'Nome',
    contactFormEmail: 'E-mail',
    contactFormTopic: 'Assunto',
    contactTopics: ['Suporte Técnico', 'Sugestões e Matemática', 'Privacidade e RGPD', 'Aviso Legal'],
    contactFormMessage: 'Mensagem',
    contactFormSubmit: 'Enviar por E-mail',
    contactFormSuccess: 'Seu cliente de e-mail foi preparado para enviar a mensagem para contacto@bastelar.com.',
    contactFormError: 'Preencha seu nome, um e-mail válido e uma mensagem com pelo menos 10 caracteres.',
    contactCopyEmailBtn: 'Copiar E-mail',
    contactEmailCopied: 'contacto@bastelar.com copiado',

    cmpTitle: 'Privacidade e Cookies (RGPD)',
    cmpBody:
      'O PokerCue usa armazenamento local essencial para salvar seu progresso e cookies do Google AdSense para anúncios. Você pode aceitar, rejeitar os não essenciais ou configurar.',
    cmpAcceptAll: 'Aceitar Tudo',
    cmpRejectNonEssential: 'Rejeitar Não Essenciais',
    cmpConfigure: 'Configurar',
    cmpSavePreferences: 'Salvar Preferências',
    cmpNecessaryLabel: 'Armazenamento Necessário',
    cmpNecessaryDesc: 'Essencial para estatísticas locais, idioma e registro do consentimento.',
    cmpAdvertisingLabel: 'Publicidade (Google AdSense)',
    cmpAdvertisingDesc: 'Permite ao Google e parceiros usar cookies (incluindo DoubleClick) para anúncios.',
    cmpPrivacyLinkText: 'Privacidade',
    cmpCookiesLinkText: 'Política de Cookies',
  },
};
