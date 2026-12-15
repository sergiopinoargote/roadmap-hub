import type { Locale } from './i18n';

const en = {
  'nav.main': 'Main',
  'nav.language': 'Language',
  'nav.roadmaps': 'Roadmaps',
  'nav.getStarted': 'Get started',
  'nav.bestPractices': 'Best practices',
  'nav.questions': 'Questions',
  'nav.contribute': 'Contribute',
  'nav.skip': 'Skip to content',
  'theme.dark': 'Dark theme',
  'theme.light': 'Light theme',
  'footer.line':
    'Roadmap Hub is open to contributions. Every topic is a Markdown file.',
  'footer.link': 'How to add a topic',
  'footer.madeBy': 'Created by {name}',
  'footer.legal': 'Legal',
  'legal.privacy.nav': 'Privacy',
  'legal.terms.nav': 'Terms',
  'legal.cookies.nav': 'Cookies',
  'site.description':
    'Learning roadmaps, best practices and practice questions for developers.',
  'cat.web': 'Web',
  'cat.infrastructure': 'Infrastructure',
  'cat.data-ai': 'Data and AI',
  'cat.mobile': 'Mobile',
  'cat.security': 'Security',
  'cat.foundations': 'Foundations',
  'type.article': 'article',
  'type.video': 'video',
  'type.docs': 'docs',
  'type.course': 'course',
  'type.book': 'book',
  'card.topics': '{n} topics',

  'home.title': 'Know what to learn next.',
  'home.lead':
    "Step-by-step roadmaps for frontend, backend, DevOps, AI and more. Click a step, read the short explanation, follow the best links, and mark what you've finished.",
  'home.browse': 'Browse roadmaps',
  'home.findPath': 'Find your path',
  'home.routeLabel':
    'A route through six roadmaps: Frontend, JavaScript, React, Backend, DevOps, Cloud',
  'home.popular': 'Popular roadmaps',
  'home.soon': 'Roadmaps are on their way. Check back soon.',
  'home.seeAll': 'See all roadmaps',
  'home.everything': 'Everything you need to keep moving',
  'home.path1.title': 'Browse roadmaps',
  'home.path1.text':
    'Pick a topic area and click any step to read a short explanation and good resources.',
  'home.path2.title': 'Find your path',
  'home.path2.text':
    'Answer three questions and get an ordered list of roadmaps to start with.',
  'home.path3.title': 'Learn best practices',
  'home.path3.text':
    'Short guides on habits that make code easier to run, read and change.',
  'home.path4.title': 'Test yourself',
  'home.path4.text':
    'Ten questions per roadmap, with an explanation for every answer.',
  'home.community': 'Built by the community',
  'home.communityText':
    'Each topic is one Markdown file. Fix a link, sharpen an explanation or add a missing step with a small pull request.',
  'home.addTopic': 'Add a topic',

  'roadmaps.title': 'Roadmaps',
  'roadmaps.meta': 'Browse every learning roadmap and filter by area.',
  'roadmaps.intro':
    'Pick an area, then click any step to read a short explanation and follow the best resources.',
  'roadmaps.search': 'Search roadmaps',
  'roadmaps.filter': 'Filter by area',
  'roadmaps.all': 'All',
  'roadmaps.status': '{shown} of {total} roadmaps',
  'roadmaps.empty':
    'No roadmaps match that search. Clear the search or pick another area.',

  'roadmap.all': 'All roadmaps',
  'roadmap.heading': '{title} roadmap',
  'roadmap.count': '{n} topics. Click a step to read about it.',
  'roadmap.test': 'Test your knowledge',
  'roadmap.progress': '{done} of {total} topics done ({percent}%)',
  'roadmap.progressStart': '0 of {total} topics done',
  'roadmap.doneLabel': '(done)',
  'roadmap.resources': 'Resources',
  'roadmap.close': 'Close',
  'roadmap.closeLabel': 'Close topic',
  'roadmap.markDone': 'Mark as done',
  'roadmap.undo': 'Done. Click to undo',

  'start.title': 'Get started',
  'start.meta':
    'Answer three questions and get a recommended order of roadmaps.',
  'start.heading': 'Find your path',
  'start.intro':
    "Three quick questions. You'll get up to four roadmaps in a sensible order.",
  'start.goal.q': 'What do you want to do?',
  'start.goal.web': 'Build websites and web apps',
  'start.goal.data-ai': 'Work with data and AI',
  'start.goal.infra': 'Deploy and run software',
  'start.goal.mobile': 'Build mobile apps',
  'start.goal.security': 'Keep systems secure',
  'start.level.q': 'How much have you coded?',
  'start.level.new': 'Little or none',
  'start.level.some': 'I have built a few small things',
  'start.level.experienced': 'I work as a developer',
  'start.interest.q': 'What do you enjoy most?',
  'start.interest.ui': 'Visual and interactive things',
  'start.interest.apis': 'Logic, servers and APIs',
  'start.interest.automation': 'Automating and tooling',
  'start.interest.data': 'Working with data',
  'start.count': 'Question {n} of {total}',
  'start.back': 'Back',
  'start.next': 'Next',
  'start.show': 'Show my path',
  'start.result': 'Your path',
  'start.restart': 'Start over',
  'start.noscript': 'This quiz needs JavaScript.',
  'start.browseAll': 'Browse all roadmaps',

  'questions.title': 'Questions',
  'questions.meta':
    'Practice questions for every roadmap, with an explanation for each answer.',
  'questions.heading': 'Test your knowledge',
  'questions.intro':
    'Pick a roadmap and answer its questions. Every answer comes with an explanation, and you get links back to the topics you missed.',
  'questions.count': '{n} questions',
  'questions.none': 'No question sets yet.',
  'questions.add': 'Add one',

  'quiz.all': 'All questions',
  'quiz.heading': '{name} questions',
  'quiz.meta': 'Practice questions for the {name} roadmap.',
  'quiz.noscript': 'This quiz needs JavaScript.',
  'quiz.question': 'Question {n} of {total}',
  'quiz.check': 'Check answer',
  'quiz.pick': 'Pick an answer first.',
  'quiz.correct': 'Correct.',
  'quiz.miss': 'Not quite. The answer is "{answer}".',
  'quiz.next': 'Next question',
  'quiz.results': 'See results',
  'quiz.score': 'You got {correct} of {total}.',
  'quiz.review': 'Review these topics:',
  'quiz.noReview': 'No topics to review. Nice work.',
  'quiz.retry': 'Try again',

  'practices.title': 'Best practices',
  'practices.meta':
    'Short guides on habits that make software easier to run, read and change.',
  'practices.intro':
    "Short guides with concrete do and don't examples. Each one takes about five minutes to read.",
  'practices.all': 'All best practices',
  'practices.toc': 'On this page',

  'contrib.title': 'Contribute',
  'contrib.meta': 'How to add or improve a topic on Roadmap Hub.',
  'topic.reinforce': 'Reinforce with these links',
  'topic.reinforceIntro':
    'Read or watch these after the lesson to practise and go deeper.',
  'topic.openLesson': 'Open the full lesson',
  'topic.prev': 'Previous',
  'topic.next': 'Next',
  'topic.backTo': 'Back to {title}',
  'topic.step': 'Topic {n} of {total}',
  'map.title': 'Map',
  'map.hint':
    'Click a topic to open its lesson. Scroll sideways on small screens.',
  'map.region': 'Map of {title}',
  'list.title': 'Step by step',
} as const;

