// Traducciones ES / EN.
// Los elementos con data-i18n="clave" toman el texto (puede incluir HTML) de este diccionario;
// data-i18n-attr="atributo:clave;otro:clave" traduce atributos (placeholder, aria-label, ...).
(function(){
  const DICT = {
    es: {
      'meta.title': 'Velhtra — Automatización para PyMEs',
      'meta.description': 'Velhtra automatiza las tareas repetitivas de PyMEs de cualquier rubro: agentes de WhatsApp con IA, turnos, facturas, CRM, reportes y software a medida.',

      'nav.process': 'Cómo trabajamos',
      'nav.results': 'Resultados',
      'nav.contact': 'Contacto',
      'nav.about': 'Nosotros',
      'about.eyebrow': 'Nosotros',
      'about.title': 'Queremos una Argentina <em>más tecnológica</em>',
      'about.lead': 'Creemos que Argentina tiene todo para estar a la vanguardia: <strong>talento, creatividad y ganas de hacer.</strong> Lo que falta es que la tecnología llegue también a quienes mueven el país todos los días.',
      'about.mission.title': 'Nuestra misión',
      'about.mission.text': 'Acercar a cada pequeña y mediana empresa argentina las mismas herramientas que hoy aprovechan las grandes:',
      'about.mission.1': '<strong>una web moderna</strong> de la que estar orgulloso,',
      'about.mission.2': '<strong>agentes de IA</strong> que atienden y organizan,',
      'about.mission.3': 'y <strong>automatizaciones</strong> que se ocupan de las tareas repetitivas.',
      'about.mission.end': 'Y que puedas entenderlas y usarlas con confianza.',
      'about.why.title': 'Por qué lo hacemos',
      'about.why.1': 'Sumamos <strong>más de 20 años de experiencia en tecnología.</strong> En ese camino vimos que las grandes consultoras y software factories suelen enfocarse en las empresas más avanzadas. ¿Y el resto?',
      'about.why.pull': 'Para el resto estamos nosotros.',
      'about.why.2': 'Queremos que dediques menos horas a lo repetitivo y más a mejorar lo que hacés. Y, sobre todo, <strong>más tiempo con tu familia.</strong>',
      'about.promise.title': 'Nuestro compromiso',
      'about.promise.1': '<strong>Hablamos claro:</strong> sin tecnicismos ni promesas mágicas.',
      'about.promise.2': '<strong>Empezamos por tu problema,</strong> no por la herramienta de moda.',
      'about.promise.3': '<strong>Te acompañamos</strong> después de la entrega.',
      'about.close': 'Hagamos que Argentina vaya adelante, <em>una empresa a la vez.</em>',
      'nav.academy': 'Academy',
      'nav.soon': 'Pronto',
      'cta.linkedin': 'Seguinos en LinkedIn',
      'academy.eyebrow': 'Velhtra Academy',
      'academy.badge': 'Próximamente',
      'academy.title': 'Aprendé a usar la IA <em>en tu negocio.</em>',
      'academy.lead': 'Estamos preparando cursos y talleres prácticos para que vos y tu equipo usen la inteligencia artificial en el trabajo de todos los días. Sin tecnicismos y con casos reales de PyMEs.',
      'academy.1.title': 'IA para el día a día',
      'academy.1.text': 'Redactar, resumir, analizar y responder más rápido, con herramientas que ya existen.',
      'academy.2.title': 'Automatizá sin programar',
      'academy.2.text': 'Cómo pensar y armar tus primeras automatizaciones, paso a paso.',
      'academy.3.title': 'Agentes de IA para tu negocio',
      'academy.3.text': 'Qué pueden hacer, cuándo conviene usarlos y cómo implementarlos con criterio.',
      'academy.cta': 'Quiero enterarme del lanzamiento',
      'academy.note': 'Te avisamos cuando abramos las inscripciones.',
      'academy.formMsg': 'Quiero recibir novedades de Velhtra Academy. ',
      'nav.menu': 'Abrir menú',
      'nav.close': 'Cerrar menú',
      'cta.demo': 'Agendá una demo',
      'cta.start': 'Comenzar',
      'cta.solutions': 'Ver soluciones',

      'home.sol.lead': 'Nuestra solución estrella y las tres que más cambian el día a día de una PyME. Y hay más, para cada rubro.',
      'home.sol.all': 'Ver todas las soluciones',
      'home.sol.byIndustry': 'Soluciones por rubro',
      'footer.allSolutions': 'Todas las soluciones',

      'hero.pill': '<b>Nuevo</b><span class="sep"></span>Agentes de IA para PyMEs ↗',
      'hero.words': ['Automatización', 'Inteligencia', 'Eficiencia', 'Tiempo libre'],
      'hero.serif': 'para tu negocio',
      'hero.lead': 'Automatizamos las tareas repetitivas de <strong>PyMEs de cualquier rubro</strong> — turnos, mensajes, facturas, seguimientos — para que tu equipo se dedique a lo que realmente importa.',
      'hero.meta1': 'Implementación en semanas',
      'hero.meta2': 'Sin cambiar tus herramientas',
      'hero.meta3': 'Soporte en español e inglés',
      'hero.hover': 'Pasá el mouse ✦',
      'hero.scroll': 'Scroll',
      'shape.0': 'Velhtra',
      'shape.1': 'Nuestro nombre',
      'shape.2': 'Tu flujo, automatizado',
      'shape.dot0': 'Logo', 'shape.dot1': 'Nombre', 'shape.dot2': 'Flujo',
      'flow.wa': 'WhatsApp', 'flow.mail': 'Email', 'flow.ia': 'IA', 'flow.crm': 'CRM',
      'flow.cal': 'Calendario', 'flow.fac': 'Facturación', 'flow.sh': 'Google Sheets',

      'marquee.label': 'Automatizamos negocios de todos los rubros',
      'marquee.items': ['Abogados', 'Psicólogos', 'Contadores', 'Inmobiliarias', 'Clínicas', 'Odontólogos', 'Gimnasios', 'E‑commerce', 'Escuelas', 'Estudios contables'],

      'video.eyebrow': 'Mirá cómo funciona',
      'video.title': 'Velhtra, <em>en un minuto.</em>',
      'video.lead': 'Qué hacemos, cómo trabajamos y qué resultados buscamos para tu negocio.',
      'video.cta': 'Ver video',
      'video.play': 'Reproducir video',
      'video.note': '',
      'solvideo.cta': 'Mirá cómo funciona',
      'solvideo.play': 'Ver el video de esta solución',
      'solvideo.close': 'Cerrar video',


      'clients.eyebrow': 'Clientes',
      'clients.title': 'Empresas que <em>confiaron en nosotros.</em>',
      'clients.pause': 'Pausar animación',
      'clients.open': 'Ver historia',
      'clients.role': 'Gerente de Bottino Ingeniería',
      'clients.1.before': '<s>2 a 6 horas</s> por análisis de falla',
      'clients.1.value': 'Tiempo real',
      'clients.1.quote': '“Capacitaron a nuestros equipos en bases de datos y tableros para analizar eventos y fallas eléctricas. <strong>Un análisis que antes demoraba entre 2 y 6 horas, hoy lo tenemos en tiempo real.</strong>”',
      'clients.2.before': 'Estaciones de Rebaje · Santa Fe',
      'clients.2.value': 'SCADA local',
      'clients.2.quote': '“Desarrollaron con nosotros el SCADA local que se va a usar de ahora en más en todas las Estaciones de Rebaje del distribuidor eléctrico en Santa Fe. Eso nos permitió <strong>mantener nuestra marca dentro del cliente y ser parte como su socio tecnológico.</strong>”',
      'clients.3.before': 'Comercio exterior y firma digital',
      'clients.3.value': 'Confía en Velhtra',
      'clients.3.quote': 'Muy pronto, su historia contada en primera persona.',

      'tech.eyebrow': 'Tecnologías',
      'tech.title': 'Nos conectamos <em>con lo que ya usás.</em>',
      'tech.lead': 'Trabajamos con las plataformas y herramientas líderes de la industria, y sumamos la que tu negocio necesite.',
      'tech.note': 'Las marcas y logos pertenecen a sus respectivos dueños.',

      'process.eyebrow': 'Cómo trabajamos',
      'process.title': 'De la idea a funcionando, <em>en cuatro pasos.</em>',
      'process.1.title': 'Diagnóstico',
      'process.1.text': 'Charlamos con tu equipo y detectamos qué tareas se llevan más horas.',
      'process.1.time': '1 reunión',
      'process.2.title': 'Diseño',
      'process.2.text': 'Te mostramos cómo va a funcionar cada automatización antes de construir.',
      'process.2.time': '1 semana',
      'process.3.title': 'Implementación',
      'process.3.text': 'La conectamos con las herramientas que ya usás y la probamos con casos reales.',
      'process.3.time': '2–4 semanas',
      'process.4.title': 'Mejora continua',
      'process.4.text': 'Medimos resultados y la ajustamos para que rinda cada vez más.',
      'process.4.time': 'Siempre',

      'results.eyebrow': 'Resultados',
      'results.title': 'Menos tareas manuales. <em>Más negocio.</em>',
      'results.1': 'Horas ahorradas por semana en un equipo de 5 personas.',
      'results.2': 'De las consultas respondidas sin intervención humana.',
      'results.3': 'Más rápido el seguimiento de cada cliente potencial.',
      'results.4': 'Atención activa, incluso fuera del horario laboral.',
      'results.note': '* Resultados de ejemplo, ilustrativos de lo que buscamos lograr con cada cliente.',

      'quote.text': 'Las confirmaciones de turnos se hacen solas. <span>Vos te dedicás a atender pacientes.</span>',
      'quote.cite': 'Para consultorios de psicología',

      'final.eyebrow': 'Empecemos',
      'final.title': '¿Qué tarea te gustaría <em>no hacer nunca más?</em>',
      'final.lead': 'Agendá una charla de 15 minutos. Te contamos qué se puede automatizar en tu negocio, sin compromiso.',

      'footer.about': 'Automatizaciones y software a medida para PyMEs que quieren crecer sin sumar trabajo manual.',
      'footer.company': 'Empresa',
      'footer.follow': 'Seguinos',
      'footer.tagline': 'Automatización y software para PyMEs',

      'form.eyebrow': 'Agendá una demo',
      'form.title': 'Contanos qué <em>necesitás.</em>',
      'form.lead': 'Completá tus datos y te contactamos para coordinar una charla de 15 minutos.',
      'form.email': 'Email',
      'form.emailPh': 'vos@tuempresa.com',
      'form.phone': 'Teléfono',
      'form.phonePh': '+54 9 11 1234 5678',
      'form.company': 'Empresa',
      'form.optional': 'opcional',
      'form.companyPh': 'Nombre de tu empresa',
      'form.message': '¿Qué te gustaría automatizar?',
      'form.messagePh': 'Ej: recibimos consultas por WhatsApp y agendamos turnos a mano…',
      'form.submit': 'Enviar solicitud',
      'form.sending': 'Enviando…',
      'form.privacy': 'Usamos tus datos solo para responder tu consulta.',
      'form.errEmail': 'Ingresá un email válido.',
      'form.errPhone': 'Ingresá un teléfono válido.',
      'form.errMessage': 'Contanos brevemente qué necesitás.',
      'form.errSend': 'No pudimos enviar tu solicitud. Probá de nuevo en unos minutos.',
      'form.okTitle': '¡Gracias! Recibimos tu solicitud.',
      'form.okText': 'Te vamos a contactar a la brevedad para coordinar la demo.',
      'form.okClose': 'Volver al sitio',
      'form.demoNote': 'Modo demo: el formulario todavía no envía datos.',
      'form.close': 'Cerrar'
    },

    en: {
      'meta.title': 'Velhtra — Automation for small businesses',
      'meta.description': 'Velhtra automates the repetitive work of small businesses in any industry: AI WhatsApp agents, scheduling, invoices, CRM, reports and custom software.',

      'nav.process': 'How we work',
      'nav.results': 'Results',
      'nav.contact': 'Contact',
      'nav.about': 'About us',
      'about.eyebrow': 'About us',
      'about.title': 'We want a more <em>tech-driven Argentina</em>',
      'about.lead': 'We believe Argentina has everything it takes to be at the forefront: <strong>talent, creativity and drive.</strong> What’s missing is for technology to also reach the people who keep the country moving every day.',
      'about.mission.title': 'Our mission',
      'about.mission.text': 'To bring every small and medium-sized Argentine business the same tools the big ones already benefit from:',
      'about.mission.1': '<strong>a modern website</strong> to be proud of,',
      'about.mission.2': '<strong>AI agents</strong> that respond and organize,',
      'about.mission.3': 'and <strong>automations</strong> that take care of repetitive tasks.',
      'about.mission.end': 'And for you to understand them and use them with confidence.',
      'about.why.title': 'Why we do it',
      'about.why.1': 'We bring together <strong>more than 20 years of experience in technology.</strong> Along the way we saw that big consultancies and software factories tend to focus on the most advanced companies. And the rest?',
      'about.why.pull': 'We’re here for the rest.',
      'about.why.2': 'We want you to spend fewer hours on repetitive work and more on improving what you do. And, above all, <strong>more time with your family.</strong>',
      'about.promise.title': 'Our commitment',
      'about.promise.1': '<strong>We speak plainly:</strong> no jargon, no magic promises.',
      'about.promise.2': '<strong>We start with your problem,</strong> not with the trendiest tool.',
      'about.promise.3': '<strong>We stay by your side</strong> after delivery.',
      'about.close': 'Let’s move Argentina forward, <em>one business at a time.</em>',
      'nav.academy': 'Academy',
      'nav.soon': 'Soon',
      'cta.linkedin': 'Follow us on LinkedIn',
      'academy.eyebrow': 'Velhtra Academy',
      'academy.badge': 'Coming soon',
      'academy.title': 'Learn to use AI <em>in your business.</em>',
      'academy.lead': 'We’re preparing hands-on courses and workshops so you and your team can use artificial intelligence in your everyday work. No jargon, with real small-business cases.',
      'academy.1.title': 'AI for everyday work',
      'academy.1.text': 'Write, summarize, analyze and reply faster, with tools that already exist.',
      'academy.2.title': 'Automate without coding',
      'academy.2.text': 'How to think through and build your first automations, step by step.',
      'academy.3.title': 'AI agents for your business',
      'academy.3.text': 'What they can do, when they’re worth using and how to implement them wisely.',
      'academy.cta': 'Notify me at launch',
      'academy.note': 'We’ll let you know when enrollment opens.',
      'academy.formMsg': 'I’d like to get news about Velhtra Academy. ',
      'nav.menu': 'Open menu',
      'nav.close': 'Close menu',
      'cta.demo': 'Book a demo',
      'cta.start': 'Get started',
      'cta.solutions': 'See solutions',

      'home.sol.lead': 'Our star solution and the three that change a small business’s day the most. And there are more, for every industry.',
      'home.sol.all': 'See all solutions',
      'home.sol.byIndustry': 'Solutions by industry',
      'footer.allSolutions': 'All solutions',

      'hero.pill': '<b>New</b><span class="sep"></span>AI agents for small businesses ↗',
      'hero.words': ['Automation', 'Intelligence', 'Efficiency', 'Free time'],
      'hero.serif': 'for your business',
      'hero.lead': 'We automate the repetitive work of <strong>small businesses in any industry</strong> — bookings, messages, invoices, follow-ups — so your team can focus on what really matters.',
      'hero.meta1': 'Up and running in weeks',
      'hero.meta2': 'Keep your current tools',
      'hero.meta3': 'Support in English & Spanish',
      'hero.hover': 'Hover me ✦',
      'hero.scroll': 'Scroll',
      'shape.0': 'Velhtra',
      'shape.1': 'Our name',
      'shape.2': 'Your workflow, automated',
      'shape.dot0': 'Logo', 'shape.dot1': 'Name', 'shape.dot2': 'Workflow',
      'flow.wa': 'WhatsApp', 'flow.mail': 'Email', 'flow.ia': 'AI', 'flow.crm': 'CRM',
      'flow.cal': 'Calendar', 'flow.fac': 'Invoicing', 'flow.sh': 'Google Sheets',

      'marquee.label': 'We automate businesses in every industry',
      'marquee.items': ['Law firms', 'Therapists', 'Accountants', 'Real estate', 'Clinics', 'Dentists', 'Gyms', 'E‑commerce', 'Schools', 'Accounting firms'],

      'video.eyebrow': 'See how it works',
      'video.title': 'Velhtra, <em>in one minute.</em>',
      'video.lead': 'What we do, how we work and the results we aim for in your business.',
      'video.cta': 'Watch video',
      'video.play': 'Play video',
      'video.note': 'Video in Spanish.',
      'solvideo.cta': 'See how it works',
      'solvideo.play': 'Watch this solution’s video',
      'solvideo.close': 'Close video',


      'clients.eyebrow': 'Clients',
      'clients.title': 'Companies that <em>trusted us.</em>',
      'clients.pause': 'Pause animation',
      'clients.open': 'See story',
      'clients.role': 'Manager, Bottino Ingeniería',
      'clients.1.before': '<s>2 to 6 hours</s> per fault analysis',
      'clients.1.value': 'Real time',
      'clients.1.quote': '“They trained our teams in databases and dashboards to analyze electrical events and faults. <strong>An analysis that used to take 2 to 6 hours is now available in real time.</strong>”',
      'clients.2.before': 'Step-down substations · Santa Fe',
      'clients.2.value': 'Local SCADA',
      'clients.2.quote': '“They worked with us to develop the local SCADA that will be used from now on in every step-down substation of the electricity distributor in Santa Fe. That allowed us to <strong>keep our brand inside the client and take part as its technology partner.</strong>”',
      'clients.3.before': 'Foreign trade and digital signature',
      'clients.3.value': 'Trusts Velhtra',
      'clients.3.quote': 'Coming soon: their story, in their own words.',

      'tech.eyebrow': 'Technologies',
      'tech.title': 'We connect <em>with what you already use.</em>',
      'tech.lead': 'We work with the industry’s leading platforms and tools, and add whichever one your business needs.',
      'tech.note': 'Trademarks and logos belong to their respective owners.',

      'process.eyebrow': 'How we work',
      'process.title': 'From idea to live, <em>in four steps.</em>',
      'process.1.title': 'Discovery',
      'process.1.text': 'We talk with your team and find the tasks that take up the most hours.',
      'process.1.time': '1 meeting',
      'process.2.title': 'Design',
      'process.2.text': 'We show you how each automation will work before we build it.',
      'process.2.time': '1 week',
      'process.3.title': 'Implementation',
      'process.3.text': 'We connect it to the tools you already use and test it with real cases.',
      'process.3.time': '2–4 weeks',
      'process.4.title': 'Continuous improvement',
      'process.4.text': 'We measure results and fine-tune it so it keeps delivering more.',
      'process.4.time': 'Always',

      'results.eyebrow': 'Results',
      'results.title': 'Less manual work. <em>More business.</em>',
      'results.1': 'Hours saved per week in a team of 5.',
      'results.2': 'Of inquiries answered with no human involvement.',
      'results.3': 'Faster follow-up on every potential client.',
      'results.4': 'Always-on service, even after hours.',
      'results.note': '* Example results, illustrating what we aim to achieve with each client.',

      'quote.text': 'Appointments get confirmed on their own. <span>You focus on your patients.</span>',
      'quote.cite': 'For psychology practices',

      'final.eyebrow': 'Let’s talk',
      'final.title': 'Which task would you like to <em>never do again?</em>',
      'final.lead': 'Book a 15-minute call. We’ll tell you what can be automated in your business, no strings attached.',

      'footer.about': 'Automation and custom software for small businesses that want to grow without adding manual work.',
      'footer.company': 'Company',
      'footer.follow': 'Follow us',
      'footer.tagline': 'Automation and software for small businesses',

      'form.eyebrow': 'Book a demo',
      'form.title': 'Tell us what <em>you need.</em>',
      'form.lead': 'Leave your details and we’ll get in touch to set up a 15-minute call.',
      'form.email': 'Email',
      'form.emailPh': 'you@yourcompany.com',
      'form.phone': 'Phone',
      'form.phonePh': '+1 555 123 4567',
      'form.company': 'Company',
      'form.optional': 'optional',
      'form.companyPh': 'Your company name',
      'form.message': 'What would you like to automate?',
      'form.messagePh': 'E.g. we get inquiries on WhatsApp and book appointments by hand…',
      'form.submit': 'Send request',
      'form.sending': 'Sending…',
      'form.privacy': 'We only use your details to reply to your request.',
      'form.errEmail': 'Please enter a valid email.',
      'form.errPhone': 'Please enter a valid phone number.',
      'form.errMessage': 'Tell us briefly what you need.',
      'form.errSend': 'We couldn’t send your request. Please try again in a few minutes.',
      'form.okTitle': 'Thank you! We got your request.',
      'form.okText': 'We’ll be in touch shortly to schedule your demo.',
      'form.okClose': 'Back to the site',
      'form.demoNote': 'Demo mode: the form doesn’t send data yet.',
      'form.close': 'Close'
    }
  };

  const listeners = [];
  const store = {
    get(){ try { return localStorage.getItem('velhtra-lang'); } catch (e) { return null; } },
    set(v){ try { localStorage.setItem('velhtra-lang', v); } catch (e) {} }
  };

  const fromUrl = new URLSearchParams(location.search).get('lang');
  let lang = [fromUrl, store.get()].find(l => l === 'es' || l === 'en') || 'es';

  function t(key){ return (DICT[lang] && DICT[lang][key] !== undefined) ? DICT[lang][key] : DICT.es[key]; }

  function apply(){
    document.documentElement.lang = lang;
    // Cada página puede declarar sus propias claves de título y descripción en <html>
    const root = document.documentElement.dataset;
    const strip = s => String(s).replace(/<[^>]+>/g, '');
    document.title = strip(t(root.i18nTitle || 'meta.title'));
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', strip(t(root.i18nDesc || 'meta.description')));
    document.querySelectorAll('[data-i18n]').forEach(el => { el.innerHTML = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-attr]').forEach(el => {
      el.dataset.i18nAttr.split(';').forEach(pair => {
        const [attr, key] = pair.split(':');
        if (attr && key) el.setAttribute(attr.trim(), t(key.trim()));
      });
    });
    document.querySelectorAll('[data-lang]').forEach(b => {
      const on = b.dataset.lang === lang;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on);
    });
    listeners.forEach(fn => fn(lang));
  }

  function setLang(next){
    if (next === lang || !DICT[next]) return;
    lang = next; store.set(lang); apply();
  }

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-lang]');
    if (b) setLang(b.dataset.lang);
  });

  // Suma textos de otro archivo (ej: js/solutions-i18n.js, generado desde content/soluciones.json)
  function extend(more){
    Object.keys(more).forEach(l => { DICT[l] = Object.assign(DICT[l] || {}, more[l]); });
  }

  window.velhtraI18n = {
    t, setLang, apply, extend,
    get lang(){ return lang; },
    onChange(fn){ listeners.push(fn); }
  };
})();
