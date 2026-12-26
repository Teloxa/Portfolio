const $ = id => document.getElementById(id);
document.documentElement.classList.add('js');

// Data-driven rendering: edit the data, not the markup
// Paste each URL between the quotes; an empty one leaves the button disabled
const projects = [
    { tags: ['React', 'TypeScript', 'Node.js', 'prisma','Supabase'], demo: '', repo: 'https://github.com/Teloxa/jl-tours-platform' },
    { tags: ['React', 'TypeScript', 'Tailwind CSS', 'ESLint', 'Node.js'], demo: '', repo: 'https://github.com/Teloxa/habit-tracker' },
    { tags: ['React', 'TypeScript', 'Node.js'], demo: '', repo: 'https://github.com/Teloxa/MindTrack' },
    { tags: ['html, css, javascript', 'Node.js'], demo: '', repo: 'https://github.com/Teloxa/node-product_scraper' },
    { tags: ['Vue.js', 'node.js', 'JavaScript', 'firebase'], demo: '', repo: 'https://github.com/Teloxa/StockFlow' },
    { tags: ['Coming soon'], demo: '', repo: '' }
];

const button = (url, label, style = '', name = '') => url
    ? `<a class="btn ${style}" href="${url}" ${name && `aria-label="${name}" title="${name}"`} target="_blank" rel="noopener noreferrer">${label}</a>`
    : `<a class="btn ${style}" role="link" ${name && `aria-label="${name}" title="${name}"`} aria-disabled="true">${label}</a>`;

const githubIcon = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>';

$('project-grid').innerHTML = projects.map(({ tags, demo, repo }) => `
    <article class="card">
        <div class="thumb"></div>
        <div class="bar"></div><div class="bar"></div><div class="bar"></div>
        <div class="meta">
            <ul class="tags">${tags.map(t => `<li>${t}</li>`).join('')}</ul>
            <div class="links">
                ${button(demo, 'View project', 'primary')}
                ${button(repo, githubIcon, 'icon', 'GitHub')}
            </div>
        </div>
    </article>`).join('');

// [label, Devicon folder name]
const stack = {
    Languages: [['JavaScript', 'javascript'], ['Python', 'python'], ['TypeScript', 'typescript'], ['C++', 'cplusplus']],
    Frontend: [['React', 'react'], ['Vue', 'vuejs'], ['Tailwind CSS', 'tailwindcss'], ['HTML', 'html5'], ['CSS', 'css3'], ['Figma', 'figma']],
    'Backend & Tools': [['Node.js', 'nodejs'], ['AWS', 'aws'], ['Docker', 'docker'], ['MySQL', 'mysql'], ['Postman', 'postman'], ['Supbase', 'supabase'], ['Git', 'git'], ['GitHub', 'github']]
};

const CDN = 'https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons';

$('stack').innerHTML = Object.entries(stack).map(([group, items]) => `
    <h3 class="group">${group}</h3>
    <ul class="stack">${items.map(([name, icon]) => `
        <li><img src="${icon === 'aws' ? 'material/aws.svg' : `${CDN}/${icon}/${icon}-original.svg`}" alt="" loading="lazy">${name}</li>`).join('')}
    </ul>`).join('');

// Mobile navigation
$('menu').onclick = () =>
    $('menu').setAttribute('aria-expanded', $('nav').classList.toggle('open'));

$('nav').onclick = e => {
    if (e.target.closest('a')) {
        $('nav').classList.remove('open');
        $('menu').setAttribute('aria-expanded', 'false');
    }
};


// Floating navbar: the current bar slides out, then the other one slides in
const header = document.querySelector('header');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
// transform (not translate) so the CSS centering of the pill is preserved
const hidden = { opacity: 0, transform: 'translateY(-100%)' };
const shown = { opacity: 1, transform: 'translateY(0)' };
const isPastTop = () => window.scrollY > 80; // scroll threshold
let switching = false;

const onScroll = async () => {
    const floating = isPastTop();
    if (switching || floating === header.classList.contains('floating')) return;
    if (reducedMotion.matches) return void header.classList.toggle('floating', floating);

    switching = true;
    const exit = header.animate([shown, hidden], { duration: 180, easing: 'ease-in', fill: 'forwards' });
    await exit.finished;
    header.classList.toggle('floating', isPastTop()); // swap while invisible
    exit.cancel();
    await header.animate([hidden, shown], { duration: 280, easing: 'ease-out' }).finished;
    switching = false;
    onScroll(); // the user may have scrolled back meanwhile
};

header.classList.toggle('floating', isPastTop()); // initial state, no animation
window.addEventListener('scroll', onScroll, { passive: true });