export type UiKey = keyof typeof en;

const es: Record<UiKey, string> = {
  'nav.main': 'Principal',
  'nav.language': 'Idioma',
  'nav.roadmaps': 'Roadmaps',
  'nav.getStarted': 'Empezar',
  'nav.bestPractices': 'Buenas prácticas',
  'nav.questions': 'Preguntas',
  'nav.contribute': 'Contribuir',
  'nav.skip': 'Saltar al contenido',
  'theme.dark': 'Tema oscuro',
  'theme.light': 'Tema claro',
  'footer.line':
    'Roadmap Hub está abierto a contribuciones. Cada tema es un archivo Markdown.',
  'footer.link': 'Cómo añadir un tema',
  'footer.madeBy': 'Creado por {name}',
  'footer.legal': 'Legal',
  'legal.privacy.nav': 'Privacidad',
  'legal.terms.nav': 'Términos',
  'legal.cookies.nav': 'Cookies',
  'site.description':
    'Roadmaps de aprendizaje, buenas prácticas y preguntas de práctica para desarrolladores.',
  'cat.web': 'Web',
  'cat.infrastructure': 'Infraestructura',
  'cat.data-ai': 'Datos e IA',
  'cat.mobile': 'Móvil',
  'cat.security': 'Seguridad',
  'cat.foundations': 'Fundamentos',
  'type.article': 'artículo',
  'type.video': 'vídeo',
  'type.docs': 'documentación',
  'type.course': 'curso',
  'type.book': 'libro',
  'card.topics': '{n} temas',

  'home.title': 'Sabe qué aprender después.',
  'home.lead':
    'Roadmaps paso a paso para frontend, backend, DevOps, IA y más. Haz clic en un paso, lee la explicación breve, sigue los mejores enlaces y marca lo que ya terminaste.',
  'home.browse': 'Ver roadmaps',
  'home.findPath': 'Encuentra tu ruta',
  'home.routeLabel':
    'Una ruta por seis roadmaps: Frontend, JavaScript, React, Backend, DevOps, Cloud',
  'home.popular': 'Roadmaps populares',
  'home.soon': 'Los roadmaps están en camino. Vuelve pronto.',
  'home.seeAll': 'Ver todos los roadmaps',
  'home.everything': 'Todo lo que necesitas para seguir avanzando',
  'home.path1.title': 'Explora los roadmaps',
  'home.path1.text':
    'Elige un área y haz clic en cualquier paso para leer una explicación breve y buenos recursos.',
  'home.path2.title': 'Encuentra tu ruta',
  'home.path2.text':
    'Responde tres preguntas y recibe una lista ordenada de roadmaps para empezar.',
  'home.path3.title': 'Aprende buenas prácticas',
  'home.path3.text':
    'Guías breves sobre hábitos que hacen el código más fácil de ejecutar, leer y cambiar.',
  'home.path4.title': 'Ponte a prueba',
  'home.path4.text':
    'Diez preguntas por roadmap, con una explicación para cada respuesta.',
  'home.community': 'Hecho por la comunidad',
  'home.communityText':
    'Cada tema es un archivo Markdown. Corrige un enlace, mejora una explicación o añade un paso que falte con un pequeño pull request.',
  'home.addTopic': 'Añadir un tema',

  'roadmaps.title': 'Roadmaps',
  'roadmaps.meta':
    'Explora todos los roadmaps de aprendizaje y filtra por área.',
  'roadmaps.intro':
    'Elige un área y haz clic en cualquier paso para leer una explicación breve y seguir los mejores recursos.',
  'roadmaps.search': 'Buscar roadmaps',
  'roadmaps.filter': 'Filtrar por área',
  'roadmaps.all': 'Todos',
  'roadmaps.status': '{shown} de {total} roadmaps',
  'roadmaps.empty':
    'Ningún roadmap coincide con la búsqueda. Borra la búsqueda o elige otra área.',

  'roadmap.all': 'Todos los roadmaps',
  'roadmap.heading': 'Roadmap de {title}',
  'roadmap.count': '{n} temas. Haz clic en un paso para leer sobre él.',
  'roadmap.test': 'Pon a prueba tus conocimientos',
  'roadmap.progress': '{done} de {total} temas completados ({percent}%)',
  'roadmap.progressStart': '0 de {total} temas completados',
  'roadmap.doneLabel': '(completado)',
  'roadmap.resources': 'Recursos',
  'roadmap.close': 'Cerrar',
  'roadmap.closeLabel': 'Cerrar tema',
  'roadmap.markDone': 'Marcar como completado',
  'roadmap.undo': 'Completado. Haz clic para deshacer',

  'start.title': 'Empezar',
  'start.meta':
    'Responde tres preguntas y recibe un orden recomendado de roadmaps.',
  'start.heading': 'Encuentra tu ruta',
  'start.intro':
    'Tres preguntas rápidas. Recibirás hasta cuatro roadmaps en un orden sensato.',
  'start.goal.q': '¿Qué quieres hacer?',
  'start.goal.web': 'Crear sitios y aplicaciones web',
  'start.goal.data-ai': 'Trabajar con datos e IA',
  'start.goal.infra': 'Desplegar y operar software',
  'start.goal.mobile': 'Crear aplicaciones móviles',
  'start.goal.security': 'Mantener los sistemas seguros',
  'start.level.q': '¿Cuánto has programado?',
  'start.level.new': 'Poco o nada',
  'start.level.some': 'He hecho algunas cosas pequeñas',
  'start.level.experienced': 'Trabajo como desarrollador',
  'start.interest.q': '¿Qué es lo que más disfrutas?',
  'start.interest.ui': 'Lo visual y lo interactivo',
  'start.interest.apis': 'La lógica, los servidores y las APIs',
  'start.interest.automation': 'Automatizar y las herramientas',
  'start.interest.data': 'Trabajar con datos',
  'start.count': 'Pregunta {n} de {total}',
  'start.back': 'Atrás',
  'start.next': 'Siguiente',
  'start.show': 'Ver mi ruta',
  'start.result': 'Tu ruta',
  'start.restart': 'Empezar de nuevo',
  'start.noscript': 'Este cuestionario necesita JavaScript.',
  'start.browseAll': 'Ver todos los roadmaps',

  'questions.title': 'Preguntas',
  'questions.meta':
    'Preguntas de práctica para cada roadmap, con una explicación para cada respuesta.',
  'questions.heading': 'Pon a prueba tus conocimientos',
  'questions.intro':
    'Elige un roadmap y responde sus preguntas. Cada respuesta incluye una explicación y recibes enlaces a los temas que fallaste.',
  'questions.count': '{n} preguntas',
  'questions.none': 'Todavía no hay conjuntos de preguntas.',
  'questions.add': 'Añade uno',

  'quiz.all': 'Todas las preguntas',
  'quiz.heading': 'Preguntas de {name}',
  'quiz.meta': 'Preguntas de práctica para el roadmap de {name}.',
  'quiz.noscript': 'Este cuestionario necesita JavaScript.',
  'quiz.question': 'Pregunta {n} de {total}',
  'quiz.check': 'Comprobar respuesta',
  'quiz.pick': 'Elige primero una respuesta.',
  'quiz.correct': 'Correcto.',
  'quiz.miss': 'No exactamente. La respuesta es "{answer}".',
  'quiz.next': 'Siguiente pregunta',
  'quiz.results': 'Ver resultados',
  'quiz.score': 'Acertaste {correct} de {total}.',
  'quiz.review': 'Repasa estos temas:',
  'quiz.noReview': 'No hay temas que repasar. ¡Buen trabajo!',
  'quiz.retry': 'Intentar de nuevo',

  'practices.title': 'Buenas prácticas',
  'practices.meta':
    'Guías breves sobre hábitos que hacen el software más fácil de ejecutar, leer y cambiar.',
  'practices.intro':
    'Guías breves con ejemplos concretos de qué hacer y qué evitar. Cada una se lee en unos cinco minutos.',
  'practices.all': 'Todas las buenas prácticas',
  'practices.toc': 'En esta página',

  'contrib.title': 'Contribuir',
  'contrib.meta': 'Cómo añadir o mejorar un tema en Roadmap Hub.',
  'topic.reinforce': 'Refuerza con estos enlaces',
  'topic.reinforceIntro':
    'Lee o mira esto después de la lección para practicar y profundizar.',
  'topic.openLesson': 'Abrir la lección completa',
  'topic.prev': 'Anterior',
  'topic.next': 'Siguiente',
  'topic.backTo': 'Volver a {title}',
  'topic.step': 'Tema {n} de {total}',
  'map.title': 'Mapa',
  'map.hint':
    'Haz clic en un tema para abrir su lección. En pantallas pequeñas, desplázate hacia los lados.',
  'map.region': 'Mapa de {title}',
  'list.title': 'Paso a paso',
};

