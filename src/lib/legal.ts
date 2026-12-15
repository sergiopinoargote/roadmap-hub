import type { Locale } from './i18n';

export const legalDocs = ['privacy', 'terms', 'cookies'] as const;
export type LegalDoc = (typeof legalDocs)[number];

export interface LegalText {
  title: string;
  meta: string;
  updatedLabel: string;
  sections: { h: string; p: string[] }[];
}

const contact = 'https://github.com/sergiopinoargote';

export const legal: Record<Locale, Record<LegalDoc, LegalText>> = {
  en: {
    privacy: {
      title: 'Privacy policy',
      meta: 'What Roadmap Hub does and does not do with your data.',
      updatedLabel: 'Last updated',
      sections: [
        {
          h: 'In short',
          p: [
            'Roadmap Hub has no accounts, no ads and no analytics. It does not collect, sell or share personal data.',
          ],
        },
        {
          h: 'Who is responsible',
          p: [
            `Roadmap Hub is made and run by Sergio Pinoargote (SP). You can reach me through ${contact}.`,
          ],
        },
        {
          h: 'What stays in your browser',
          p: [
            'The site saves three kinds of small settings in your own browser (local storage): your theme (light or dark), your language, and which topics you marked as done. They never leave your device and we cannot see them.',
            'You can delete them at any time by clearing the site data in your browser.',
          ],
        },
        {
          h: 'What the server sees',
          p: [
            'Like any website, the hosting provider may keep standard technical logs (IP address, date, page requested, browser type) for security and operation. I do not use them to identify or track you.',
            'Fonts and scripts are served from this site, so your browser does not contact third parties just by reading a page.',
          ],
        },
        {
          h: 'Links to other sites',
          p: [
            'Topics link to external sites such as documentation and courses. Those sites have their own privacy practices, which this policy does not cover.',
          ],
        },
        {
          h: 'Your rights',
          p: [
            'Because the site does not process personal data about you, there is nothing to access, correct or delete on our side. If you still have a question or a request under data protection law such as the GDPR, write to me and I will answer.',
          ],
        },
        {
          h: 'Changes',
          p: [
            'If this changes, for example if analytics are added, this page will be updated first and the date above will change.',
          ],
        },
      ],
    },
    terms: {
      title: 'Terms of use',
      meta: 'The rules for using Roadmap Hub and its content.',
      updatedLabel: 'Last updated',
      sections: [
        {
          h: 'Using the site',
          p: [
            'Roadmap Hub is a free educational guide. You may read it, share links to it and use it to plan your learning.',
          ],
        },
        {
          h: 'No guarantees',
          p: [
            'The content is provided as is. I try to keep it accurate and current, but technology changes fast and it may contain mistakes. It is not professional, legal, financial or career advice. Check official sources before relying on it.',
          ],
        },
        {
          h: 'Translations',
          p: [
            'The Spanish and Italian texts were written with the help of AI. If a translation and the English text differ, the English text applies.',
          ],
        },
        {
          h: 'Licences',
          p: [
            'The source code is released under the MIT licence. The written content (topics, questions and guides) is released under Creative Commons Attribution 4.0 (CC BY 4.0): you may copy and adapt it if you credit Sergio Pinoargote (SP) and link back. The full texts are in the LICENSE file of the project.',
            'Product and company names mentioned belong to their owners.',
          ],
        },
        {
          h: 'External links',
          p: [
            'I am not responsible for the content or availability of external sites that topics link to.',
          ],
        },
        {
          h: 'Contributions',
          p: [
            'If you contribute a topic or a fix, you confirm that it is your own work and agree that it is published under the same licences as the rest of the project.',
          ],
        },
        {
          h: 'Acceptable use',
          p: [
            'Please do not try to disrupt the site, attack it or use it to harm others. To report a security problem, follow the steps in the SECURITY file of the project.',
          ],
        },
        {
          h: 'Changes and contact',
          p: [
            `These terms may change. The date above shows the latest version. Questions: ${contact}.`,
          ],
        },
      ],
    },
    cookies: {
      title: 'Cookie policy',
      meta: 'Roadmap Hub does not use cookies.',
      updatedLabel: 'Last updated',
      sections: [
        {
          h: 'No cookies',
          p: [
            'Roadmap Hub does not set any cookies, so there is no cookie banner to accept or reject. It has no advertising, tracking or analytics tools.',
          ],
        },
        {
          h: 'What we store instead',
          p: [
            'Three kinds of items are kept in your browser local storage, only to make the site work as you left it:',
          ],
        },
        {
          h: 'Items',
          p: [
            'rh:theme: your choice of light or dark theme.',
            'rh:lang: the language you picked, so the site opens in it next time.',
            'rh:progress:<roadmap>: the topics you marked as done in each roadmap.',
          ],
        },
        {
          h: 'Why no consent is needed',
          p: [
            'These items are strictly necessary for features you asked for. They are never sent to a server and are not used to track you.',
          ],
        },
        {
          h: 'How to remove them',
          p: [
            'Clear the site data for this website in your browser settings. Your theme, language and progress will reset.',
          ],
        },
      ],
    },
  },
  es: {
    privacy: {
      title: 'Política de privacidad',
      meta: 'Qué hace y qué no hace Roadmap Hub con tus datos.',
      updatedLabel: 'Última actualización',
      sections: [
        {
          h: 'En resumen',
          p: [
            'Roadmap Hub no tiene cuentas, anuncios ni analítica. No recoge, vende ni comparte datos personales.',
          ],
        },
        {
          h: 'Quién es el responsable',
          p: [
            `Roadmap Hub lo crea y lo gestiona Sergio Pinoargote (SP). Puedes contactarme en ${contact}.`,
          ],
        },
        {
          h: 'Qué se queda en tu navegador',
          p: [
            'El sitio guarda tres tipos de ajustes pequeños en tu propio navegador (almacenamiento local): el tema (claro u oscuro), el idioma y qué temas marcaste como hechos. Nunca salen de tu dispositivo y no podemos verlos.',
            'Puedes borrarlos cuando quieras limpiando los datos del sitio en tu navegador.',
          ],
        },
        {
          h: 'Qué ve el servidor',
          p: [
            'Como cualquier sitio web, el proveedor de alojamiento puede guardar registros técnicos estándar (dirección IP, fecha, página solicitada, tipo de navegador) por seguridad y funcionamiento. No los uso para identificarte ni rastrearte.',
            'Las fuentes y los scripts se sirven desde este mismo sitio, así que tu navegador no contacta con terceros solo por leer una página.',
          ],
        },
        {
          h: 'Enlaces a otros sitios',
          p: [
            'Los temas enlazan a sitios externos, como documentación y cursos. Esos sitios tienen sus propias prácticas de privacidad, que esta política no cubre.',
          ],
        },
        {
          h: 'Tus derechos',
          p: [
            'Como el sitio no trata datos personales tuyos, no hay nada que acceder, rectificar o suprimir por nuestra parte. Si aun así tienes una duda o una solicitud conforme a la ley de protección de datos, como el RGPD, escríbeme y te responderé.',
          ],
        },
        {
          h: 'Cambios',
          p: [
            'Si esto cambia, por ejemplo si se añade analítica, esta página se actualizará antes y la fecha de arriba cambiará.',
          ],
        },
      ],
    },
    terms: {
      title: 'Términos de uso',
      meta: 'Las reglas para usar Roadmap Hub y su contenido.',
      updatedLabel: 'Última actualización',
      sections: [
        {
          h: 'Uso del sitio',
          p: [
            'Roadmap Hub es una guía educativa gratuita. Puedes leerla, compartir enlaces a ella y usarla para planificar tu aprendizaje.',
          ],
        },
        {
          h: 'Sin garantías',
          p: [
            'El contenido se ofrece tal cual. Intento mantenerlo correcto y actual, pero la tecnología cambia rápido y puede haber errores. No es asesoramiento profesional, legal, financiero ni laboral. Consulta fuentes oficiales antes de basarte en él.',
          ],
        },
        {
          h: 'Traducciones',
          p: [
            'Los textos en español e italiano se escribieron con ayuda de IA. Si una traducción y el texto en inglés difieren, prevalece el texto en inglés.',
          ],
        },
        {
          h: 'Licencias',
          p: [
            'El código fuente se publica bajo la licencia MIT. El contenido escrito (temas, preguntas y guías) se publica bajo Creative Commons Atribución 4.0 (CC BY 4.0): puedes copiarlo y adaptarlo si das crédito a Sergio Pinoargote (SP) y enlazas al original. Los textos completos están en el archivo LICENSE del proyecto.',
            'Los nombres de productos y empresas mencionados pertenecen a sus dueños.',
          ],
        },
        {
          h: 'Enlaces externos',
          p: [
            'No soy responsable del contenido ni de la disponibilidad de los sitios externos a los que enlazan los temas.',
          ],
        },
        {
          h: 'Contribuciones',
          p: [
            'Si aportas un tema o una corrección, confirmas que es obra tuya y aceptas que se publique bajo las mismas licencias que el resto del proyecto.',
          ],
        },
        {
          h: 'Uso aceptable',
          p: [
            'Por favor, no intentes interrumpir el sitio, atacarlo ni usarlo para dañar a otros. Para informar de un problema de seguridad, sigue los pasos del archivo SECURITY del proyecto.',
          ],
        },
        {
          h: 'Cambios y contacto',
          p: [
            `Estos términos pueden cambiar. La fecha de arriba indica la última versión. Preguntas: ${contact}.`,
          ],
        },
      ],
    },
    cookies: {
      title: 'Política de cookies',
      meta: 'Roadmap Hub no usa cookies.',
      updatedLabel: 'Última actualización',
      sections: [
        {
          h: 'Sin cookies',
          p: [
            'Roadmap Hub no instala ninguna cookie, así que no hay banner de cookies que aceptar o rechazar. No tiene herramientas de publicidad, rastreo ni analítica.',
          ],
        },
        {
          h: 'Qué guardamos en su lugar',
          p: [
            'Se guardan tres tipos de elementos en el almacenamiento local de tu navegador, solo para que el sitio funcione como lo dejaste:',
          ],
        },
        {
          h: 'Elementos',
          p: [
            'rh:theme: tu elección de tema claro u oscuro.',
            'rh:lang: el idioma que elegiste, para abrir el sitio en él la próxima vez.',
            'rh:progress:<roadmap>: los temas que marcaste como hechos en cada roadmap.',
          ],
        },
        {
          h: 'Por qué no hace falta consentimiento',
          p: [
            'Estos elementos son estrictamente necesarios para funciones que tú pediste. Nunca se envían a un servidor y no se usan para rastrearte.',
          ],
        },
        {
          h: 'Cómo eliminarlos',
          p: [
            'Borra los datos de este sitio web en los ajustes de tu navegador. El tema, el idioma y el progreso se reiniciarán.',
          ],
        },
      ],
    },
  },
  it: {
    privacy: {
      title: 'Informativa sulla privacy',
      meta: 'Cosa fa e cosa non fa Roadmap Hub con i tuoi dati.',
      updatedLabel: 'Ultimo aggiornamento',
      sections: [
        {
          h: 'In breve',
          p: [
            'Roadmap Hub non ha account, pubblicità né analytics. Non raccoglie, vende o condivide dati personali.',
          ],
        },
        {
          h: 'Chi è il responsabile',
          p: [
            `Roadmap Hub è creato e gestito da Sergio Pinoargote (SP). Puoi contattarmi su ${contact}.`,
          ],
        },
        {
          h: 'Cosa resta nel tuo browser',
          p: [
            'Il sito salva tre tipi di piccole impostazioni nel tuo browser (archiviazione locale): il tema (chiaro o scuro), la lingua e gli argomenti che hai segnato come completati. Non lasciano mai il tuo dispositivo e non possiamo vederli.',
            'Puoi eliminarli in qualsiasi momento cancellando i dati del sito nel browser.',
          ],
        },
        {
          h: 'Cosa vede il server',
          p: [
            'Come ogni sito web, il fornitore di hosting può conservare log tecnici standard (indirizzo IP, data, pagina richiesta, tipo di browser) per sicurezza e funzionamento. Non li uso per identificarti o tracciarti.',
            'Font e script sono serviti da questo stesso sito, quindi il tuo browser non contatta terze parti solo per leggere una pagina.',
          ],
        },
        {
          h: 'Link ad altri siti',
          p: [
            'Gli argomenti rimandano a siti esterni, come documentazione e corsi. Quei siti hanno le proprie pratiche sulla privacy, che questa informativa non copre.',
          ],
        },
        {
          h: 'I tuoi diritti',
          p: [
            "Poiché il sito non tratta dati personali che ti riguardano, non c'è nulla da accedere, rettificare o cancellare da parte nostra. Se hai comunque una domanda o una richiesta ai sensi della normativa sulla protezione dei dati, come il GDPR, scrivimi e ti risponderò.",
          ],
        },
        {
          h: 'Modifiche',
          p: [
            'Se qualcosa cambia, per esempio se vengono aggiunti analytics, questa pagina sarà aggiornata prima e la data qui sopra cambierà.',
          ],
        },
      ],
    },
    terms: {
      title: 'Termini di utilizzo',
      meta: 'Le regole per usare Roadmap Hub e i suoi contenuti.',
      updatedLabel: 'Ultimo aggiornamento',
      sections: [
        {
          h: 'Uso del sito',
          p: [
            'Roadmap Hub è una guida educativa gratuita. Puoi leggerla, condividerne i link e usarla per pianificare il tuo apprendimento.',
          ],
        },
        {
          h: 'Nessuna garanzia',
          p: [
            'I contenuti sono forniti così come sono. Cerco di mantenerli corretti e aggiornati, ma la tecnologia cambia in fretta e possono esserci errori. Non sono consulenza professionale, legale, finanziaria o di carriera. Verifica le fonti ufficiali prima di fare affidamento su di essi.',
          ],
        },
        {
          h: 'Traduzioni',
          p: [
            "I testi in spagnolo e italiano sono stati scritti con l'aiuto dell'IA. Se una traduzione e il testo inglese differiscono, vale il testo inglese.",
          ],
        },
        {
          h: 'Licenze',
          p: [
            "Il codice sorgente è rilasciato con licenza MIT. I contenuti scritti (argomenti, domande e guide) sono rilasciati con Creative Commons Attribuzione 4.0 (CC BY 4.0): puoi copiarli e adattarli se citi Sergio Pinoargote (SP) e inserisci un link all'originale. I testi completi sono nel file LICENSE del progetto.",
            'I nomi di prodotti e aziende citati appartengono ai rispettivi proprietari.',
          ],
        },
        {
          h: 'Link esterni',
          p: [
            'Non sono responsabile del contenuto né della disponibilità dei siti esterni a cui rimandano gli argomenti.',
          ],
        },
        {
          h: 'Contributi',
          p: [
            'Se contribuisci con un argomento o una correzione, confermi che è opera tua e accetti che venga pubblicato con le stesse licenze del resto del progetto.',
          ],
        },
        {
          h: 'Uso accettabile',
          p: [
            'Ti chiedo di non cercare di interrompere il sito, attaccarlo o usarlo per danneggiare altri. Per segnalare un problema di sicurezza, segui i passaggi del file SECURITY del progetto.',
          ],
        },
        {
          h: 'Modifiche e contatti',
          p: [
            `Questi termini possono cambiare. La data qui sopra indica l'ultima versione. Domande: ${contact}.`,
          ],
        },
      ],
    },
    cookies: {
      title: 'Informativa sui cookie',
      meta: 'Roadmap Hub non usa cookie.',
      updatedLabel: 'Ultimo aggiornamento',
      sections: [
        {
          h: 'Nessun cookie',
          p: [
            "Roadmap Hub non imposta alcun cookie, quindi non c'è nessun banner da accettare o rifiutare. Non ha strumenti di pubblicità, tracciamento o analytics.",
          ],
        },
        {
          h: 'Cosa conserviamo al loro posto',
          p: [
            "Tre tipi di elementi sono conservati nell'archiviazione locale del tuo browser, solo perché il sito funzioni come l'hai lasciato:",
          ],
        },
        {
          h: 'Elementi',
          p: [
            'rh:theme: la tua scelta del tema chiaro o scuro.',
            'rh:lang: la lingua scelta, così il sito si apre in quella la volta successiva.',
            'rh:progress:<roadmap>: gli argomenti che hai segnato come completati in ogni roadmap.',
          ],
        },
        {
          h: 'Perché non serve il consenso',
          p: [
            'Questi elementi sono strettamente necessari per funzioni che hai richiesto. Non vengono mai inviati a un server e non sono usati per tracciarti.',
          ],
        },
        {
          h: 'Come rimuoverli',
          p: [
            'Cancella i dati di questo sito nelle impostazioni del browser. Tema, lingua e progressi verranno azzerati.',
          ],
        },
      ],
    },
  },
};