// Translation dictionary: English text -> Spanish
const es = {
    'Menu': 'Menú', 'Home': 'Inicio', 'Projects': 'Proyectos', 'Tech Stack': 'Tecnologías', 'About Me': 'Sobre mí', 'Contact Me': 'Contáctame',
    "Hello, I'm": 'Hola, soy', 'Fullstack Developer · React & Node.js': 'Desarrollador Fullstack · React y Node.js',
    'I build fast, scalable web apps from database to UI — and I care about the parts most people skip.': 'Construyo aplicaciones web rápidas y escalables, desde la base de datos hasta la interfaz, y cuido los detalles que la mayoría omite.',
    'View CV': 'Ver CV', 'View Projects': 'Ver proyectos',
    '02 — PROJECTS': '02 — PROYECTOS', 'Selected Work': 'Trabajo seleccionado',
    'A curated collection of projects that showcase my approach to building scalable, polished applications.': 'Una selección de proyectos que muestran cómo construyo aplicaciones escalables y pulidas.',
    'Draft / visual sketch.': 'Borrador / boceto visual.',
    'Project images and details are hidden while this layout is being updated.': 'Las imágenes y los detalles están ocultos mientras se actualiza este diseño.',
    'Coming soon': 'Próximamente', 'This Portfolio': 'Este portafolio',
    'Responsive page with semantic HTML, CSS variables, a language toggle, and minimal JavaScript.': 'Página adaptable con HTML semántico, variables CSS, cambio de idioma y JavaScript mínimo.',
    'View My GitHub': 'Ver mi GitHub', 'View project': 'Ver proyecto',
    '03 — TECHNOLOGIES': '03 — TECNOLOGÍAS', 'My Tech Stack': 'Mis tecnologías',
    'Languages, frameworks, and tools I use to build modern products.': 'Lenguajes, frameworks y herramientas que uso para crear productos modernos.',
    'Languages': 'Lenguajes', 'Backend & Tools': 'Backend y herramientas',
    '04 — ABOUT': '04 — ACERCA DE',
    "I'm a fullstack developer with an interest in crafting clean, performant web applications. I specialize in the React & Node.js ecosystem, building everything from interactive frontends to scalable backend services.": 'Soy desarrollador fullstack y me interesa crear aplicaciones web limpias y de alto rendimiento. Me especializo en el ecosistema de React y Node.js, desde frontends interactivos hasta servicios backend escalables.',
    "When I'm not writing code, I'm probably exploring new frameworks, contributing to open-source projects, or figuring out how to make that one animation feel just right. I believe great software is built with attention to the details most people skip.": 'Cuando no estoy programando, probablemente exploro nuevos frameworks, contribuyo a proyectos de código abierto o ajusto una animación hasta que se sienta perfecta. Creo que el buen software se construye cuidando los detalles que la mayoría omite.',
    "Currently open to freelance opportunities and collaborations. Let's build something remarkable together.": 'Estoy abierto a oportunidades freelance y colaboraciones. Construyamos algo extraordinario juntos.',
    'Years Experience': 'Años de experiencia', 'Projects Shipped': 'Proyectos entregados', 'Curiosity': 'Curiosidad',
    '05 — SERVICES': '05 — SERVICIOS', 'Services': 'Servicios',
    'Web Design': 'Diseño web', 'Visual Design': 'Diseño visual', 'UI/UX Design': 'Diseño UI/UX', 'Development': 'Desarrollo',
    'Modern, responsive websites focused on experience.': 'Sitios modernos y adaptables, centrados en la experiencia.',
    'Visual identity, branding, and social media design.': 'Identidad visual, branding y diseño para redes sociales.',
    'Intuitive interfaces focused on the user and conversion.': 'Interfaces intuitivas enfocadas en el usuario y la conversión.',
    'Web solutions built with modern, efficient technologies.': 'Soluciones web con tecnologías modernas y eficientes.',
    '© 2026 David Morales Teloxa. All rights reserved. ·': '© 2026 David Morales Teloxa. Todos los derechos reservados. ·',
    'Back to Top': 'Volver arriba',
    'jsDelivr receives your IP address when loading icons.': 'jsDelivr recibe tu dirección IP al cargar los iconos.'
};

// Remember every original text node once
const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
const texts = [];
while (walker.nextNode()) {
    const node = walker.currentNode;
    if (es[node.nodeValue.trim()]) texts.push([node, node.nodeValue]);
}

let lang = 'en';
const setLang = next => {
    lang = next;
    const isEs = lang === 'es';
    texts.forEach(([node, original]) => {
        const key = original.trim();
        node.nodeValue = isEs ? original.replace(key, () => es[key]) : original;
    });
    document.documentElement.lang = lang;
    $('lang').textContent = isEs ? 'EN' : 'ES';
    $('lang').lang = isEs ? 'en' : 'es';
    $('lang').setAttribute('aria-label', isEs ? 'Switch to English' : 'Cambiar a español');
    try { localStorage.setItem('lang', lang); } catch {}
};

$('lang').onclick = () => setLang(lang === 'en' ? 'es' : 'en');
try { if (localStorage.getItem('lang') === 'es') setLang('es'); } catch {}