const it: Record<UiKey, string> = {
  'nav.main': 'Principale',
  'nav.language': 'Lingua',
  'nav.roadmaps': 'Roadmap',
  'nav.getStarted': 'Inizia',
  'nav.bestPractices': 'Buone pratiche',
  'nav.questions': 'Domande',
  'nav.contribute': 'Contribuisci',
  'nav.skip': 'Vai al contenuto',
  'theme.dark': 'Tema scuro',
  'theme.light': 'Tema chiaro',
  'footer.line':
    'Roadmap Hub è aperto ai contributi. Ogni argomento è un file Markdown.',
  'footer.link': 'Come aggiungere un argomento',
  'footer.madeBy': 'Creato da {name}',
  'footer.legal': 'Note legali',
  'legal.privacy.nav': 'Privacy',
  'legal.terms.nav': 'Termini',
  'legal.cookies.nav': 'Cookie',
  'site.description':
    'Roadmap di apprendimento, buone pratiche e domande di esercizio per sviluppatori.',
  'cat.web': 'Web',
  'cat.infrastructure': 'Infrastruttura',
  'cat.data-ai': 'Dati e IA',
  'cat.mobile': 'Mobile',
  'cat.security': 'Sicurezza',
  'cat.foundations': 'Fondamenti',
  'type.article': 'articolo',
  'type.video': 'video',
  'type.docs': 'documentazione',
  'type.course': 'corso',
  'type.book': 'libro',
  'card.topics': '{n} argomenti',

  'home.title': 'Sai cosa imparare dopo.',
  'home.lead':
    'Roadmap passo dopo passo per frontend, backend, DevOps, IA e altro. Clicca su un passo, leggi la breve spiegazione, segui i link migliori e segna ciò che hai finito.',
  'home.browse': 'Sfoglia le roadmap',
  'home.findPath': 'Trova il tuo percorso',
  'home.routeLabel':
    'Un percorso attraverso sei roadmap: Frontend, JavaScript, React, Backend, DevOps, Cloud',
  'home.popular': 'Roadmap popolari',
  'home.soon': 'Le roadmap stanno arrivando. Torna presto.',
  'home.seeAll': 'Vedi tutte le roadmap',
  'home.everything': 'Tutto ciò che serve per andare avanti',
  'home.path1.title': 'Sfoglia le roadmap',
  'home.path1.text':
    'Scegli un’area e clicca su un passo qualsiasi per leggere una breve spiegazione e risorse utili.',
  'home.path2.title': 'Trova il tuo percorso',
  'home.path2.text':
    'Rispondi a tre domande e ricevi un elenco ordinato di roadmap da cui iniziare.',
  'home.path3.title': 'Impara le buone pratiche',
  'home.path3.text':
    'Guide brevi sulle abitudini che rendono il codice più facile da eseguire, leggere e modificare.',
  'home.path4.title': 'Mettiti alla prova',
  'home.path4.text':
    'Dieci domande per ogni roadmap, con una spiegazione per ogni risposta.',
  'home.community': 'Creato dalla community',
  'home.communityText':
    'Ogni argomento è un file Markdown. Correggi un link, migliora una spiegazione o aggiungi un passo mancante con una piccola pull request.',
  'home.addTopic': 'Aggiungi un argomento',

  'roadmaps.title': 'Roadmap',
  'roadmaps.meta':
    'Sfoglia tutte le roadmap di apprendimento e filtra per area.',
  'roadmaps.intro':
    'Scegli un’area, poi clicca su un passo qualsiasi per leggere una breve spiegazione e seguire le risorse migliori.',
  'roadmaps.search': 'Cerca roadmap',
  'roadmaps.filter': 'Filtra per area',
  'roadmaps.all': 'Tutte',
  'roadmaps.status': '{shown} di {total} roadmap',
  'roadmaps.empty':
    'Nessuna roadmap corrisponde alla ricerca. Cancella la ricerca o scegli un’altra area.',

  'roadmap.all': 'Tutte le roadmap',
  'roadmap.heading': 'Roadmap di {title}',
  'roadmap.count': '{n} argomenti. Clicca su un passo per leggerne.',
  'roadmap.test': 'Metti alla prova le tue conoscenze',
  'roadmap.progress': '{done} di {total} argomenti completati ({percent}%)',
  'roadmap.progressStart': '0 di {total} argomenti completati',
  'roadmap.doneLabel': '(completato)',
  'roadmap.resources': 'Risorse',
  'roadmap.close': 'Chiudi',
  'roadmap.closeLabel': 'Chiudi argomento',
  'roadmap.markDone': 'Segna come completato',
  'roadmap.undo': 'Completato. Clicca per annullare',

  'start.title': 'Inizia',
  'start.meta':
    'Rispondi a tre domande e ricevi un ordine consigliato di roadmap.',
  'start.heading': 'Trova il tuo percorso',
  'start.intro':
    'Tre domande veloci. Riceverai fino a quattro roadmap in un ordine sensato.',
  'start.goal.q': 'Cosa vuoi fare?',
  'start.goal.web': 'Creare siti e applicazioni web',
  'start.goal.data-ai': 'Lavorare con dati e IA',
  'start.goal.infra': 'Distribuire ed eseguire software',
  'start.goal.mobile': 'Creare app mobile',
  'start.goal.security': 'Mantenere i sistemi sicuri',
  'start.level.q': 'Quanto hai programmato?',
  'start.level.new': 'Poco o niente',
  'start.level.some': 'Ho creato qualche piccola cosa',
  'start.level.experienced': 'Lavoro come sviluppatore',
  'start.interest.q': 'Cosa ti piace di più?',
  'start.interest.ui': 'Le cose visive e interattive',
  'start.interest.apis': 'La logica, i server e le API',
  'start.interest.automation': 'Automatizzare e gli strumenti',
  'start.interest.data': 'Lavorare con i dati',
  'start.count': 'Domanda {n} di {total}',
  'start.back': 'Indietro',
  'start.next': 'Avanti',
  'start.show': 'Mostra il mio percorso',
  'start.result': 'Il tuo percorso',
  'start.restart': 'Ricomincia',
  'start.noscript': 'Questo questionario richiede JavaScript.',
  'start.browseAll': 'Sfoglia tutte le roadmap',

  'questions.title': 'Domande',
  'questions.meta':
    'Domande di esercizio per ogni roadmap, con una spiegazione per ogni risposta.',
  'questions.heading': 'Metti alla prova le tue conoscenze',
  'questions.intro':
    'Scegli una roadmap e rispondi alle sue domande. Ogni risposta ha una spiegazione e ricevi i link agli argomenti che hai sbagliato.',
  'questions.count': '{n} domande',
  'questions.none': 'Non ci sono ancora serie di domande.',
  'questions.add': 'Aggiungine una',

  'quiz.all': 'Tutte le domande',
  'quiz.heading': 'Domande su {name}',
  'quiz.meta': 'Domande di esercizio per la roadmap di {name}.',
  'quiz.noscript': 'Questo questionario richiede JavaScript.',
  'quiz.question': 'Domanda {n} di {total}',
  'quiz.check': 'Verifica la risposta',
  'quiz.pick': 'Scegli prima una risposta.',
  'quiz.correct': 'Corretto.',
  'quiz.miss': 'Non proprio. La risposta è "{answer}".',
  'quiz.next': 'Domanda successiva',
  'quiz.results': 'Vedi i risultati',
  'quiz.score': 'Hai risposto bene a {correct} su {total}.',
  'quiz.review': 'Ripassa questi argomenti:',
  'quiz.noReview': 'Nessun argomento da ripassare. Ottimo lavoro!',
  'quiz.retry': 'Riprova',

  'practices.title': 'Buone pratiche',
  'practices.meta':
    'Guide brevi sulle abitudini che rendono il software più facile da eseguire, leggere e modificare.',
  'practices.intro':
    'Guide brevi con esempi concreti di cosa fare e cosa evitare. Ognuna si legge in circa cinque minuti.',
  'practices.all': 'Tutte le buone pratiche',
  'practices.toc': 'In questa pagina',

  'contrib.title': 'Contribuisci',
  'contrib.meta': 'Come aggiungere o migliorare un argomento su Roadmap Hub.',
  'topic.reinforce': 'Rafforza con questi link',
  'topic.reinforceIntro':
    'Leggi o guarda questi contenuti dopo la lezione per esercitarti e approfondire.',
  'topic.openLesson': 'Apri la lezione completa',
  'topic.prev': 'Precedente',
  'topic.next': 'Successivo',
  'topic.backTo': 'Torna a {title}',
  'topic.step': 'Argomento {n} di {total}',
  'map.title': 'Mappa',
  'map.hint':
    'Clicca un argomento per aprire la sua lezione. Sugli schermi piccoli scorri di lato.',
  'map.region': 'Mappa di {title}',
  'list.title': 'Passo dopo passo',
};

export const ui: Record<Locale, Record<UiKey, string>> = { en, es, it };

export function t(
  locale: Locale,
  key: UiKey,
  vars: Record<string, string | number> = {},
): string {
  const template = ui[locale][key] ?? en[key];
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in vars ? String(vars[name]) : match,
  );
}
