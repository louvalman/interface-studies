// Landing page chrome: the study rail and the quick-look overlay.
//
// Scrolling itself stays native — CSS scroll-snap does the snapping, this only
// nudges scrollLeft and keeps the chrome in sync. What it adds on top is the
// part the index was missing: the thumbnails are iframes with pointer-events
// off, so a card's component sat frozen at its resting state. The rail now
// tells a preview when its card is the one being looked at, and the preview
// decides what that means for its own component.
//
// The contract, deliberately generic — nothing here names a component class:
//
//   parent -> preview   { source: 'interface-studies', type: 'preview',
//                         active: true | false }
//   parent -> preview   { source: 'interface-studies', type: 'preview:variant',
//                         index: n }
//   parent -> preview   { source: 'interface-studies', type: 'preview:scale',
//                         scale: n }
//   parent -> preview   { source: 'interface-studies', type: 'preview:theme',
//                         theme: 'light' | 'dark' }
//   parent -> preview   { source: 'interface-studies', type: 'preview:lang',
//                         lang: 'en' | 'da' }
//   parent -> preview   { source: 'interface-studies', type: 'preview:pause',
//                         paused: bool, reason: 'gesture'|'offscreen'|'drift'|'' }
//   preview -> parent   { source: 'interface-studies', type: 'preview:ready',
//                         variants?: [{ id, label }] }
//
// `preview:scale` is how much the preview's own pixels are being shrunk on
// screen: the card rail runs the preview at --preview-w and scales it to
// --preview-scale, and quick look measures its own factor against the
// viewport. A preview laying out at 480px and shown at 336 is being
// rasterised at 0.7 of the device ratio it can read for itself, which
// matters to anything sized in device pixels — a hairline, a mask's
// antialiasing ramp — and cannot be measured from inside the frame, since
// over file:// the parent is behind an opaque origin. Sent on ready and
// again whenever the factor changes.
//
// A preview that ignores all of it still renders correctly; it just doesn't
// move, and quick look shows it without dots.

// A preview's src carries the page's theme and its language as query
// parameters, and the two modules that write them run apart: each sets its
// own and keeps the other's. The theme used to rewrite the whole query, which
// was fine while it was the only thing in it.
function withParam(src, key, value) {
  const at = src.indexOf('?');
  const path = at === -1 ? src : src.slice(0, at);
  const params = new URLSearchParams(at === -1 ? '' : src.slice(at + 1));
  params.set(key, value);
  return path + '?' + params.toString();
}

// Whether the browser's own Back or Forward brought this page back. The query
// is how one page hands a choice to the next, so on the way in it outranks what
// is stored. On the way back it is the older of the two: it says what was
// chosen when the page was left, and a language or a theme picked on the page
// just come from was undone by it, and then stored over.
const CAME_BACK = (() => {
  const nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
  return Boolean(nav && nav.type === 'back_forward');
})();

// --- language ------------------------------------------------------------
//
// Site chrome only. A study's demo page is its own document and keeps its
// own copy; the strings inside a preview belong to that folder, so the variant
// labels quick look shows stay in whatever language the preview reports them.

(function () {
  const STORE_KEY = 'interface-studies:lang';

  const COPY = {
    da: {
      // Danish builds compounds, and one of them at a 36px hero can be wider
      // than a 320px line has to give — a sideways scrollbar across the whole
      // page. The headline carried \u00AD for that reason while it read
      // 'interfacedesign'; the current one has no word long enough to need it,
      // and .head__title's overflow-wrap is the backstop either way. A new
      // long compound in this table wants one: the soft hyphen is the
      // compound's own seam, invisible until the line needs it, breaking
      // where a Danish reader would break the word, and needing no
      // hyphenation dictionary, which is what `hyphens: auto` would be
      // waiting on.
      'head.title': 'En løbende samling af komponenter, der udforsker interaktion '
        + 'og æstetik.',
      'head.lede': 'Én komponent pr. studie, bygget i Figma og kode, så lille, '
        + 'at den er til at gennemskue.',
      'head.ledeHint': 'Hold musen over et kort for at afspille det, tag et '
        + 'hurtigt kig på dets varianter, eller åbn studiet for at se det '
        + 'i sin helhed.',
      'head.ledeHintTouch': 'Tryk på hurtigt kig for at afspille et kort og '
        + 'bladre gennem dets varianter, eller åbn studiet for at se det '
        + 'i sin helhed.',
      'head.figma': 'Åbn Figma-filen',
      'rail.study': 'studie',
      'rail.studies': 'studier',
      'type.card': 'Kort',
      'type.aesthetic': 'Æstetik',
      'type.navigation': 'Navigation',
      'type.layout': 'Layout',
      'filter.all': 'Alle',
      'filter.technique': 'Teknik',
      'tech.css-only': 'Kun CSS',
      'tech.svg': 'SVG',
      'tech.webgl': 'WebGL',
      'tech.web-audio': 'Web Audio',
      'tech.view-transitions': 'View Transitions',
      'tech.container-queries': 'Container queries',
      'tech.backdrop-filter': 'Backdrop-filter',
      'tech.tokens': 'Design-tokens',
      'tech.css-trig': 'CSS-trigonometri',
      'tech.blend-modes': 'Blend-modes',
      'piece.glassGrades.title': 'Lys gennem glas',
      'piece.glassGrades.note': 'Syv slags dansk lys, fra havgus til en '
        + 'natriumlampe, lagt som glasruder over ét billede. Hvert er et filter '
        + 'og to farvelag, så intet læser en pixel, og dit eget billede kan '
        + 'glide ind under glasset.',
      'cta.quickLookGlass': 'Hurtigt kig: Lys gennem glas',
      'piece.modeDial.title': 'Drejevælger',
      'piece.modeDial.note': 'En vælger man drejer i stedet for at trykke '
        + 'på: et riflet, koksgråt hjul i en plade med prikket stof, '
        + 'hvor valgene føres ét hak ad gangen ind under et '
        + 'mærke, der aldrig flytter sig.',
      'cta.quickLookModeDial': 'Hurtigt kig: Drejevælger',
      'piece.liquidGlassToolbar.title': 'Liquid glass toolbar',
      'piece.liquidGlassToolbar.note': 'Én glasflade der skifter form, i seks '
        + 'materialer fra én opskrift: det valgte punkt folder sig ud til en '
        + 'pille med etiket, søgning til et felt, loggen til et panel.',
      'cta.quickLookToolbar': 'Hurtigt kig: Liquid glass toolbar',
      'piece.shaderTokenField.title': 'Afgr\u00e6nsede shaders',
      'piece.shaderTokenField.note': 'Et gradientfelt tegnet to gange ud fra '
        + '\u00e9n angivelse, \u00e9n gang af en CSS-stopliste og \u00e9n '
        + 'gang af en WebGL-shader, s\u00e5 de to stemmer overens af '
        + 'konstruktion. Hvert fragments lysstyrke afgr\u00e6nses til et '
        + 'angivet b\u00e5nd, og det er d\u00e9t, der l\u00e6gger et garanteret '
        + 'kontrastforhold under teksten.',
      'cta.quickLookShader': 'Hurtigt kig: Afgr\u00e6nsede shaders',
      'piece.struckTones.title': 'Anslagstoner',
      'piece.struckTones.note': 'En lydpalet til en gr\u00e6nseflade, skrevet '
        + 'som en token-blok: fire lyde angivet som en stemning, en klang, et '
        + 'anslag og et rum, og derefter syntetiseret ud fra de tal frem for '
        + 'afspillet fra filer. Den er tavs som udgangspunkt og tegner alt, '
        + 'hvad den siger.',
      'cta.quickLookStruck': 'Hurtigt kig: Anslagstoner',
      'piece.bentoGrid.title': 'Interaktivt bento-grid',
      'piece.bentoGrid.note': 'Syv fliser, der hver angiver den plads, de '
        + 'ønsker, på et grid, der afkorter hvert spænd efter sit eget '
        + 'antal kolonner. Hver flise svarer på den plads, den lander i, '
        + 'frem for på den modifikator, den fik, og åbner man én, pakkes '
        + 'tavlen om omkring den.',
      'cta.quickLookBento': 'Hurtigt kig: Interaktivt bento-grid',
      'piece.inkedPlate.title': 'Kort med tegnede plader',
      'piece.inkedPlate.note': 'En billedplade og en tekstplade med afskårne '
        + 'hjørner mod hinanden, over et grid af punkter med snitmærker. '
        + 'Stregtegningen tegner sig selv ved indlæsning i ren CSS: hver '
        + 'streg angiver en længde på 1, så ét sæt keyframes tegner dem alle '
        + 'uden at måle nogen af dem.',
      'cta.quickLookInked': 'Hurtigt kig: Kort med tegnede plader',
      'piece.rasterPulse.title': 'Rasterpuls',
      'piece.rasterPulse.note': 'Et plakatkort, hvis punktfelt selv regner '
        + 'sin form ud. Hvert punkt bærer intet andet end sin gridkoordinat; '
        + 'CSS udleder, om det hører til mønsteret, hvilken af to '
        + 'toner det får, og hvor det ligger i den puls, der vandrer gennem '
        + 'feltet.',
      'cta.quickLookRaster': 'Hurtigt kig: Rasterpuls',
      'piece.drawnGradients.title': 'Tegnede gradients',
      'piece.drawnGradients.note': 'Gradientflader lavet ved at tegne nogle få '
        + 'overlappende SVG-former i flad farve og sløre dem til ukendelighed. '
        + 'En trappeformet silhuet lægger derefter fladen ind i en tekstblok, '
        + 'med trinnene på de samme linjer.',
      'cta.quickLookGradients': 'Hurtigt kig: Tegnede gradients',
      'piece.detailReveal.title': 'Kort med detaljepanel',
      'piece.detailReveal.note': 'Et detaljepanel der stiger op fra bundkanten '
        + 'ved hover og skubber den hvilende etiket op foran sig. Rummer ethvert '
        + 'indhold; en kortvariant tilføjer højdekurver og en pulserende nål.',
      'cta.openStudy': 'Åbn studiet',
      'cta.openFigma': 'Åbn i Figma',
      'cta.openGithub': 'Åbn på GitHub',
      'cta.quickLook': 'Hurtigt kig',
      'cta.quickLookOf': 'Hurtigt kig: Kort med detaljepanel',
      'ghost.title': 'Kommende studie',
      'ghost.est': 'Forventet start',
      'ghost.month.jan': 'januar',
      'ghost.month.feb': 'februar',
      'foot.inviteTitle': 'Tag samlingen med dig,',
      'foot.inviteTitleTail': 'i Figma.',
      'a11y.filePage': 'En studies side i Figma-filen: en Start here-ramme, '
        + 'derefter fire kapitler, The idea, The design, In use og The build.',
      'foot.getFile': 'Hent filen på Figma Community',
      'foot.inviteText': 'Hvert studie er også tegnet i Figma-filen, en side '
        + 'hver, med sine varianter og sin bevægelse, klar til at duplikere.',
      'foot.blurb': 'Kopiér en studiemappe ud, og den virker videre for sig '
        + 'selv: HTML, CSS og JS, uden afhængigheder.',
      'foot.source': 'Kildekoden ligger på GitHub',
      'foot.star': 'Giv den en stjerne der, hvis du kan bruge den.',
      'foot.setIn': 'Sat med',
      'foot.and': 'og',
      'foot.builtBy': 'Bygget af',
      'foot.coffee': 'Giv en kop kaffe',
      'foot.backToTop': 'Til toppen',
      'a11y.githubProfile': 'GitHub-profil',
      'a11y.figmaProfile': 'Figma-profil',
      'a11y.xProfile': 'X-profil',
      'a11y.skip': 'Spring til studierne',
      'a11y.elsewhere': 'Andre steder',
      'a11y.carousel': 'Karrusel',
      'a11y.previous': 'Forrige',
      'a11y.next': 'Næste',
      'a11y.pauseRail': 'Sæt karrusellen på pause',
      'a11y.playRail': 'Start karrusellen',
      'a11y.railRegion': 'Studiekarrusel',
      'a11y.listRegion': 'Studieliste',
      'a11y.filter': 'Filtrér efter type',
      'a11y.variants': 'Varianter',
      'a11y.closeQuickLook': 'Luk hurtigt kig',
      'a11y.pauseVariants': 'Sæt varianterne på pause',
      'a11y.playVariants': 'Afspil varianterne',
      'a11y.livePreview': 'Live forhåndsvisning af komponent',
      'a11y.theme': 'Mørk tilstand',
      'a11y.view': 'Visning',
      'a11y.viewRail': 'Karrusel',
      'a11y.viewList': 'Liste',
      'a11y.stack': 'Findes i',
      'cols.no': 'Nr.',
      'cols.study': 'Studie',
      'cols.type': 'Type',
      'cols.stack': 'Findes i',
      'cols.date': 'Dato'
    }
  };

  // English is what the markup already says, so it needs no table — switching
  // back restores the text captured on load.
  const buttons = Array.from(document.querySelectorAll('[data-lang]'));
  if (!buttons.length) return;

  const nodes = Array.from(
    document.querySelectorAll('[data-i18n], [data-i18n-aria], [data-i18n-title]')
  );

  const english = new Map();
  nodes.forEach((el) => {
    english.set(el, {
      text: el.textContent,
      aria: el.getAttribute('aria-label'),
      title: el.getAttribute('title')
    });
  });

  let current = 'en';

  // The theme the visitor actually chose, if they chose one. It arrives on the
  // theme:change event below rather than being read off <html>, because the
  // attribute there is the resolved answer — a dark page on a dark machine is
  // not a choice, and handing it on as one would store it at the other end.
  let themeChoice = null;

  // Demo pages are separate documents that carry their own copy of both
  // switches, so the choices travel in the link. Over file:// each document
  // gets its own opaque origin and localStorage does not carry across, which
  // is why the query string is the primary channel rather than a fallback.
  function syncLinks() {
    const query = [];
    if (current !== 'en') query.push('lang=' + current);
    if (themeChoice) query.push('theme=' + themeChoice);

    document.querySelectorAll('[data-lang-link]').forEach((link) => {
      const base = link.getAttribute('data-lang-link');
      link.setAttribute('href', base + (query.length ? '?' + query.join('&') : ''));
    });
  }

  document.addEventListener('theme:change', (event) => {
    themeChoice = event.detail ? event.detail.chosen : null;
    syncLinks();
  });

  // The previews are told too, the way the theme module tells them: on the
  // src they are loaded with, and over the channel if they are already up.
  // A study whose folder carries its sample copy in both languages switches
  // it; the rest ignore the message and keep the copy they were written with.
  function tellPreviewsLang(lang) {
    document.querySelectorAll('[data-preview]').forEach((frame) => {
      const src = frame.getAttribute('data-src');
      if (src) frame.setAttribute('data-src', withParam(src, 'lang', lang));
    });
    document.querySelectorAll('[data-preview], [data-lightbox-frame]').forEach((frame) => {
      const live = frame.getAttribute('src');
      if (!live || live === 'about:blank') return;
      try {
        frame.contentWindow.postMessage(
          { source: 'interface-studies', type: 'preview:lang', lang: lang },
          '*'
        );
      } catch (err) { /* not loaded yet: the ready re-send catches it */ }
    });
  }

  function apply(lang) {
    const table = COPY[lang];
    current = lang;

    nodes.forEach((el) => {
      const base = english.get(el);
      const textKey = el.getAttribute('data-i18n');
      const ariaKey = el.getAttribute('data-i18n-aria');
      const titleKey = el.getAttribute('data-i18n-title');

      if (textKey) {
        el.textContent = table && table[textKey] ? table[textKey] : base.text;
      }
      if (ariaKey) {
        el.setAttribute('aria-label', table && table[ariaKey] ? table[ariaKey] : base.aria);
      }
      if (titleKey) {
        el.setAttribute('title', table && table[titleKey] ? table[titleKey] : base.title);
      }
    });

    document.documentElement.lang = lang;
    tellPreviewsLang(lang);
    buttons.forEach((b) => {
      b.setAttribute('aria-pressed', b.dataset.lang === lang ? 'true' : 'false');
    });

    syncLinks();

    // The lede's closing sentence is written by index.js, not by the markup,
    // so it is handed the table rather than reading a data-i18n key.
    document.dispatchEvent(new CustomEvent('lang:change', {
      detail: { lang: lang, copy: table || null }
    }));

    try { localStorage.setItem(STORE_KEY, lang); } catch (err) { /* private mode */ }
  }

  // Keep ?lang= in step with the choice. Left stale, it would win over the
  // stored value on the next reload and undo the switch.
  function keepAddress(lang) {
    try {
      const url = new URL(location.href);
      if (lang === 'da') url.searchParams.set('lang', 'da');
      else url.searchParams.delete('lang');
      history.replaceState({}, '', url);
    } catch (err) { /* file:// can refuse replaceState */ }
  }

  buttons.forEach((b) => {
    b.addEventListener('click', () => {
      apply(b.dataset.lang);
      keepAddress(b.dataset.lang);
    });
  });

  // A demo page hands the language back the same way it received it.
  const fromQuery = new URLSearchParams(location.search).get('lang');

  function stored() {
    try { return localStorage.getItem(STORE_KEY); } catch (err) { return null; }
  }

  const saved = stored();
  const initial = CAME_BACK ? saved || fromQuery : fromQuery || saved;
  if (CAME_BACK && saved) keepAddress(saved);

  // Brought back whole, with this script still where it was left.
  window.addEventListener('pageshow', (event) => {
    const now = event.persisted && stored();
    if (!now || now === current) return;
    keepAddress(now);
    apply(now === 'da' ? 'da' : 'en');
  });

  // Deferred by a microtask so every lang:change listener further down this
  // file is attached before the first one fires — otherwise script-written
  // copy like the lede's closing sentence misses the restore and stays
  // English.
  // apply() also rewrites the outgoing links, so English runs too — it has to
  // strip a ?lang= that an earlier switch left on them.
  queueMicrotask(() => apply(initial === 'da' ? 'da' : 'en'));
})();


// --- tooltips --------------------------------------------------------------
//
// A control that is only an icon says what it does on hover as well, for a
// pointer that cannot read an aria-label. The words are the control's own
// accessible name rather than a second string: the language switch rewrites
// it, and the two pause buttons rewrite theirs from state, so a title written
// into the markup would go stale the first time either moved.
// One string, copied across whenever it changes. A title that matches the
// name is not read out a second time.
(function () {
  const tipped = document.querySelectorAll('[data-tip]');
  if (!tipped.length) return;

  function tip(el) {
    const label = el.getAttribute('aria-label');
    if (label) el.setAttribute('title', label);
    else el.removeAttribute('title');
  }

  tipped.forEach(tip);
  if (!('MutationObserver' in window)) return;
  const watch = new MutationObserver((records) => {
    records.forEach((record) => tip(record.target));
  });
  tipped.forEach((el) => {
    watch.observe(el, { attributes: true, attributeFilter: ['aria-label'] });
  });
})();


// --- theme ---------------------------------------------------------------
//
// Site chrome only, like the language switch above, and for the same reason:
// a preview is its own document with its own ground, so the cards stay lit
// plates under a dark page rather than inverting with it.
//
// The answer is already on <html> by the time this runs — the head carries a
// six-line copy of the same resolution, so the first paint is not a frame of
// the wrong theme. What is left here is the toggle, the state it reports, and
// the crossfade.
//
// index.css reads the attribute and nothing else, which is what keeps the dark
// palette to one block. The system preference is resolved here rather than in
// a media query, so it is still live: until someone picks a theme, an OS
// switch made while the page is open moves the page and relabels the button.

(function () {
  const STORE_KEY = 'interface-studies:theme';
  const SWITCH_MS = 420;   // matches .is-theming in index.css

  const root = document.documentElement;
  const toggle = document.querySelector('[data-theme-toggle]');
  if (!toggle) return;

  const media = window.matchMedia
    ? window.matchMedia('(prefers-color-scheme: dark)')
    : null;

  // What the head script read, read again — not what it wrote: the attribute
  // is by then the resolved answer, and a system dark theme is not a choice
  // to keep once the OS changes.
  //
  // A demo page hands the choice back the way it received it, so the query
  // string comes first here for the same reason it does for the language.
  const valid = (v) => (v === 'dark' || v === 'light' ? v : null);

  function stored() {
    try { return valid(localStorage.getItem(STORE_KEY)); } catch (err) { return null; }
  }

  // Left stale, an older ?theme= would win over the stored one on the next
  // reload and undo the switch.
  function keep() {
    try { localStorage.setItem(STORE_KEY, chosen); } catch (err) { /* private mode */ }
    try {
      const url = new URL(location.href);
      url.searchParams.set('theme', chosen);
      history.replaceState({}, '', url);
    } catch (err) { /* file:// can refuse replaceState */ }
  }

  const fromQuery = valid(new URLSearchParams(location.search).get('theme'));
  let chosen = CAME_BACK ? stored() || fromQuery : fromQuery || stored();
  if (fromQuery) keep();

  // Brought back whole, with this script still where it was left.
  window.addEventListener('pageshow', (event) => {
    const now = event.persisted && stored();
    if (!now || now === chosen) return;
    chosen = now;
    keep();
    paint();
  });

  function shown() {
    return chosen || (media && media.matches ? 'dark' : 'light');
  }

  // The previews are separate documents as well, and a framed one is behind an
  // opaque origin over file:// — so the theme rides on the src the way it rides
  // on a demo link. Rewriting data-src rather than src is what keeps the two
  // places that load a preview (the rail on approach, quick look on open) from
  // having to know about any of this: they read data-src as they always did.
  //
  // A preview that is already loaded is told instead, over the same contract
  // the rail uses for everything else — reloading a live thumbnail to change
  // one colour would drop its animation and flash the skeleton back.
  //
  // Neither reaches a document that is loading at this moment: its src was
  // written before the switch and its listener does not exist yet, so the
  // message is dropped and the card is left on the old ground. The rail's
  // preview:ready handler re-states the theme for that case — see tellTheme.
  //
  // Every preview acts on it, and takes it the same way: --preview-ground is
  // the rail's ground rather than the component's staging, so it follows the
  // index into dark in all of them. What a folder does *beyond* moving that
  // ground is its own business — correcting an ink colour for type that sits
  // on the ground, or resting on whichever of two cards the rail is not.
  //
  // This comment described four previews as doing nothing with the theme and
  // named one that did. That stopped being true when the shared ground became
  // the contract; it is the rail reading as one set of cards, which is an
  // argument about this page and not about any study in it.
  function tellPreviews(theme) {
    document.querySelectorAll('[data-preview]').forEach((frame) => {
      const src = frame.getAttribute('data-src');
      if (src) frame.setAttribute('data-src', withParam(src, 'theme', theme));
    });

    document.querySelectorAll('[data-preview], [data-lightbox-frame]').forEach((frame) => {
      const live = frame.getAttribute('src');
      if (!live || live === 'about:blank') return;
      try {
        frame.contentWindow.postMessage(
          { source: 'interface-studies', type: 'preview:theme', theme: theme },
          '*'
        );
      } catch (err) { /* not loaded yet: the ready re-send catches it */ }
    });
  }

  function paint() {
    const theme = shown();
    root.setAttribute('data-theme', theme);
    toggle.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
    tellPreviews(theme);

    // The language module owns the outgoing links; it needs the choice, not
    // the resolved answer.
    document.dispatchEvent(new CustomEvent('theme:change', {
      detail: { theme: theme, chosen: chosen }
    }));
  }

  let settle = 0;
  toggle.addEventListener('click', () => {
    chosen = shown() === 'dark' ? 'light' : 'dark';
    keep();

    // The crossfade is hung on <html> for its own length and taken off again,
    // so the rule is not sitting on every element for the rest of the session.
    root.classList.add('is-theming');
    clearTimeout(settle);
    settle = setTimeout(() => root.classList.remove('is-theming'), SWITCH_MS);

    paint();
  });

  if (media) {
    const follow = () => { if (!chosen) paint(); };
    if (media.addEventListener) media.addEventListener('change', follow);
    else if (media.addListener) media.addListener(follow);
  }

  paint();
})();


(function () {
  const track = document.querySelector('[data-rail-track]');
  if (!track) return;

  // Enables the CSS that hides a preview until it is ready. Set from here so
  // the skeleton only ever exists while something is around to clear it.
  document.documentElement.classList.add('js');

  const CHANNEL = 'interface-studies';
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const coarse = window.matchMedia('(hover: none)');

  // Rail or list. The answer is an attribute on <html>, where the head script
  // has already put a stored choice before the first paint, and index.css
  // reads nothing else — the same arrangement the theme has. Asked fresh
  // rather than cached, so there is one place the view is and nowhere for a
  // copy of it to go stale. Up here with the other constants, because the
  // functions that ask it run during setup.
  const VIEW_KEY = 'interface-studies:view';
  const viewBtns = Array.from(document.querySelectorAll('[data-view-set]'));
  const listed = () => document.documentElement.getAttribute('data-view') === 'list';

  const prev = document.querySelector('[data-rail-prev]');
  const next = document.querySelector('[data-rail-next]');
  const driftBtn = document.querySelector('[data-rail-drift]');
  const progress = document.querySelector('[data-rail-progress]');
  const totalOut = document.getElementById('rail-total');
  const ledeHint = document.querySelector('[data-lede-hint]');

  const pieces = () => Array.from(track.children);

  // Every card in the file, and the cards the rail is currently working with.
  // The filter takes cards out of the second without touching the first, so
  // the rail re-counts around what is left while the footer goes on stating
  // how many studies there are, and the cards keep their numbers.
  const allPieces = () => Array.from(track.querySelectorAll('[data-piece]'));
  const real = () =>
    pieces().filter(
      (el) => el.matches('[data-piece]') && !el.classList.contains('is-filtered')
    );

  const pad = (n) => String(n).padStart(2, '0');

  // Order is derived from each card's own date rather than from where its block
  // sits in the file. A date is a fact about the study and does not change
  // when someone else adds one; a position is not, and two sessions adding a
  // card at the front at the same time is exactly how a hand-kept order goes
  // wrong — git merges both and the winner is whichever way the merge fell.
  //
  // data-date is the key. Without it the folder name is the fallback, which is
  // YYYY-MM-slug and so carries a month and no day — a dated card therefore
  // sorts ahead of an undated one in the same month, which is the right way
  // round for a card whose date nobody wrote down.
  function orderKey(piece) {
    if (piece.dataset.date) return piece.dataset.date;
    const frame = piece.querySelector('[data-preview]');
    const src = frame
      ? frame.getAttribute('data-src') || frame.getAttribute('src') || ''
      : '';
    const found = /(\d{4})-(\d{2})-/.exec(src);
    return found ? found[1] + '-' + found[2] : '';
  }

  function order() {
    const list = real();
    const sorted = list.slice().sort((a, b) => {
      const ka = orderKey(a);
      const kb = orderKey(b);
      return ka === kb ? 0 : ka < kb ? 1 : -1;
    });

    // Array.prototype.sort is stable, so cards sharing a date keep the order
    // they were written in. And nothing is moved unless the order actually
    // differs: re-inserting an iframe reloads it, and the authored order is
    // usually already right, so the common case touches no DOM at all.
    if (sorted.every((piece, n) => piece === list[n])) return;

    // Before the first of the slots, so every study lands ahead of all three
    // and the three keep the order they are written in.
    const ghost = track.querySelector('.piece--ghost');
    sorted.forEach((piece) => track.insertBefore(piece, ghost));
    // Mandatory snap re-snaps to the card that was first before the move, so
    // the ring would take its home from a position one card too far. Back to
    // the start of the row, which is where the newest card now is.
    track.scrollLeft = 0;
  }

  // Card numbers are positional, so they are written from the list rather than
  // typed into it. Hand-maintained they were a second source of truth for
  // something the DOM order already says, and every study added above an
  // existing one silently invalidated all the numbers below it. Run once: the
  // list is static, and sync() is on the scroll path.
  // A card's number is its place in the whole set, newest first, and the
  // filter does not change it: numbered from what the rail was showing, the
  // inked plate was 04 with every type and 01 under "Card", and a catalogue
  // number that moves is not one.
  function number() {
    allPieces().forEach((piece, n) => {
      const out = piece.querySelector('.piece__no');
      if (out) out.textContent = pad(n + 1);
    });
  }

  // --- preview messaging ------------------------------------------------

  // Same-origin is not guaranteed: opened over file://, each document gets an
  // opaque origin, so '*' is the only target that lands. Nothing secret is
  // being sent, and previews validate the shape on the way in.
  function tell(piece, active) {
    const frame = piece.querySelector('[data-preview]');
    if (!frame || !frame.contentWindow) return;
    if (active) piece.dataset.active = 'true';
    else delete piece.dataset.active;
    // Before the message when starting, after it when stopping: the preview has
    // to be running to play its open state, and has to still be running to play
    // its way back out of it.
    if (active) syncPause(piece);
    frame.contentWindow.postMessage(
      { source: CHANNEL, type: 'preview', active: active },
      '*'
    );
    if (!active) syncPause(piece);
  }

  // Every animation in every loaded preview stops for the length of a gesture.
  //
  // A same-origin iframe shares this page's main thread, so a thumbnail that
  // keeps animating while the rail is being dragged is animating against the
  // drag, on the thread the drag needs. Measured on a throttled phone profile,
  // a two-card drag with the pause taking effect against the same drag with it
  // defeated: 446 style recalcs against 175. The frame-timing half of that
  // measurement stopped reproducing on the machine it was taken on, so the
  // recalc count is what this claim rests on, and a real phone is the test.
  //
  // Telling a preview it is inactive does not do this and never did — that
  // puts it in its resting state, and a resting state still animates. Measured
  // the same way, sending active:false to all five changed nothing.
  //
  // Pausing rather than unloading is what keeps a card's animation from
  // starting over every time it comes back: the document is still there and
  // the animations pick up where they were.
  let pausedAll = false;

  // `reason` is why, and a preview may use it to tell the three apart. They are
  // not the same thing to a preview that does work of its own on a timer: a
  // gesture must not hitch and an off-screen card is work for nobody, but the
  // drift is the steady state with the card on screen and being looked at.
  // Measured at 13 times the rate any preview actually swaps at — 100 swap
  // events in 25 seconds against none — a variant swap moves no part of the
  // drift's frame distribution at 1x or at 4x. What it does not license is
  // animating through the drift, which is a per-frame cost and is what the
  // numbers above this function rule out.
  //
  // Additive: a preview that reads `paused` and ignores `reason` behaves
  // exactly as it did before this existed, which is what every other folder
  // does.
  function pausePreview(piece, reason) {
    const frame = piece.querySelector('[data-preview]');
    if (!frame || !frame.contentWindow) return;
    frame.contentWindow.postMessage(
      { source: CHANNEL, type: 'preview:pause', paused: !!reason, reason: reason || '' },
      '*'
    );
  }

  // A preview animates when it is the card being read, or when a pointer is on
  // it. Everything else is paused, however close to the scrollport it sits.
  //
  // Proximity used to be the rule, and it was the wrong one: a preview woke a
  // scrollport before it arrived, so a card a third of the way onto the screen
  // was already running its open state, and a component that introduces itself
  // on load — the plate that inks its own line drawing — did the introducing
  // while it was still off to the side. By the time it was yours to look at,
  // the thing worth seeing had happened next to it.
  //
  // Loading is still early, and deliberately: the document has to exist and be
  // parsed before the card lands, or you watch it arrive instead. It just
  // arrives stopped. A paused animation holds at its first frame, so the entry
  // plays on arrival rather than having played on approach.
  // How long a freshly loaded preview may run before the pause takes it. Long
  // enough for the slowest entry in the set: the inked plate's line drawing is
  // 520ms with up to 570ms of stagger behind it.
  const SETTLE_IN = 1200;

  // When this page's own previews were born, so the first pass can be told
  // apart from a card scrolling into view later.
  const bornAt = performance.now();

  // Nothing of it within the scrollport. Costs a pair of rects, and is only
  // read when a preview announces itself.
  //
  // In the list the scrollport is the page: every row sits across the whole
  // track, so the sideways test would call all of them on screen, and a row
  // below the fold would go on running its field for nobody.
  function offScreen(piece) {
    const r = piece.getBoundingClientRect();
    if (listed()) return r.bottom <= 0 || r.top >= window.innerHeight;
    const tr = track.getBoundingClientRect();
    return r.right <= tr.left || r.left >= tr.right;
  }

  // One timer per card for the settling-in grace. Declared up here with the
  // rest of the grace: dropPreview ends a grace and runs during setup, so a
  // const further down the file would be a TDZ error on that path.
  const arrivals = new WeakMap();

  function endGrace(piece) {
    clearTimeout(arrivals.get(piece));
    arrivals.delete(piece);
    if (piece.dataset.arriving !== 'true') return;
    delete piece.dataset.arriving;
    syncPause(piece);
  }

  // Whether each card is on screen, so a card coming into view on a still rail
  // starts and one leaving stops. Only the ones that changed are told, and the
  // rects cost the same order as activeIndex's, which sync already pays.
  function syncVisibility() {
    real().forEach((piece) => {
      const seen = offScreen(piece) ? 'false' : 'true';
      if (piece.dataset.seen === seen) return;
      piece.dataset.seen = seen;
      syncPause(piece);
    });
  }

  // Returns the reason a card is held, or '' for running. It always tested
  // three separate causes and threw the answer away at the boundary; naming
  // them costs nothing here and is the whole of what the preview needs.
  function wantPaused(piece) {
    if (pausedAll) return 'gesture';                   // the rail is moving
    if (piece.dataset.active === 'true') return '';    // hovered, focused, handed off
    // A component that draws itself on load has nothing on screen until it has
    // done so, and paused at its first frame that is an empty card. Loading
    // happens a scrollport out, so this runs itself off screen and what arrives
    // is the finished drawing rather than the drawing being made.
    if (piece.dataset.arriving === 'true') return '';
    // Nothing to see. A loaded card a scrollport away would otherwise go on
    // running its field forever for nobody, which is the whole of what this
    // saves once the rail is still.
    if (offScreen(piece)) return 'offscreen';
    // While the rail drifts, the card at the mark runs and the rest do not.
    // The drift writes scrollLeft from a frame callback, so a field animating
    // under it is animating on the thread it needs, and five of them at once
    // cost it plainly: measured on a throttled phone profile, the drift's
    // median frame went 16.7ms to 33.3ms with every resting field live, 25
    // dropped frames in 700 against 457.
    //
    // Holding all of them was the first answer and it was too much. `handoff`
    // is a coarse-pointer path — it is what stands in for hover where there is
    // none — so on a desktop no card is ever `active` from the mark, and the
    // rail drifts for all but the seconds a pointer is resting on it. That
    // left the resting fields paused essentially always, which is the whole of
    // what they are for.
    if (drift === 'on') {
      // The card on its way in runs too. A field held at its first frame while
      // it crosses the screen and only starting once it lands reads as broken
      // rather than as resting — the study people notice this on is the one
      // whose whole subject is a wave, and a wave that begins on arrival has
      // already missed its entrance.
      //
      // One extra card and no more. Every visible card running takes the
      // drift's median frame from 16.7ms to 33.3ms on a throttled phone
      // profile; this keeps the median and spends only headroom. The rail's
      // own motion is untouched either way — it integrates dt, so the rendered
      // advance stays even: 0 stalled frames in 599 and sub-pixel variance,
      // measured. And a finger landing mid-drift still hushes in 14ms against
      // 13, so nothing is waiting on the thread this spends.
      if (piece.dataset.next === 'true') return '';
      return (onMark && piece.classList.contains('is-active')) ? '' : 'drift';
    }
    // On screen and the rail is still: it rests, and a resting state is still
    // a state.
    return '';
  }

  // Keyed on the reason rather than on the boolean, which matters and is easy
  // to get wrong: a card held for the drift that a finger then grabs stays
  // `paused: true` throughout, so a cache keyed on the boolean would never
  // post the change — and a preview that swaps through the drift would go on
  // swapping through the gesture, which is the one thing the pause is for.
  function syncPause(piece) {
    const frame = piece.querySelector('[data-preview]');
    if (!frame || frame.dataset.loaded !== 'true') return;
    const want = wantPaused(piece);
    if (frame.dataset.pausedWhy === want) return;
    frame.dataset.pausedWhy = want;
    pausePreview(piece, want);
  }

  function pauseAll(paused) {
    if (paused === pausedAll) return;
    pausedAll = paused;
    refreshPause();
  }

  // The drift starting or stopping changes the answer for every card at once,
  // the way a gesture does. Cheap: syncPause posts only where the answer moved.
  function refreshPause() {
    real().forEach(syncPause);
  }

  // A preview may not have parsed its listener yet when the pointer arrives,
  // so re-send once it announces itself.
  window.addEventListener('message', (event) => {
    const data = event.data;
    if (!data || data.source !== CHANNEL || data.type !== 'preview:ready') return;

    const piece = real().find((el) => {
      const frame = el.querySelector('[data-preview]');
      return frame && frame.contentWindow === event.source;
    });
    if (!piece) return;
    // Announced, so not unavailable — however late it came.
    const announced = piece.querySelector('[data-preview]');
    if (announced) announced.dataset.announced = 'true';
    piece.classList.remove('is-stalled');
    // Always, not only on the first pass: markReady is a one-shot, and the
    // ready message is the one moment a preview is known to be listening.
    tellScale(piece.querySelector('[data-preview]'), cardScale());
    tellTheme(piece.querySelector('[data-preview]'));
    tellLang(piece.querySelector('[data-preview]'));
    // Including the pause, and for the same reason. A document that has just
    // announced itself is holding none of the state the index thinks it is —
    // markReady would return early on a card that is already ready and never
    // reach it, which left a fresh preview animating through a gesture that
    // every other card had stopped for.
    const held = piece.querySelector('[data-preview]');
    if (held) delete held.dataset.pausedWhy;
    syncPause(piece);
    markReady(piece);
  });

  // What a card multiplies its preview by. Breakpoint-driven, so it is read
  // fresh rather than cached. The list's thumbnail is its own pair of tokens,
  // --list-thumb and --list-scale, and a much smaller factor: a hairline sized
  // in device pixels is a fifth of what it asked for there, which is exactly
  // what the message exists to say.
  function cardScale() {
    const v = parseFloat(
      getComputedStyle(document.documentElement)
        .getPropertyValue(listed() ? '--list-scale' : '--preview-scale')
    );
    return v > 0 ? v : 1;
  }

  function tellScale(frame, scale) {
    if (!frame || !frame.contentWindow || !(scale > 0)) return;
    frame.contentWindow.postMessage(
      { source: CHANNEL, type: 'preview:scale', scale: scale },
      '*'
    );
  }

  // Which theme the rail is in, re-sent at the one moment a preview is known
  // to be listening.
  //
  // The theme arrives twice over — as ?theme= on the src a preview is loaded
  // with, and as preview:theme if the index is switched while it is already on
  // screen — and between the two sits the case neither covers: a document that
  // is loading right now. Its src was written before the switch, so it carries
  // the old theme; the message that would correct it lands in a document that
  // has not parsed its listener yet, and is dropped. The card is then on the
  // wrong ground for as long as it stays loaded, which is until the rail drops
  // it — the rest of the session, at the current margins.
  //
  // Toggling during the page's own first pass strands the whole rail that way;
  // toggling later strands whichever card the drift happened to be loading.
  // That is the "not all of them" shape of it.
  //
  // So theme joins the scale and the pause as state the ready message
  // re-states. <html>'s own attribute is the source read, because it is where
  // the theme module has already resolved the stored choice, the query string
  // and the system preference into one answer.
  function tellTheme(frame) {
    if (!frame || !frame.contentWindow) return;
    const theme =
      document.documentElement.getAttribute('data-theme') === 'dark'
        ? 'dark'
        : 'light';
    frame.contentWindow.postMessage(
      { source: CHANNEL, type: 'preview:theme', theme: theme },
      '*'
    );
  }

  // The language, re-stated at the same moment and for the same reason as the
  // theme: a document loading when the switch happened was handed the old one
  // on its src and missed the message. <html lang> is where the language
  // module has already resolved the choice. A preview whose folder has not
  // translated its sample copy ignores it.
  function tellLang(frame) {
    if (!frame || !frame.contentWindow) return;
    frame.contentWindow.postMessage(
      { source: CHANNEL, type: 'preview:lang', lang: document.documentElement.lang === 'da' ? 'da' : 'en' },
      '*'
    );
  }

  function markReady(piece) {
    if (piece.classList.contains('is-ready')) return;
    // A card that has been dropped since is holding about:blank, and the
    // backstop below outlives the load it was set for — so readiness is
    // checked against the frame rather than taken on trust.
    const held = piece.querySelector('[data-preview]');
    if (held && held.dataset.loaded !== 'true') return;
    piece.classList.add('is-ready');
    tellScale(piece.querySelector('[data-preview]'), cardScale());
    // Loads drain when the hand lifts, so one can arrive while the step that
    // follows is still running. It joins the others paused rather than being
    // the one card animating through the landing.
    // ...but not before it has had SETTLE_IN to reach its resting state, which
    // for a component that draws itself is the difference between a thumbnail
    // and an empty frame.
    //
    // Off screen, or on the page's own first pass. A card you can see follows
    // the read mark like every other card does — the grace is for the one
    // arriving from outside, and granting it to a card already a third onto the
    // screen is the thing the read mark exists to prevent. Loading starts a
    // scrollport out, so off screen is the ordinary case; what it rules out is
    // the load that drains late enough in a step that the card has come into
    // view under it.
    //
    // The first pass is the exception because nothing has been read yet: the
    // whole rail arrives at once and the second card is a third on screen
    // whatever the rail does, so holding it at its first frame is not a card
    // introducing itself early — it is a card that never introduced itself at
    // all, and under the drift it sits there empty for ten seconds. A component
    // drawing itself while the page loads is the page loading.
    if (offScreen(piece) || performance.now() - bornAt < SETTLE_IN) {
      piece.dataset.arriving = 'true';
      clearTimeout(arrivals.get(piece));
      arrivals.set(piece, setTimeout(() => endGrace(piece), SETTLE_IN));
    }
    syncPause(piece);
    if (piece.dataset.active === 'true') tell(piece, true);
  }

  // --preview-scale changes at the breakpoint, and the factor changes with the
  // view, so every card that already took a factor has to be told the new one.
  // Every card, not only the ones the filter left: a filtered card is still a
  // loaded document, and it comes back at whatever factor it was last told.
  let scaleSent = cardScale();
  function rescale() {
    const now = cardScale();
    if (now === scaleSent) return;
    scaleSent = now;
    allPieces().forEach((piece) => {
      if (piece.classList.contains('is-ready')) {
        tellScale(piece.querySelector('[data-preview]'), now);
      }
    });
  }
  window.addEventListener('resize', rescale);

  // --- loading a preview ------------------------------------------------

  // Readiness has to survive a missed event. This script runs after the
  // iframes in document order, so a preview that loaded fast has already
  // fired 'load' with nothing listening — and over file:// its readyState is
  // unreadable behind an opaque origin. Hence three routes and a backstop:
  // whatever happens, the skeleton lifts. The backstop starts when the load
  // does, not when the page does, or a card still waiting its turn would have
  // its skeleton lifted off an empty frame.
  function watchLoad(piece) {
    const frame = piece.querySelector('[data-preview]');
    if (!frame) { markReady(piece); return; }

    frame.addEventListener('load', () => markReady(piece));

    try {
      const doc = frame.contentDocument;
      // A frame whose src has not been set yet still holds about:blank, which
      // reports complete. Marking ready on it spends the one re-tell of
      // `active` on a document that is about to be replaced.
      if (doc && doc.readyState === 'complete' && doc.URL !== 'about:blank') markReady(piece);
    } catch (err) {
      /* opaque origin — fall through to the backstop */
    }

    clearTimeout(readyTimers.get(piece));
    readyTimers.set(piece, setTimeout(() => markReady(piece), 2000));

    // The backstop lifts the skeleton whatever happened, so a preview that
    // failed — a 404, a script error, a network that gave up — used to show
    // an empty frame or a server's error page inside the card. Every preview
    // announces itself with preview:ready once its listener is live, so one
    // that has not after STALL_MS is called unavailable, quietly, and the
    // card's title still opens the study. A late announcement takes it back.
    //
    // Counted from the document's load, not from the src being set: the
    // frames load lazily, and a card off to the right holds its src without
    // loading anything until it nears the viewport — timed from the src, two
    // healthy cards were called unavailable before they had started. A 404
    // and a script that throws both still fire load, so both are caught.
    clearTimeout(stallTimers.get(piece));
    piece.classList.remove('is-stalled');
    frame.addEventListener('load', () => {
      const src = frame.getAttribute('src');
      if (!src || src === 'about:blank') return;
      clearTimeout(stallTimers.get(piece));
      stallTimers.set(piece, setTimeout(() => {
        if (frame.dataset.announced !== 'true') piece.classList.add('is-stalled');
      }, STALL_MS));
    }, { once: true });
  }

  const STALL_MS = 5000;
  const stallTimers = new WeakMap();

  // Every card on this page is a live component, which is the point of the
  // index and also what it costs: five studies is six documents, and one of
  // those thumbnails alone runs 289 dots on their own animations — on screen
  // or not, for as long as the page is open. That does not stay affordable as
  // the set grows, and the rail drifting means every card eventually arrives.
  //
  // So a preview loads when it comes near the rail's scrollport and is dropped
  // again once it is well past. Two margins rather than one, because a single
  // boundary is something a card can sit on and flap across: it comes alive a
  // card-width before it arrives and is not released until it is two
  // card-widths gone, so ordinary scrolling never crosses both.
  //
  // The src lives in data-src, which means no previews at all without
  // JavaScript. The index already needs it for the rail's order, its numbers
  // and its counts, so this does not lose a working page that existed.
  // One backstop per card, so dropping a preview can cancel the one its load
  // set going.
  const readyTimers = new WeakMap();

  // Spinning up a document costs a frame — measured: a preview's src changing
  // on one frame and the next one arriving 30ms late. At rest that is a hitch
  // nobody is looking at, but mid-gesture it lands in the middle of the motion,
  // and with the margins as tight as they are a drag across two cards used to
  // set off two or three of them. So while a gesture is in flight the work is
  // remembered rather than done, and the rail catches up the moment it settles.
  const waiting = new Set();

  // Declared here rather than beside land(), which is far below: gesturing()
  // is called from loadPreview, and loadPreview runs synchronously during setup
  // on a browser with no IntersectionObserver. A `let` declared after this
  // point would be a ReferenceError on that path.
  let landing = false;
  let landTimer = 0;
  let quietPoll = 0;

  function gesturing() {
    return touching || dragging || landing || stepFrame !== 0;
  }

  // The two halves settle at different moments, because they are waiting on
  // different things. A load only has to be off the finger: started when the
  // hand lifts, it runs under the step that follows and the card is ready
  // before it has finished arriving — where waiting for the step to end left
  // the landed card showing its skeleton for a quarter of a second, all of it
  // after the movement had stopped. Playing waits for the step, because that
  // is the expensive one and the step is still motion.
  function drainWork() {
    if (!waiting.size) return;
    const due = Array.from(waiting);
    waiting.clear();
    due.forEach((job) => job());
  }

  function settleWork() {
    // Where the rail actually stopped, not where it was when the step was
    // planned. sync is coalesced onto a frame, so currentActive can still be
    // the card the gesture started from — which is how a card a third on screen
    // and a full card off the mark ended up being told to perform, and stayed
    // that way at rest. Reading it again here costs one layout per settle.
    sync();
    // handoff before the unpause: it is what stops the card being left behind
    // and starts the one that landed, and unpausing first would let the old
    // card — still holding dataset.active — run for the frames in between.
    if (onMark) handoff();
    pauseAll(false);
    drainWork();
  }

  function loadPreview(piece) {
    const frame = piece.querySelector('[data-preview]');
    if (!frame || frame.dataset.loaded === 'true') return;
    const src = frame.getAttribute('data-src');
    if (!src) return;

    if (gesturing()) {
      waiting.add(() => loadPreview(piece));
      return;
    }

    frame.dataset.loaded = 'true';
    watchLoad(piece);
    frame.setAttribute('src', src);
  }

  function dropPreview(piece) {
    const frame = piece.querySelector('[data-preview]');
    if (!frame || frame.dataset.loaded !== 'true') return;

    // Deferred for the same reason: blanking a frame is a repaint of the card,
    // and a card repainting under a moving finger is the thing being fixed.
    if (gesturing()) {
      waiting.add(() => dropPreview(piece));
      return;
    }

    delete frame.dataset.loaded;
    delete frame.dataset.pausedWhy;
    delete piece.dataset.seen;
    endGrace(piece);
    clearTimeout(readyTimers.get(piece));
    clearTimeout(stallTimers.get(piece));
    piece.classList.remove('is-stalled');
    delete frame.dataset.announced;
    // The skeleton comes back with it: the card is about to hold a blank
    // document, and lifting the cover off that is worse than covering it.
    piece.classList.remove('is-ready');
    delete piece.dataset.active;
    frame.setAttribute('src', 'about:blank');
  }

  // Two bands now, and neither decides whether a preview animates — the read
  // mark does that, in wantPaused. These only decide whether the document
  // exists.
  //
  // Loading starts a full scrollport out, where it used to start a quarter of
  // one. A quarter put the load a third of a card before the card arrived, so
  // you watched it happen. A load has to finish before it is looked at, which
  // means starting well before, and it can afford to: an off-mark preview is
  // paused, so a document that exists early costs nothing but its memory.
  //
  // Unloading is a ceiling rather than a routine — a handful of documents is
  // fine to hold, five hundred would not be. At this margin nothing in the
  // current set ever reaches it.
  if ('IntersectionObserver' in window) {
    const near = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) loadPreview(e.target); }),
      { root: track, rootMargin: '0px 100% 0px 100%' }
    );

    const gone = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (!e.isIntersecting) dropPreview(e.target); }),
      { root: track, rootMargin: '0px 600% 0px 600%' }
    );

    allPieces().forEach((piece) => { near.observe(piece); gone.observe(piece); });
  } else {
    // No observer: load the lot, which is what the page did before.
    allPieces().forEach(loadPreview);
  }

  // --- hover and focus --------------------------------------------------

  // Which card the pointer is on, or null. The demo below needs it for two
  // different questions — whether to run at all, and whether the card it is
  // holding has since been taken over by a reader — and neither can be asked
  // of `:hover`: a card that performs can move its own box out from under a
  // stationary cursor, so the pseudo-class goes stale exactly when the answer
  // matters. What the pointer last entered is the honest record.
  let hoveredPiece = null;

  real().forEach((piece) => {
    piece.addEventListener('pointerenter', () => {
      if (coarse.matches) return;   // touch drives this off the active card
      hoveredPiece = piece;
      // A reader is pointing, so the whole wave ends — not just this card.
      // With several performing at once, leaving the others open under a hand
      // that has arrived is the rail carrying on over the top of them. The one
      // being entered is dropped rather than closed: it is about to be told to
      // perform anyway, and the demo's own release would later turn off a
      // state the pointer is still holding.
      demoClear(piece);
      tell(piece, true);
    });
    piece.addEventListener('pointerleave', () => {
      if (coarse.matches) return;
      if (hoveredPiece === piece) hoveredPiece = null;
      tell(piece, false);
      // A full beat before the rail demonstrates anything again. Without it
      // the retry is the next thing to run — measured, the same card opened
      // again 500ms after the pointer left and sat there for its whole hold,
      // which reads as the card following the cursor off rather than as the
      // rail carrying on by itself.
      demoSoon(DEMO_REST);
    });
    piece.addEventListener('focusin', () => { demoClear(piece); tell(piece, true); });
    piece.addEventListener('focusout', (event) => {
      if (!piece.contains(event.relatedTarget)) tell(piece, false);
    });
  });

  // --- the rail demonstrates itself -------------------------------------

  // Every few seconds the cards on screen perform, the way they would under a
  // pointer, and settle back. The card at the read mark leads and the rest
  // follow a beat apart, so it reads as a wave crossing the rail rather than
  // as everything flashing at once.
  //
  // It exists because of an asymmetry nobody would guess from the code:
  // `handoff` is what tells a card at the mark to perform, and it returns
  // early unless `coarse.matches`. On a phone the card being read introduces
  // itself; on a desktop no card is ever told to perform except by a pointer
  // already on it. So the rail a desktop reader watches drift past is five
  // resting states, and the thing each study is actually about — the panel
  // that rises, the toolbar that morphs, the plate that re-inks — is invisible
  // until they happen to point at one. The drift moves the cards; it does not
  // show what they do.
  //
  // The studies whose resting state already animates are what this is measured
  // against: the gradient field and the dot field look alive on the rail on
  // their own, and a card whose whole subject is a hover behaviour read as
  // broken sitting still next to them.
  const DEMO_EVERY = 6000;
  // Long enough to read. The slowest open state in the set settles inside a
  // second, so this is the entry, a beat to look at it, and the way back out.
  const DEMO_HOLD = 2200;
  // Between one card starting and the next, and it is the hold: a relay, one
  // card performing at a time, the next opening as the last one closes. Not
  // decoration either way — a performing card is an unpaused card, and every
  // card starting at once is every preview restyling at once.
  //
  // It was 850, a ripple: three cards open at the peak and a wave across four
  // spending 4.75s of every 6, so something was nearly always moving and the
  // rail read as several things happening at once rather than one card being
  // shown. As a relay the only overlap is the hand-off, one card closing while
  // the next opens. A wave across four now takes 8.8s, and the quiet after it
  // is DEMO_REST as before.
  const DEMO_STAGGER = DEMO_HOLD;
  // A beat that could not run asks again on this rather than waiting out the
  // full gap. Everything it waits on — a pointer gone, the overlay closed, a
  // gesture ended — arrives without announcing itself.
  const DEMO_RETRY = 900;
  // The quiet between one wave and the next. Floored at the retry so that
  // shortening the period below the hold cannot leave the rail never closing.
  const DEMO_REST = Math.max(DEMO_RETRY, DEMO_EVERY - DEMO_HOLD);
  // Substantially on screen, not merely intersecting. This is what is left of
  // the rule that nothing performs before the mark, and it is the half of it
  // that was load-bearing: what went wrong when proximity decided performing
  // was a card a third of the way in running its open state, so the thing
  // worth seeing happened off to the side and was over by the time the card
  // was yours to look at. A card three quarters in is not arriving, it is
  // there.
  const DEMO_SHOWN = 0.75;

  // The cards this is holding open, each with its own release, and the starts
  // still queued behind the stagger.
  const demoHeld = new Map();
  let demoStarts = [];
  let demoNextTimer = 0;

  function demoSoon(delay) {
    clearTimeout(demoNextTimer);
    demoNextTimer = setTimeout(demoTick, delay);
  }

  function demoShown(piece) {
    const tr = track.getBoundingClientRect();
    const r = piece.getBoundingClientRect();
    if (!r.width) return false;
    const shown = Math.min(r.right, tr.right) - Math.max(r.left, tr.left);
    return shown / r.width >= DEMO_SHOWN;
  }

  // Mark first, then the rest in ring order. The mark leads because it is the
  // card being read, and it is exempt from the visibility test rather than
  // filtered by it: the mark is whichever card has arrived, which under the
  // drift can be one the rail has already carried most of the way off. Held to
  // the same three quarters it dropped out of its own wave and a card behind it
  // performed instead — measured, a wave at 63s with the mark nowhere in it.
  // The card being read performs; that is what the mark means.
  function demoCards() {
    const mark = real()[currentActive];
    const list = real().filter(function (piece) {
      return piece !== mark && demoShown(piece) && piece.dataset.active !== 'true';
    });
    if (!mark || mark.dataset.active === 'true') return list;
    return [mark].concat(list);
  }

  function demoStart(piece) {
    // Between the queue and here a reader may have arrived, or the rail may
    // have carried the card off. Both are re-asked rather than trusted from
    // when the wave was planned.
    // Re-asked rather than trusted, with the mark exempt here too — it is the
    // card being read wherever the rail has got to.
    if (!demoable()) return;
    if (piece !== real()[currentActive] && !demoShown(piece)) return;
    if (piece.dataset.active === 'true') return;
    demoHeld.set(piece, setTimeout(function () { demoStop(piece); }, DEMO_HOLD));
    // This is also what unpauses it: wantPaused returns false for a card whose
    // dataset.active is set, and tell() calls syncPause before posting. So a
    // performing card is a live card, which is the cost the stagger spreads.
    tell(piece, true);
  }

  // The hold is up, or something moved underneath it.
  function demoStop(piece) {
    clearTimeout(demoHeld.get(piece));
    demoHeld.delete(piece);
    // Never turn off a state a reader is holding. Both halves are checked here
    // rather than trusted from when the hold began: a pointer can arrive
    // mid-hold, and focus can move without a pointerenter at all.
    if (hoveredPiece === piece) return;
    if (piece.contains(document.activeElement)) return;
    tell(piece, false);
  }

  // A pointer or focus has taken this card. Forget it without turning it off —
  // whoever took it owns its state now.
  function demoDrop(piece) {
    if (!demoHeld.has(piece)) return;
    clearTimeout(demoHeld.get(piece));
    demoHeld.delete(piece);
  }

  // The rail has carried a held card most of the way off. Only those close,
  // which is what separates this from demoClear: the mark moving does not
  // invalidate a wave that was never only the mark's, and clearing on every
  // mark change would truncate nearly every wave the drift ever sees.
  function demoPrune() {
    const mark = real()[currentActive];
    Array.from(demoHeld.keys()).forEach(function (piece) {
      if (piece !== mark && !demoShown(piece)) demoStop(piece);
    });
  }

  // End the wave: the queue, and everything it is holding. `keep` is a card a
  // reader has just taken, dropped rather than closed under them.
  function demoClear(keep) {
    demoStarts.forEach(clearTimeout);
    demoStarts = [];
    Array.from(demoHeld.keys()).forEach(function (piece) {
      if (piece === keep) demoDrop(piece);
      else demoStop(piece);
    });
    demoSoon(DEMO_REST);
  }

  function demoable() {
    // A list is not a rail, and nothing in it performs unasked: it is where a
    // reader goes to look something up, and a wave running down it is the
    // page moving under the thing being read.
    if (listed()) return false;
    // Touch has handoff, which holds the mark's card performing for as long as
    // it is the mark's. Nothing to add there, and a second source of `active`
    // on the same card would fight it.
    if (coarse.matches) return false;
    // Content that performs unasked is the whole of what the preference is
    // about — the same test `driftsUnasked` makes for the drift. A pointer
    // still works, which is the half the preference does not forbid.
    if (reduced.matches) return false;
    if (document.hidden) return false;
    // A reader is pointing at the rail; hover is the truth while they are.
    if (hoveredPiece) return false;
    // Quick look is open. Its own frame runs the component with real hover and
    // steps its variants on a timer of its own, and the rail behind the scrim
    // is not being looked at — performing there is work on the thread the
    // overlay is using.
    if (document.body.classList.contains('is-locked')) return false;
    // A drag, a step or a landing. The drift is deliberately not in this: a
    // card three quarters on screen is there to be looked at whether or not
    // the rail is still carrying it.
    return !gesturing();
  }

  function demoTick() {
    demoNextTimer = 0;
    if (demoHeld.size || demoStarts.length) return;   // a wave is still out
    if (!demoable()) { demoSoon(DEMO_RETRY); return; }
    const cards = demoCards();
    if (!cards.length) { demoSoon(DEMO_RETRY); return; }
    demoStarts = cards.map(function (piece, i) {
      return setTimeout(function () {
        // Starts fire in order, so the last one is what empties the queue —
        // demoTick reads its length to know a wave is still going out.
        if (i === cards.length - 1) demoStarts = [];
        demoStart(piece);
      }, i * DEMO_STAGGER);
    });
    // The wave is over once the last card's hold is up; the rest follows that.
    demoSoon((cards.length - 1) * DEMO_STAGGER + DEMO_HOLD + DEMO_REST);
  }

  demoSoon(DEMO_REST);

  // --- type filter ------------------------------------------------------

  // The type is stated once per card, in the key on its badge — `type.card`,
  // `type.navigation`. This row reads that key rather than adding a second
  // place to say it, which also means a study of a new type needs nothing
  // added here: the row is built from whatever the cards declare.
  //
  // Ordered by how many carry each type, then alphabetically, so the row leads
  // with the part of the set you are most likely to want and does not
  // reshuffle itself every time a study is added.
  const filterRow = document.querySelector('[data-rail-filter]');
  const filterSelect = document.querySelector('[data-rail-filter-select]');
  const filterValue = document.querySelector('[data-rail-filter-value]');
  const ghosts = Array.from(track.querySelectorAll('.piece--ghost'));

  const FILTER_ALL = '*';

  // All is the only label the filter owns — every other option borrows a
  // card's badge text — so its English lives here with the nav labels rather
  // than in markup index.js never sees again. The i18n module reads the
  // document once at start-up; options built afterwards are not in that list
  // and are re-labelled on the lang:change below instead.
  const FILTER_EN = {
    'filter.all': 'All',
    'filter.technique': 'Technique',
    'tech.css-only': 'CSS-only',
    'tech.svg': 'SVG',
    'tech.webgl': 'WebGL',
    'tech.web-audio': 'Web Audio',
    'tech.view-transitions': 'View Transitions',
    'tech.container-queries': 'Container queries',
    'tech.backdrop-filter': 'Backdrop filter',
    'tech.tokens': 'Design tokens',
    'tech.css-trig': 'CSS trig',
    'tech.blend-modes': 'Blend modes'
  };

  // A study's techniques, by hand on its card as data-tech, the way its type
  // is on its badge: what a reader lifting one technique filters by, where the
  // type is what the study is. The filter offers them as a second group, with
  // "tech:" on the value to keep the two apart, and the card states them in a
  // line of its own under the note.
  const TECH = 'tech:';
  const techsOf = (piece) => (piece.dataset.tech || '').split(/\s+/).filter(Boolean);
  const techLabel = (key) => filterText('tech.' + key) || key;

  let filterType = FILTER_ALL;
  let filterCopy = null;

  function filterText(key) {
    return (filterCopy && filterCopy[key]) || FILTER_EN[key];
  }

  function typeOf(piece) {
    const badge = piece.querySelector('.piece__type');
    const key = badge ? badge.getAttribute('data-i18n') || '' : '';
    return key.startsWith('type.') ? key.slice(5) : '';
  }

  // The label an option shows: the card's own badge text, so English comes
  // from the markup and Danish from the table the rest of the page uses, and
  // the filter never holds a type name of its own in either language.
  function typeLabel(type) {
    const piece = allPieces().find((el) => typeOf(el) === type);
    const badge = piece && piece.querySelector('.piece__type');
    return badge ? badge.textContent.trim() : type;
  }

  function applyFilter() {
    allPieces().forEach((piece) => {
      const hit = filterType === FILTER_ALL
        || (filterType.startsWith(TECH)
          ? techsOf(piece).includes(filterType.slice(TECH.length))
          : typeOf(piece) === filterType);
      // A class, not the hidden attribute: .piece sets its own display, and an
      // author rule beats the UA rule [hidden] leans on.
      piece.classList.toggle('is-filtered', !hit);
    });

    // "Next one goes here" is about the set, not about one type of it.
    // All of them. A filter narrows the rail to one type, and a forthcoming
    // slot has no type to be narrowed to.
    ghosts.forEach((el) => el.classList.toggle('is-filtered', filterType !== FILTER_ALL));

    renderFilterValue();

    // The rail is a different length now: number it, put it back at the
    // start, rebuild the row the loop cycles through, and let sync() redo the
    // count and the progress. Filtering to a type small enough that the row no
    // longer covers the viewport takes the loop and the drift with it, which
    // is what syncDriftBtn reads.
    number();
    rebuildRing();

    // Not restarted here: the filter handler stops the drift on purpose, and a
    // row that becomes loopable again on the way back to "All" is not a reason
    // to override that. The control is what offers it back.
    syncDriftBtn();
    sync();
  }

  // How many cards of each type, and the order the types are listed in:
  // commonest first, alphabetical where two are level, for the filter's
  // options. The footer used to list them too, in the same order; the filter
  // is where a reader takes them from, so it no longer does.
  function typeCounts() {
    const counts = new Map();
    allPieces().forEach((piece) => {
      const type = typeOf(piece);
      if (type) counts.set(type, (counts.get(type) || 0) + 1);
    });
    return counts;
  }

  function typeOrder(counts) {
    return Array.from(counts.keys()).sort((a, b) => {
      const d = counts.get(b) - counts.get(a);
      return d !== 0 ? d : a.localeCompare(b);
    });
  }

  const labelFor = (type) =>
    type === FILTER_ALL ? filterText('filter.all')
      : type.startsWith(TECH) ? techLabel(type.slice(TECH.length))
      : typeLabel(type);

  function techCounts() {
    const counts = new Map();
    allPieces().forEach((piece) => {
      techsOf(piece).forEach((t) => counts.set(t, (counts.get(t) || 0) + 1));
    });
    return counts;
  }

  // The line under each card's note: its techniques, in the page's language.
  function renderTech() {
    allPieces().forEach((piece) => {
      const tags = techsOf(piece);
      let line = piece.querySelector('.piece__tech');
      if (!tags.length) { if (line) line.remove(); return; }
      if (!line) {
        line = document.createElement('p');
        line.className = 'piece__tech';
        const before = piece.querySelector('.piece__actions');
        const body = piece.querySelector('.piece__body');
        if (before) before.before(line);
        else if (body) body.appendChild(line);
        else return;
      }
      line.replaceChildren();
      tags.forEach((tag, i) => {
        // The space before the dot does not break, so a line can end on a
        // dot but never start with one, which Safari did with a plain space.
        if (i) line.append('\u00a0\u00b7 ');
        const span = document.createElement('span');
        span.className = 'piece__tech-tag';
        span.textContent = techLabel(tag);
        line.append(span);
      });
    });
  }

  // The visible half of the control: the current choice, and a filled state
  // while the rail is narrowed, because that is a state the whole rail is in
  // and it should read as one from across the page. The select underneath
  // says the same thing to everything that is not looking.
  function renderFilterValue() {
    if (!filterValue) return;
    filterValue.textContent = labelFor(filterType);
    filterRow.classList.toggle('is-active', filterType !== FILTER_ALL);
  }

  function buildFilter() {
    if (!filterRow || !filterSelect) return;

    const counts = typeCounts();

    // One type is not a choice, and no types means no keys to read.
    if (counts.size < 2) {
      filterRow.hidden = true;
      return;
    }

    filterSelect.textContent = '';

    // The select's own face, for an engine that lets a select be styled
    // (appearance: base-select): the icon and a live copy of the chosen
    // option, which is what <selectedcontent> is. An engine that does not
    // draws a select from its options alone and never renders these, and the
    // label round the select draws the face instead — see index.css.
    const face = document.createElement('button');
    face.className = 'rail__filter-face';
    const icon = filterRow.querySelector('.rail__filter-icon');
    if (icon) face.appendChild(icon.cloneNode(true));
    face.appendChild(document.createElement('selectedcontent'));
    filterSelect.appendChild(face);

    const makeOption = (type, n) => {
      const option = document.createElement('option');
      option.value = type;
      // Three runs of text rather than one string, so a styled list can set
      // the count apart, while a plain one — which reads only an option's
      // text — still says "Card · 3" with the separator in it.
      const name = document.createElement('span');
      name.className = 'rail__filter-name';
      name.textContent = labelFor(type);
      const sep = document.createElement('span');
      sep.className = 'rail__filter-sep';
      sep.textContent = ' \u00b7 ';
      const count = document.createElement('span');
      count.className = 'rail__filter-n';
      count.textContent = String(n);
      option.append(name, sep, count);
      return option;
    };

    [FILTER_ALL].concat(typeOrder(counts)).forEach((type) => {
      const n = type === FILTER_ALL ? allPieces().length : counts.get(type);
      filterSelect.appendChild(makeOption(type, n));
    });

    // The techniques, as their own group under the types.
    const techs = techCounts();
    if (techs.size) {
      const group = document.createElement('optgroup');
      group.label = filterText('filter.technique');
      typeOrder(techs).forEach((t) => group.appendChild(makeOption(TECH + t, techs.get(t))));
      filterSelect.appendChild(group);
    }
    filterSelect.value = filterType;

    renderFilterValue();
    filterRow.hidden = false;
  }

  if (filterSelect) {
    filterSelect.addEventListener('change', () => {
      filterType = filterSelect.value;
      // Filtering is a deliberate look at one part of the set; the rail
      // sliding off it a second later is not what was asked for. In the
      // list there is no rail moving to stop, and stopping it anyway would
      // count as the reader having taken it, for good.
      if (!listed()) driftStop();
      applyFilter();
      writeFilterUrl();
    });
  }

  // The choice is kept in the address, ?type=card, so a narrowed rail can be
  // linked to or bookmarked; "All" takes the parameter off. Written with
  // replaceState, as the language and the theme are, so it is not a step in
  // the back button's history.
  function writeFilterUrl() {
    try {
      const url = new URL(location.href);
      url.searchParams.delete('type');
      url.searchParams.delete('tech');
      if (filterType.startsWith(TECH)) url.searchParams.set('tech', filterType.slice(TECH.length));
      else if (filterType !== FILTER_ALL) url.searchParams.set('type', filterType);
      history.replaceState(history.state, '', url);
    } catch (err) { /* file:// can refuse replaceState */ }
  }

  // And read back at boot. A type no card declares is ignored rather than
  // leaving the rail filtered down to nothing.
  function readFilterUrl() {
    if (!filterSelect) return;
    const params = new URLSearchParams(location.search);
    const asked = params.get('tech') ? TECH + params.get('tech') : params.get('type');
    if (!asked || asked === filterType) return;
    const known = Array.from(filterSelect.options).some((o) => o.value === asked);
    if (!known) return;
    filterType = asked;
    filterSelect.value = asked;
    applyFilter();
  }

  // The options carry card labels, so they are rewritten with everything
  // else when the language changes. This runs after the module has
  // re-labelled the badges, which is where every option but All reads from.
  document.addEventListener('lang:change', (event) => {
    filterCopy = (event.detail && event.detail.copy) || null;
    if (filterSelect) {
      Array.from(filterSelect.options).forEach((option) => {
        const name = option.querySelector('.rail__filter-name');
        if (name) name.textContent = labelFor(option.value);
      });
      filterSelect.querySelectorAll('optgroup').forEach((group) => {
        group.label = filterText('filter.technique');
      });
      // <selectedcontent> copies the chosen option when the choice changes,
      // not when the option's own text does, so a language switch left the
      // face in the old language — measured, "Card" over a list of "Kort".
      const face = filterSelect.querySelector('selectedcontent');
      const chosen = filterSelect.selectedOptions[0];
      if (face && chosen) {
        face.replaceChildren(...Array.from(chosen.childNodes, (n) => n.cloneNode(true)));
      }
    }
    renderFilterValue();
    renderTech();
  });

  // --- rail -------------------------------------------------------------

  // The drift control's label is state rather than a fixed string, so English
  // lives here instead of in the markup's data-i18n-aria and the Danish comes
  // off the same table the hint reads. prev and next keep their markup labels:
  // a looping rail has no end for them to announce.
  //
  // No "again" in the play label: under reduced motion the rail has never set
  // off, and the control is offered from the start precisely so it can be. The
  // word carried nothing the reader needed and was wrong in the one state where
  // the control matters most.
  const NAV_EN = {
    'a11y.pauseRail': 'Pause the carousel',
    'a11y.playRail': 'Start the carousel',
    'a11y.railRegion': 'Study carousel',
    'a11y.listRegion': 'Study list'
  };

  let navCopy = null;    // held, so a language switch re-labels without a scroll

  function navText(key) {
    return (navCopy && navCopy[key]) || NAV_EN[key];
  }

  function renderNav() {
    // The track names itself for what it is. It keeps its data-i18n-aria, so
    // the language module writes the carousel label on a switch — and then
    // fires the event that lands here, so this is the label that stays.
    track.setAttribute(
      'aria-label',
      navText(listed() ? 'a11y.listRegion' : 'a11y.railRegion')
    );
    if (driftBtn) {
      // 'held' is still the rail running as far as the reader is concerned —
      // it is deferring to their pointer, not waiting to be restarted — so the
      // button offers to pause rather than to play.
      const running = drift !== 'off';
      driftBtn.dataset.drift = running ? 'on' : 'off';
      driftBtn.setAttribute(
        'aria-label',
        navText(running ? 'a11y.pauseRail' : 'a11y.playRail')
      );
    }
  }

  // The three measurements every other function here asks for, taken once and
  // kept. Each one is a read, and a read after a write is where the browser has
  // to stop and lay the row out again before it can answer — which is exactly
  // what a drag does, writing scrollLeft on every pointermove and then asking
  // how wide a card is. Measured over a three-second drag: 172 forced layouts
  // and a third of the thread, on a phone reporting moves at 120Hz.
  //
  // None of it moves under a gesture. A card's width changes at a breakpoint,
  // the scrollport's with the window, the inset with neither — so the cache is
  // dropped where those happen and nowhere else.
  let metrics = null;

  function forget() { metrics = null; }

  function measure() {
    // Measured off a card in the row rather than the first in the file, which
    // the filter may have taken out and left with a zero width.
    const first = ring[0] || laidOut()[0];
    const cs = getComputedStyle(track);
    const gap = parseFloat(cs.columnGap) || 0;
    metrics = {
      step: first ? first.getBoundingClientRect().width + gap : track.clientWidth,
      inset: parseFloat(cs.scrollPaddingLeft) || 0,
      client: track.clientWidth,
      // The row's width does not move under a gesture either — the ring keeps
      // the same cards in it, only in a different order — so this is cached
      // with the rest. recycle() reads it on every frame of a drag, and
      // scrollWidth is a forced layout every time it is asked for.
      max: Math.max(0, track.scrollWidth - track.clientWidth)
    };
    return metrics;
  }

  const sized = () => metrics || measure();

  // One card plus the flex gap — the distance a single step should cover.
  function step() {
    return sized().step;
  }

  function maxScroll() {
    return sized().max;
  }

  // Where the recycle keeps the rail: the middle of the row. Touch and a wheel
  // are the browser's, and can cover a few cards before a scroll event reaches
  // this thread, so the cards on either side have to be there already. The
  // band is a card wide and any w-periodic lattice has exactly one point in
  // it, so the middle lands the rail on the snap position nearest the middle
  // without this having to know where the snap positions are.
  function homePos() {
    return lead + (maxScroll() - lead) / 2;
  }

  // --- the loop ---------------------------------------------------------

  // The rail has no ends. Rather than cloning the set — which would mean a
  // second live component for every card — each card is recycled: the one that
  // has scrolled clear of the left goes to the back of the row, and the runway
  // in front of the row grows by exactly its width in the same breath. Every
  // pixel under the viewport is where it was, so there is no moment to see.
  //
  // The move is a flex `order`, never a DOM move. Re-inserting an iframe
  // discards its browsing context and the component inside reloads from
  // scratch — a same-parent appendChild is enough to do it — whereas `order`
  // repositions the card with the DOM untouched and the component still
  // running. That is the whole reason this is possible without clones.
  let ring = [];

  // The runway: blank length in front of the first card, in px, which the
  // stylesheet draws as an empty item of the row. It is there so that a recycle
  // never has to write the scroll position.
  //
  // It used to, pulling scrollLeft back by the card it had moved, and that is
  // only safe while nothing else is moving the rail. A browser plans a glide to
  // a fixed scrollLeft. Pulled back a card under one, the rail is a card
  // further from the target than it was, so the next frame crosses the seam
  // again, and is pulled back again: the whole set ran past at a card a frame
  // for as long as the glide lasted. Measured against a glide that keeps to its
  // target, three cards asked for and thirty-one travelled. A finger landing
  // mid-glide is the same thing once: the gesture put back what the recycle had
  // written, and forty quick swipes jumped fifteen times.
  //
  // Nobody sees the runway, since the cards are moved in front of it long
  // before it could come into view. It is put back to its full length when the
  // rail has been still for a moment, or while this file is what moves it, and
  // only once it has changed by half. That is the one write left.
  const RUNWAY = 60;           // cards
  let lead = 0;

  function setLead(px) {
    if (px === lead) return;
    if (metrics) metrics.max += px - lead;
    lead = px;
    track.style.setProperty('--rail-runway', `${px}px`);
  }

  // The start of the row, for whatever rebuilds it. The runway goes first:
  // snap is on, and with it there the nearest card to 0 is the far end of it.
  function toStart() {
    setLead(0);
    track.scrollLeft = 0;
  }

  // What the row is currently made of. A filtered card is display:none, so it
  // occupies no place in the row and must not hold one in the ring either —
  // rotating it would move nothing while still pulling the scroll back by a
  // card, and the recycle would stop lining up.
  const laidOut = () =>
    pieces().filter((el) => !el.classList.contains('is-filtered'));

  function applyRing() {
    ring.forEach((el, i) => { el.style.order = String(i); });
  }

  // Rebuilt whenever the set of laid-out cards changes, which is what the type
  // filter does. Re-assigning every order from scratch also clears whatever a
  // card was left holding while it was filtered out.
  function rebuildRing() {
    ring = laidOut();
    forget();          // a different set of cards is a different row
    applyRing();
    // After the new order, not before it: snap follows the card it was holding,
    // so a start taken first was carried to wherever that card had gone.
    toStart();
    recycle();
  }

  // The row has to cover the viewport with a card to spare, or there is
  // nothing to recycle into and the row would show its own end. A wide
  // viewport holding few studies is below that line; it is the one case the
  // rail stays finite in, and every study added raises the ceiling by a card.
  function loopable() {
    // A list has no row to cycle. Answering no here is what gives the list its
    // order: rebuildRing then numbers the cards in DOM order, which order()
    // has already sorted newest first, and never rotates them.
    if (listed()) return false;
    const m = sized();
    return m.step > 0 && (ring.length - 1) * m.step - m.client >= m.step;
  }

  // Keeps the rail within half a card of the middle of the row (see homePos),
  // so there is as much row to scroll back into as there is to scroll forward
  // through. Returns the distance the scroll was moved, which is 0 but for the
  // moment the runway is restored, because anything holding a scroll position
  // of its own — a drag's origin, a step's two ends — has to move with it or it
  // will fight the recycle on the next frame.
  //
  // `at` is the position the caller has just put the scroll at. Reading it back
  // off the element instead is what made dragging expensive: a scrollLeft write
  // followed by a scrollLeft read is a question the browser cannot answer
  // without laying the row out again, and the drag does exactly that on every
  // pointermove. Measured at one forced layout per move, about a hundred and
  // sixty in a three-second drag, against none while the rail sits still.
  // Callers that have not just written it pass nothing and pay for one read.
  //
  // `live` is a caller that cannot say the browser has finished with the
  // scroll, and it is never written for one.
  function recycle(at, live) {
    if (!loopable() || keyed) return 0;

    const w = step();
    const full = RUNWAY * w;
    let pos = at === undefined ? track.scrollLeft : at;
    let shifted = 0;

    if (!live && Math.abs(lead - full) > full / 2) {
      shifted = full - lead;
      pos += shifted;
      setLead(full);
      holdSnap();
      track.scrollLeft = pos;
    }

    // Backwards, no further than there is runway to give up.
    const turns = Math.max(Math.round((pos - homePos()) / w), -Math.floor(lead / w));
    if (turns) {
      for (let n = turns; n > 0; n--) ring.push(ring.shift());
      for (let n = turns; n < 0; n++) ring.unshift(ring.pop());
      applyRing();
      setLead(lead + turns * w);
    }

    return shifted;
  }

  // Mandatory snap re-snaps whenever the layout under it changes, and would
  // take a restored runway for one: the scroll has moved and so has every card.
  // Off for the frame it happens in, and back after, by which point the scroll
  // is on the card it started on and re-snapping is a no-op. The class is a
  // third way into the same rule .is-drifting uses.
  let snapFrame = 0;

  function holdSnap() {
    track.classList.add('is-recycling');
    cancelAnimationFrame(snapFrame);
    snapFrame = requestAnimationFrame(() => {
      snapFrame = 0;
      track.classList.remove('is-recycling');
    });
  }

  // The runway back to its full length after a scroll the browser did, once
  // the rail has been quiet long enough for no part of it to be left: the tail
  // of a glide moves by less than a pixel, and sends nothing for it.
  const REST_MS = 250;
  let restTimer = 0;

  function recycleAtRest() {
    clearTimeout(restTimer);
    restTimer = setTimeout(() => {
      if (gesturing() || wheelHeld || drift !== 'off') return;
      recycle();
      // Snap should have it on a card by now. A wheel's last events can leave
      // it between two, with nothing further coming to finish the job.
      const at = track.scrollLeft;
      if (loopable() && !keyed && Math.abs(at - snapPos(at)) > 2) settle();
    }, REST_MS);
  }

  // Called where the row's width may have changed under the rail. Dropping
  // below the loopable line with a rotated ring would leave a finite rail not
  // starting at the newest study, so it is put back in its authored order.
  function normalise() {
    if (loopable()) { recycle(); return; }
    const row = laidOut();
    if (!ring.length || (!lead && ring.every((el, i) => el === row[i]))) return;
    ring = row;
    applyRing();
    toStart();
  }

  // Tab walks the cards in the order of the file, and the loop lays them out in
  // the order of the ring. The two only agree before the first recycle, so
  // tabbing across a rotated rail sent focus to a card the rail had placed
  // somewhere else, and the browser scrolled to wherever that was: from 06 to
  // 07 the rail jumped seven cards backwards, 07 at x=-1391 while 01 sat at 9.
  //
  // So the ring gives way to the keyboard. Focus arriving in a card by key puts
  // the row back in the file's order and holds the recycle off for as long as
  // focus stays in the row, which makes the rail finite exactly while it is
  // being read by Tab: the next card is the one beside this one, and the last
  // one leads out of the row instead of round it, so Tab never loops. The card
  // that took focus stays where it was on screen, or comes to the mark if the
  // jump had taken it off; only its neighbours change. Focus leaving the row
  // lets go, and the first recycle after puts the loop back underneath, moving
  // nothing on screen.
  //
  // Keyboard only, because the drift is: keyboard focus has already stopped
  // it for good, and a drifting rail needs the recycle to keep going.
  let keyed = false;

  function keyHold(target) {
    const piece = target.closest && target.closest('.piece');
    if (keyed || !piece || !loopable()) return;
    keyed = true;
    const row = laidOut();

    const tr = track.getBoundingClientRect();
    const r = piece.getBoundingClientRect();
    const seen = r.right > tr.left && r.left < tr.right;
    const onScreen = r.left - tr.left;

    ring = row;
    applyRing();
    setLead(0);        // finite while it is being tabbed, so nothing before 01
    const to = seen ? piece.offsetLeft - onScreen : piece.offsetLeft - sized().inset;

    holdSnap();
    track.scrollLeft = Math.max(0, Math.min(maxScroll(), to));
    syncSoon();
  }

  // A card Tab lands on is brought fully into view. The browser's own focus
  // scroll is "if needed", and a card with a sliver on screen does not count
  // as needing it: at 1920 Tab stopped on a card at x=1918 with 2px of it
  // showing. Measured against the read mark on the left, since the gutter is
  // masked there, and the track's own edge on the right.
  function bringIntoView(target) {
    const piece = target.closest && target.closest('.piece');
    if (!piece || listed()) return;
    const tr = track.getBoundingClientRect();
    const r = piece.getBoundingClientRect();
    const inset = sized().inset;
    if (r.left >= tr.left + inset - 1 && r.right <= tr.right + 1) return;
    stepTo(Math.max(0, Math.min(maxScroll(), piece.offsetLeft - inset)));
  }

  function keyRelease() {
    if (!keyed) return;
    keyed = false;
    recycle();
  }

  // The card sitting in the read position: the one whose left edge is nearest
  // the track's scroll-padding edge, and how far off the mark it still is.
  //
  // Nearest and arrived are two different questions, and they were being
  // answered by one number. Nearest flips at the halfway point — the moment the
  // incoming card's edge is closer than the outgoing one's — which is the right
  // answer for the counter and the progress bar, and the wrong one for whether
  // a component should start performing. A card half in is not being read.
  function activeIndex() {
    const list = real();
    if (!list.length) return { index: 0, off: Infinity };

    const trackLeft = track.getBoundingClientRect().left;
    const inset = sized().inset;
    const mark = trackLeft + inset;

    let best = 0;
    let bestDistance = Infinity;
    let bestSigned = Infinity;
    list.forEach((piece, i) => {
      const signed = piece.getBoundingClientRect().left - mark;
      const distance = Math.abs(signed);
      if (distance < bestDistance) {
        bestDistance = distance;
        bestSigned = signed;
        best = i;
      }
    });
    // Signed as well as absolute, because which side of the mark a card is on
    // is the difference between arriving and leaving. A card still to the right
    // of the mark has not been read yet however near it is.
    return { index: best, off: bestDistance, signed: bestSigned };
  }

  // How close to the mark counts as arrived, as a fraction of a card. Snap
  // lands exactly, so this only has to absorb the last pixels of a settle — it
  // is not a halfway line, which is the whole point of it.
  const ON_MARK = 0.1;

  let currentActive = -1;
  let onMark = false;

  // Which card is currently being told to play, as against which one is in the
  // read position. They are the same thing at rest and deliberately not during
  // a gesture — see handoff().
  let told = -1;

  // Without hover, the read card is the only thing that can demonstrate the
  // component, so it plays by default and the one leaving stops.
  //
  // Never mid-gesture, though. The playing state is the expensive half of a
  // component — the one a study writes knowing only one card is ever in it —
  // and a drag across two cards used to start it and stop it four times on the
  // way past. Whatever is animating while the rail moves is animating against
  // the movement, so the handoff waits for the rail to stop and then happens
  // once.
  // Stopping is cheap and starting is not, so the two halves of a handoff are
  // not deferred together. The card being dragged away from stops the moment
  // the gesture begins — it is no longer the one being read, and leaving it
  // playing means the expensive half of a component animating through the
  // whole drag on a card nobody is looking at. The card being dragged toward
  // waits until it has landed.
  function hush() {
    // The wave stops with everything else. It is cleared before the `told`
    // guard rather than after, because on a fine pointer `told` is never set —
    // handoff is the coarse path — so a return here would leave every
    // demonstrating card performing through the whole gesture, which is the
    // one thing hush exists to prevent.
    demoClear();
    if (told < 0) return;
    const list = real();
    if (list[told]) tell(list[told], false);
    told = -1;
  }

  function handoff() {
    if (!coarse.matches || listed() || told === currentActive) return;
    const list = real();
    if (list[told]) tell(list[told], false);
    if (list[currentActive]) tell(list[currentActive], true);
    told = currentActive;
  }

  function markActive(i, arrived) {
    const moved = i !== currentActive;
    const landed = arrived !== onMark;
    if (!moved && !landed) return;

    const list = real();
    const leaving = moved ? list[currentActive] : null;

    // The mark moving is not the wave's business — it reaches every card on
    // screen, not only the one being read. What it is business of is a card
    // the rail has since carried off, which this is the cheapest moment to
    // notice: markActive already runs off sync's rects.
    if (moved) demoPrune();

    if (moved) {
      // The card arriving next, marked so the drift can run it as it comes in.
      // Ring order is arrival order, so it is simply the one after this — and
      // it wraps, because a looping rail has no last card.
      const next = list.length ? (i + 1) % list.length : -1;
      list.forEach((piece, n) => {
        piece.classList.toggle('is-active', n === i);
        if (n === next) piece.dataset.next = 'true';
        else delete piece.dataset.next;
      });
      currentActive = i;
    }
    onMark = arrived;

    // Arriving is what starts a preview, and three cards change when the mark
    // moves — the one it left, the one it is on, and the one now arriving
    // behind it. syncPause posts only where the answer moved, so re-asking all
    // of them costs a boolean each and keeps the three in step.
    if (moved) refreshPause();
    else {
      if (leaving) syncPause(leaving);
      if (list[currentActive]) syncPause(list[currentActive]);
    }

    // Only once it has actually arrived. handoff is what tells a component to
    // perform, and a component whose performance is a transition rather than an
    // animation — the toolbar that morphs its search field — cannot be held by
    // the pause at all, because animation-play-state does not touch
    // transitions. The pause stops a card that is running; this is what stops
    // one from being started.
    if (onMark && !gesturing()) handoff();
  }

  // sync() reads the position of every card, and a scroll fires more often than
  // the screen can draw — several times a frame under a drag, which on a 120Hz
  // phone is several times 120. Coalesced onto the frame, it runs once for
  // however many arrived, and it runs after the writes rather than between
  // them, which is the difference between one layout and one per event.
  let syncFrame = 0;

  function syncSoon() {
    if (syncFrame) return;
    syncFrame = requestAnimationFrame(() => {
      syncFrame = 0;
      sync();
    });
  }

  function sync() {
    const max = maxScroll();

    // The rail counts what it is showing, and the filter's "All" what
    // exists. A count, not a position: "9 studies", unpadded, the same in
    // both views. It used to read "Study 04 / 08" off the read mark, which on
    // a drifting rail was a number changing by itself, and needed the card's
    // own chip filled to say which card it meant.
    const count = real().length;
    if (totalOut) {
      totalOut.textContent = String(count);
      totalOut.parentNode.classList.toggle('is-one', count === 1);
    }


    syncVisibility();

    // No read mark in a list, and so no card at it, no progress through the
    // set and no ends for the buttons to report — the rest of this is the
    // rail's. The count above is all the list needs.
    if (listed()) { renderNav(); return; }

    const read = activeIndex();
    const active = read.index;
    const w = step();
    // The drift is the exception, and it has to be: it never rests, so a rule
    // that waits for rest would leave the index permanently still. While the
    // rail is moving on its own the nearest card is the one being shown. The
    // arrival test governs the rail under a reader's hand, which is where the
    // complaint lives — and the first touch stops the drift for good anyway.
    // Arrival, not nearness — and during the drift that distinction needs the
    // sign. Nearest flips at the halfway point, which is half a card *before*
    // the card reaches the mark, so a drifting rail had every card start
    // performing on its way in: the pulse ran while the card was still coming
    // onto the screen. Reading the signed distance instead starts it when it
    // arrives and leaves it running as it travels past, until the next one
    // arrives in its turn — which is what the drift needs, since it never rests
    // and a rule that waited for rest would leave the index permanently still.
    const arrived = !(w > 0)
      ? true
      : (drift === 'on' ? read.signed <= w * ON_MARK : read.off <= w * ON_MARK);
    markActive(active, arrived);

    if (progress) {
      // The track stays: it is the rule the footer used to draw for itself.
      // What it fills with is no longer distance along the row — that is
      // nothing on a rail with no end — but how far through the set the card
      // in the read position is, which is what the number beside it says.
      // A fraction, for the scale the fill is drawn with.
      progress.style.setProperty(
        '--rail-progress',
        max > 0 && count > 0 ? ((active + 1) / count).toFixed(4) : '0'
      );
    }

    // A looping rail has no ends, so nothing disables on it. Where the row is
    // too thin to loop it is finite again, and the buttons say so at its edges
    // the way they always did — 1px of slack, so a fractional scrollLeft at an
    // edge still counts as being there.
    const endless = loopable();
    if (prev) prev.disabled = !endless && track.scrollLeft <= 1;
    if (next) next.disabled = !endless && track.scrollLeft >= max - 1;
    renderNav();
  }

  // Steps are animated here rather than handed to `behavior: 'smooth'`,
  // because recycling has to be able to move the scroll position underneath
  // one: writing scrollLeft during a native smooth scroll cancels it, and the
  // step would stop halfway. Driving it ourselves means a recycle mid-step
  // shifts both ends of the animation and it lands where it was always going.
  const STEP_MS = 420;
  // A release used to land faster than a button step, on the reasoning that the
  // hand had already done the travel. That was right while the hand's momentum
  // was still carrying it; now that the fling is cancelled and the rail travels
  // the whole way itself, the same reasoning makes it abrupt — there is nothing
  // else moving to be quick relative to.
  const RELEASE_MS = 460;

  let stepFrame = 0;
  let stepFrom = 0;
  let stepTarget = 0;
  let stepStart = 0;
  let stepMs = STEP_MS;

  // A hand arriving mid-step takes the rail over, and the step has to let go.
  // Left running, both write the scroll: six quick drags travelled 10.3 cards
  // to go 6, with a jump backwards in every one but the first.
  function stepStop() {
    if (!stepFrame) return;
    cancelAnimationFrame(stepFrame);
    stepFrame = 0;
    track.classList.remove('is-stepping');
  }

  function stepTo(target, ms) {
    cancelAnimationFrame(stepFrame);
    stepFrame = 0;

    if (reduced.matches) {
      track.scrollLeft = target;
      recycle();
      settleWork();
      return;
    }

    // The card being left stops now, not when the rail arrives. A touch gesture
    // already does this at first contact; a button step and a settle had no
    // equivalent, so the outgoing card went on performing for the length of the
    // step — and a component whose performance is a transition rather than an
    // animation is not held by the pause at all, so the toolbar morphed its way
    // out of the read position and a card or two past it.
    hush();
    pauseAll(true);
    stepFrom = track.scrollLeft;
    stepTarget = target;
    stepStart = 0;
    stepMs = ms || STEP_MS;
    track.classList.add('is-stepping');
    stepFrame = requestAnimationFrame(stepTick);
  }

  function stepTick(now) {
    if (!stepStart) stepStart = now;

    const t = Math.min(1, (now - stepStart) / stepMs);
    // Quartic rather than cubic: the same start, a longer tail. What makes a
    // landing read as buttery is how it arrives, not how it leaves.
    const eased = 1 - Math.pow(1 - t, 4);
    const at = stepFrom + (stepTarget - stepFrom) * eased;
    track.scrollLeft = at;

    const shift = recycle(at);
    if (shift) { stepFrom += shift; stepTarget += shift; }

    if (t < 1) {
      stepFrame = requestAnimationFrame(stepTick);
      return;
    }

    track.classList.remove('is-stepping');
    stepFrame = 0;
    // The rail has stopped moving: whatever the gesture deferred can happen now.
    settleWork();
  }

  // A touch release is the platform's, end to end — its momentum, its snap, its
  // deceleration curve. Nothing here animates anything.
  //
  // Every attempt that did animate it failed the same way, for reasons that
  // only lined up at the end. Driving scrollLeft from rAF is a main-thread
  // scroll update per frame: two or three visible hitches in every landing on a
  // phone, invisible to a throttled Chromium. Translating the row instead is
  // smooth, but the fling is still running underneath it, so the two distances
  // add up — the rail travels much too far and then snaps back when the real
  // scroll is committed. And a fling cannot reliably be cancelled from script:
  // the write meant to stop it is a no-op when it asks for the position the
  // scroll is already at.
  //
  // What was actually wrong was upstream of all of it. `scroll-snap-stop:
  // always` makes a fling stop at the next card rather than running through
  // several — but only if snap is on when the browser *plans* the fling, and
  // snap was off for the whole gesture so that a finger landing on a drifting
  // rail is not yanked to the nearest card. It was off at exactly the moment it
  // needed to be on.
  //
  // It only has to be off while the rail is still. Mandatory snap applies at
  // the end of a scroll, not during one, so giving the class back on the first
  // touchmove yanks nothing — the scroll is live by then — and the fling that
  // follows is planned with snap and snap-stop in hand. One swipe, one study,
  // landing on the mark, and not one line of it on this thread.
  let landEnd = null;

  // The lattice the cards actually sit on. A gesture that began on a drifting
  // rail began between two of them, and every target has to be one of them
  // whatever the arithmetic started from.
  function snapPos(at) {
    const w = step();
    const row = laidOut();
    if (!row.length || w <= 0) return at;
    const base = row[0].offsetLeft - sized().inset;
    return base + Math.round((at - base) / w) * w;
  }

  function stopWaiting() {
    clearTimeout(landTimer);
    clearInterval(quietPoll);
    quietPoll = 0;
    if (landEnd) { track.removeEventListener('scrollend', landEnd); landEnd = null; }
  }

  function finishLanding() {
    if (!landing) return;
    landing = false;
    stopWaiting();
    track.classList.remove('is-dragging');   // a no-op unless the finger never moved
    recycle(undefined, true);
    recycleAtRest();
    settleWork();
  }

  // Wait for the scroll to stop, however it is stopping, and then let the rail
  // catch up with itself. `wait` is the backstop for an engine that sends no
  // scrollend, or a scroll that is interrupted.
  function waitForStop(wait) {
    landing = true;
    stopWaiting();
    landEnd = () => finishLanding();
    track.addEventListener('scrollend', landEnd);

    // scrollend is the proper signal, and this is what covers an engine that is
    // late with it or does not send one. Waiting out the backstop instead left
    // the card sitting on the mark for the better part of a second before it was
    // told to perform — dead air between arriving and anything happening.
    //
    // Quiet alone is not enough to go on. scrollLeft quantises to whole pixels,
    // so the tail of an ease-out sits on one of them for longer than these two
    // ticks while the scroll is still live, and finishing there would start the
    // previews mid-motion. So the rail has to be quiet
    // AND on a snap position: landed, not merely slow. Anything else waits out
    // the backstop, which is what it is for.
    let was = track.scrollLeft;
    let still = 0;
    quietPoll = setInterval(() => {
      const at = track.scrollLeft;
      if (at !== was) { was = at; still = 0; return; }
      if (++still < 2) return;
      if (Math.abs(at - snapPos(at)) > 1) return;
      finishLanding();
    }, 45);

    landTimer = setTimeout(finishLanding, wait);
  }

  // The platform has it: a fling is running, snap and scroll-snap-stop will
  // land it on the next card, and nothing here may touch the scroll while that
  // happens.
  function landFlung() {
    waitForStop(1200);
  }

  // No fling worth the name — which is the only condition under which the rail
  // may move the scroll itself without fighting something. A slow drag leaves
  // almost no momentum, so a smooth scroll started now is the only thing
  // travelling, and it is the platform's animation rather than a loop here.
  function landWalked(target) {
    if (reduced.matches || Math.abs(target - track.scrollLeft) < 1) {
      landing = true;
      finishLanding();
      return;
    }
    waitForStop(900);
    track.scrollTo({ left: target, behavior: 'smooth' });
  }

  // One card on from where the rail is going, not from where it is. Counted
  // from the scroll, a press that landed during a step only bought back the
  // part of it still to run: five quick presses on Next moved three cards.
  // A step under way is always heading for a card, and a rail at rest or on
  // the drift is rounded onto one.
  function scrollBy(direction) {
    const w = step();
    if (w <= 0) return;
    const from = stepFrame ? stepTarget : snapPos(track.scrollLeft);
    const to = from + direction * w;
    // Only a rail with ends has anywhere to stop, and presses past one of them
    // must not queue up for the way back to work off.
    stepTo(loopable() ? to : Math.max(0, Math.min(maxScroll(), to)));
  }

  // A held key repeats about thirty times a second, which is not thirty
  // presses. Taken as those, it ran 35 cards in two seconds under reduced
  // motion, where a step is a jump, and hardly moved at all without it.
  const HELD_MS = 240;
  let heldAt = 0;

  function keyStep(event, direction) {
    if (event.repeat && event.timeStamp - heldAt < HELD_MS) return;
    heldAt = event.timeStamp;
    driftStop();
    scrollBy(direction);
  }

  // Home and End had nowhere to go once the row stopped having ends, so they
  // mean the set's ends instead: the newest study and the oldest. Both are
  // always somewhere in the row, so this is an ordinary scroll to a card.
  function scrollToEdge(end) {
    const list = real();
    const target = end ? list[list.length - 1] : list[0];
    if (!target) return;
    const inset = sized().inset;
    stepTo(target.offsetLeft - inset);
  }

  // Land on a card. Snap does this for itself when it is on; this is for the
  // paths that turn it off — a drag, and the drift — where the scroll can stop
  // anywhere.
  function settle() {
    const target = real()[activeIndex().index];
    if (!target) return;
    const inset = sized().inset;
    // Through stepTo rather than scrollTo, so every movement of this rail has
    // the same timing, and so the track never sits for a frame with snap back
    // on and the scroll still between two cards — which is the gap that made
    // a released drag jump before it animated.
    stepTo(target.offsetLeft - inset, RELEASE_MS);
  }

  if (prev) prev.addEventListener('click', () => { driftStop(); scrollBy(-1); });
  if (next) next.addEventListener('click', () => { driftStop(); scrollBy(1); });

  track.addEventListener('keydown', (event) => {
    if (listed()) return;   // the page's own keys scroll a list
    if (event.key === 'ArrowRight') { event.preventDefault(); keyStep(event, 1); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); keyStep(event, -1); }
    if (event.key === 'Home') { event.preventDefault(); driftStop(); scrollToEdge(false); }
    if (event.key === 'End') { event.preventDefault(); driftStop(); scrollToEdge(true); }
  });

  // A scroll the rail did not drive — a swipe and its momentum, a trackpad, a
  // focus jump. The drift, a step and a drag each recycle on their own
  // schedule, and would fight a second one here. The browser may still be in
  // the middle of this one, so it is followed rather than corrected: cards
  // change ends and the scroll is left alone.
  track.addEventListener('scroll', () => {
    if (!stepFrame && !dragging && drift !== 'on') {
      recycle(undefined, true);
      recycleAtRest();
    }
    syncSoon();
  }, { passive: true });

  window.addEventListener('resize', () => {
    forget();          // a new viewport is new card widths and a new scrollport
    normalise();
    sync();
  });

  // --- drift ------------------------------------------------------------

  // The rail sets off on its own when the page opens and keeps going: slow,
  // continuous, one direction, wrapping through the same cut the buttons take.
  // It drives scrollLeft — the same scroll everything else here drives — so the
  // progress bar, the card number and the active-card handoff all keep working
  // without knowing the drift exists.
  //
  // Speed is per second rather than per frame, so a 120Hz display drifts at the
  // same rate a 60Hz one does. Snap has to come off while it runs: mandatory
  // snap yanks the scroll back to a card every time it is written, and with
  // scroll-behavior inherited smooth the writes would queue animations against
  // each other. .is-drifting turns both off, the way .is-dragging already does.
  const DRIFT_SPEED = 26;      // px per second
  const DRIFT_DELAY = 1400;    // ms before it sets off, so the previews land first
  const DRIFT_RESUME = 900;    // ms after the pointer leaves

  // 'off' is the reader having taken the rail — a button, a key, a drag, a
  // wheel, or the pause control — and only the play control brings it back.
  // 'held' is the rail deferring to a pointer or an open quick look, and comes
  // back by itself. The split is the difference between respecting a decision
  // and arguing with one: a drift that resumed a second after a click would
  // carry the card away from whoever just asked for it.
  let drift = 'off';           // 'on' | 'held' | 'off'
  let driftFrame = 0;
  let driftLast = 0;
  let driftPos = 0;            // the exact position, unrounded, carried between frames
  let nudged = 0;              // the sub-pixel part of it, currently paid out on the cards
  let holdTimer = 0;
  let boxOpen = false;         // quick look, which must not resume behind itself
  let taken = false;           // the reader has stopped it; it does not come back on its own

  // Whether this rail can drift at all — a row too short to loop has nowhere to
  // drift to. Reduced motion is deliberately not in here: it decides whether the
  // rail sets off on its own, which is a different question from whether the
  // control exists, and folding the two together is what left a reader with the
  // preference set no way to start the carousel at all.
  function driftable() {
    return loopable();
  }

  // ...and whether it may set off unasked. Content that moves by itself is the
  // thing the preference is about, so it does not; a reader who presses play has
  // asked for this one, which is the opt-in the preference is supposed to leave
  // open rather than close.
  function driftsUnasked() {
    return !reduced.matches;
  }

  // scrollLeft is handed 0.43 of a pixel a frame at this speed, and its getter
  // reports whole pixels — so read back, the rail looks frozen for two frames
  // in three and then jumping a whole one. That reading is the getter's, not
  // the rendering's: Chromium keeps the scroll offset fractional underneath,
  // and a card's measured position there moves the full 0.43 every frame with
  // none of this. Measured both ways on the same frame: rendered position 0%
  // frozen, scrollLeft getter 63%.
  //
  // So this is here for the engine that does not, which is the one it was
  // reported on and the one that cannot be checked from here — only Chromium
  // is installed. scrollLeft takes the whole pixels and the remainder is paid
  // out as a translate on the cards, where sub-pixel positions are what the
  // compositor is for. On an engine that already renders the fraction it is a
  // no-op that costs nothing measurable: 200 frames of drift on a throttled
  // phone profile came back at the same 16.7ms median, 0 dropped against 1.
  //
  // `translate` rather than `transform`, because .piece already uses transform
  // for its hover lift and the two compose independently instead of one
  // clobbering the other.
  function nudge(frac) {
    nudged = frac;
    const px = frac ? `${-frac}px` : '';
    ring.forEach((el) => { el.style.translate = px; });
  }

  // Off, and off every card rather than only the ring's, so nothing is left
  // holding a fraction after a filter change swapped the set underneath it.
  // The rail moves by under a pixel when this lands, which is the point.
  function unnudge() {
    if (!nudged) return;
    nudged = 0;
    pieces().forEach((el) => { el.style.translate = ''; });
  }

  function place(pos) {
    const whole = Math.floor(pos);
    track.scrollLeft = whole;
    nudge(pos - whole);
  }

  function driftTick(now) {
    if (drift !== 'on') return;
    driftFrame = requestAnimationFrame(driftTick);

    const elapsed = driftLast ? now - driftLast : 0;
    driftLast = now;
    // A backgrounded tab hands back one enormous delta on return. Capped, so
    // the rail picks up where it left off rather than teleporting a minute on.
    const dt = Math.min(elapsed, 64) / 1000;
    if (!dt) return;

    // The row can stop being loopable underneath the drift — a window widened
    // past what the set can fill — and there is no end to drift to once it is.
    if (!loopable()) { driftStop(false); return; }

    // The position is carried here as a float rather than read back off the
    // element. scrollLeft quantises to whole pixels, so the old way — write,
    // read, keep the difference — needed a read after every write, which is a
    // forced layout on every frame the rail drifts. Holding the exact position
    // ourselves keeps the rate just as honest and asks the browser nothing.
    driftPos += DRIFT_SPEED * dt;
    place(driftPos);

    // The reason there is no longer anything to see at the end of the row.
    // A rotation moves the scroll by a card, and a card is not necessarily a
    // whole number of pixels, so the split has to be taken again after it.
    const shifted = recycle(driftPos);
    if (shifted) {
      driftPos += shifted;
      place(driftPos);
    }
  }

  function driftRun() {
    clearTimeout(holdTimer);
    if (boxOpen || !driftable()) return;
    if (drift === 'on') return;
    drift = 'on';
    driftLast = 0;
    // The one read: where the rail actually is when the drift takes it over.
    driftPos = track.scrollLeft;
    track.classList.add('is-drifting');
    cancelAnimationFrame(driftFrame);
    driftFrame = requestAnimationFrame(driftTick);
    refreshPause();
    syncDriftBtn();
    renderNav();
  }

  // Temporary. Snap stays off and the class stays on, so nothing jerks under
  // a pointer that is only passing through.
  function driftHold() {
    clearTimeout(holdTimer);
    if (drift !== 'on') return;
    drift = 'held';
    cancelAnimationFrame(driftFrame);
    unnudge();
    refreshPause();
    renderNav();
  }

  function driftRelease(delay) {
    if (drift !== 'held') return;
    clearTimeout(holdTimer);
    holdTimer = setTimeout(() => driftRun(), delay || 0);
  }

  // Final, until the play control. Snap comes back, so the rail lands on a card
  // rather than wherever the drift happened to be between two.
  //
  // byUser is what separates a decision from a circumstance: a reader stopping
  // the rail means it stays stopped, while a viewport that grew wide enough to
  // hold every card has only run out of room, and shrinking it back should set
  // the rail going again rather than leave a dead control behind.
  //
  // settleAfter is false where a gesture is taking the rail over: a drag, a
  // wheel, a swipe. Those move the scroll themselves and decide where it ends,
  // and settling here would start a smooth scroll back to the nearest card
  // that runs underneath the whole gesture — which is what made a drag of any
  // length come back to the card it started on.
  function driftStop(byUser, settleAfter) {
    clearTimeout(holdTimer);
    cancelAnimationFrame(driftFrame);
    const wasRunning = drift !== 'off';
    drift = 'off';
    if (byUser !== false) taken = true;
    track.classList.remove('is-drifting');
    // Before the settle, so snap measures the cards where they actually are.
    unnudge();
    if (wasRunning && settleAfter !== false) settle();
    refreshPause();
    syncDriftBtn();
    renderNav();
  }

  // A pointer on the rail is someone reading it, so the rail waits — but only
  // while there is someone there. Presence alone is not the signal it looks
  // like: on a 1440x810 laptop the track's box is 86% of the fold, so a cursor
  // left anywhere in the middle of the screen is "on the rail" and the drift
  // was held for as long as the page stayed open. A pointer that has moved
  // recently is a reader; one that has not is furniture.
  //
  // So movement holds it and stillness lets it go. Any move re-holds at once,
  // which is what keeps the rail from travelling out from under someone who is
  // actually there — they need only have moved within POINTER_IDLE, not be
  // moving now.
  const POINTER_IDLE = 4000;
  let idleTimer = 0;
  let idleX = null;
  let idleY = null;

  // Moved, in the sense of the pointer having moved. A browser dispatches a
  // pointermove of its own when the content under a stationary cursor changes,
  // so that :hover lands on whatever is under it now — and a drifting rail
  // changes that on every frame. Taken at face value, the rail's own motion
  // reads as a reader being there, holds the drift, and the carousel sits
  // still except for the frame or two after each idle release. The synthetic
  // move carries the coordinates the pointer already had, so comparing them is
  // the whole of the distinction.
  function pointerMoved(event) {
    if (!event || event.clientX === undefined) return true;   // enter, or no coords
    if (event.clientX === idleX && event.clientY === idleY) return false;
    idleX = event.clientX;
    idleY = event.clientY;
    return true;
  }

  // Over a card is different, and it holds for as long as the pointer is
  // there. Someone pointing at a card is reading it — its note runs to fifty
  // words — and a rail that set off again after four still seconds carried
  // the note out from under them; motion has no business continuing under a
  // hover. The idle release is for the rest of the track, the gaps and the
  // gutters, where a parked cursor really is furniture. A card that drifts in
  // under a still pointer counts too: it lifts under the cursor, and the rail
  // stops with it there. A mouse or a pen only; a finger's gesture is the
  // touch handlers' business.
  const onCard = (event) =>
    !!(event && event.pointerType !== 'touch' && event.target &&
      event.target.closest && event.target.closest('.piece'));

  function pointerAwake(event) {
    if (drift === 'off') return;        // taken for good; nothing to hold
    const card = onCard(event);
    if (!card && !pointerMoved(event)) return;
    clearTimeout(idleTimer);
    driftHold();
    if (!card) idleTimer = setTimeout(() => driftRelease(0), POINTER_IDLE);
  }

  track.addEventListener('pointerenter', (event) => {
    idleX = event.clientX;
    idleY = event.clientY;
    pointerAwake(null);               // arriving counts, wherever it arrived
  });
  track.addEventListener('pointermove', pointerAwake);
  track.addEventListener('pointerleave', () => {
    clearTimeout(idleTimer);
    idleX = idleY = null;
    driftRelease(DRIFT_RESUME);
  });

  // Arriving by keyboard is taking control of the rail — one that drifted
  // between two tab presses would be hostile — so that stops it for good. A
  // click landing focus on a card is not, and neither is quick look handing
  // focus back as it closes; :focus-visible is exactly that distinction, and
  // it is what keeps the close from settling the rail onto the card the
  // overlay was covering.
  track.addEventListener('focusin', (event) => {
    // Tabbing down a list is not taking the rail: stopping the drift here
    // would leave it stopped for good when the reader goes back to it.
    if (listed()) return;
    let keyboard = true;
    try { keyboard = event.target.matches(':focus-visible'); }
    catch (err) { /* older engine: treat focus as deliberate */ }
    if (keyboard) { driftStop(); keyHold(event.target); bringIntoView(event.target); }
    else driftHold();
  });

  // Out of the row, or back onto the track itself, which is the scroller and
  // steps the rail with the arrow keys rather than being one of its cards.
  track.addEventListener('focusout', (event) => {
    const to = event.relatedTarget;
    if (to && to !== track && track.contains(to)) return;
    keyRelease();
  });

  // A wheel scrolls the track natively and snap lands it on a card, with
  // nothing for the drag handler to catch. Touch used to need a line here too
  // and no longer does: pointerdown covers a finger now, and stopping the
  // drift from two places for one gesture is what stopped the rail before it
  // had been given anywhere to stop.
  //
  // Only a wheel that is actually moving the rail, though. A vertical wheel
  // over the track scrolls the page past it and leaves scrollLeft exactly
  // where it was — measured — so reading it as the reader taking the rail
  // stopped the drift for good on the way down to it. On a 13in laptop the rail
  // is most of the viewport, so scrolling the page to reach the rail is enough
  // to put the pointer over it, and the carousel was dead before it had been
  // looked at. The pointer being there already holds the drift and lets go
  // again on the way out; that is the right answer for passing through.
  //
  // Predominantly horizontal, or shift held, which is the conventional way to
  // ask a vertical wheel for a horizontal scroll. Equal deltas are the
  // diagonal start of a two-finger swipe and count as vertical: a gesture that
  // means the rail resolves into one within a frame or two.
  let wheelHeld = false;
  let wheelTimer = 0;

  function wheelFree() {
    clearTimeout(wheelTimer);
    if (!wheelHeld) return;
    wheelHeld = false;
    if (!gesturing() && drift === 'off') settle();   // its own class first
    track.classList.remove('is-wheeling');
  }

  track.addEventListener('wheel', (event) => {
    if (listed()) return;
    const sideways = event.shiftKey || Math.abs(event.deltaX) > Math.abs(event.deltaY);
    if (!sideways) return;
    // Snap stays off until the wheel lets up, for the gesture that takes the
    // rail over from the drift or a step. Given back to a rail standing between
    // two cards it pulls it to the nearest one at once, and a gentle flick went
    // on that and nowhere. wheelFree lands this one.
    if (stepFrame || drift !== 'off') wheelHeld = true;
    if (wheelHeld) {
      track.classList.add('is-wheeling');
      clearTimeout(wheelTimer);
      wheelTimer = setTimeout(wheelFree, REST_MS);
    }
    stepStop();
    driftStop(true, false);
  }, { passive: true });

  if (driftBtn) {
    driftBtn.addEventListener('click', () => {
      if (drift === 'off') driftRun();
      else driftStop();
    });
  }

  // Reduced motion is a live setting, not a load-time one.
  if (reduced.addEventListener) {
    reduced.addEventListener('change', () => {
      if (reduced.matches) driftStop();
      syncDriftBtn();
    });
  }

  // The control is worth showing only while there is something for it to do:
  // under reduced motion there is no drift, and on a viewport wide enough to
  // hold every card there is nothing to move. It also stays out of the way for
  // the second before the rail sets off, rather than sitting there offering to
  // start something that is about to start by itself.
  function syncDriftBtn() {
    if (!driftBtn) return;
    // Before the rail has ever set off the control has nothing to say, so it
    // stays out of the way — unless it is never going to set off, in which case
    // it is the only way in and has to be there from the start.
    const pending = drift === 'off' && !taken && driftsUnasked();
    driftBtn.hidden = !driftable() || pending;
  }

  // --- drag to scroll ---------------------------------------------------

  // Mouse, pen and finger alike. This was mouse-only while the browser still
  // scrolled the track horizontally on touch — driving scrollLeft underneath
  // that fought its momentum — but `touch-action: pan-y pinch-zoom` hands
  // horizontal to us, so there is no native scroll left to fight and a swipe
  // gets the same landing a drag does.
  //
  // The hazard the mouse-only rule was avoiding is still real and handled
  // below: a touch gesture can end in `pointercancel` rather than `pointerup`
  // — the browser claiming it for a vertical pan — and a cancelled pointer has
  // no click behind it to swallow.
  // Below this it is a tap or a click, not a drag. A finger is never as still
  // as a mouse: at 4px a tap with ordinary jitter registered as a drag, and
  // the click swallower below then ate the tap that was meant to open the
  // card.
  const DRAG_SLOP = { mouse: 4, touch: 12, pen: 8 };

  // Where a released drag lands. Nearest-card is the obvious rule and the
  // wrong one: it sends a drag of two fifths of a card back to the card it
  // came from, which reads as the rail refusing the gesture rather than
  // answering it.
  //
  // The bar is a tenth of a card, which is low on purpose. There is nowhere to
  // rest between two cards — the rail snaps either way — so the only question
  // a release asks is which card it ends on, and anything past the slop is a
  // deliberate answer to it. A flick means the next one whatever distance it
  // covered.
  const SNAP_FRACTION = 0.1;    // of a card
  const FLICK_SPEED = 0.2;      // px per ms

  // A flick has to have gone somewhere before it counts as one. Without a
  // floor, the jitter at the end of a tap clears the speed bar on its own and
  // the rail answers a tap by moving a card.
  const FLICK_FLOOR = 0.04;     // of a card

  let dragging = false;
  let moved = false;
  let originX = 0;
  let originScroll = 0;

  // The last sample of the gesture, for the flick test. One sample is enough:
  // it is the speed the pointer was let go at that says whether this was a
  // flick, not the average over the whole drag.
  let lastX = 0;
  let lastT = 0;
  let speed = 0;

  let slop = DRAG_SLOP.mouse;

  track.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || listed()) return;
    // A finger is not driven from here: the browser scrolls this natively on
    // the compositor, and taking that over puts every frame of the gesture on
    // the main thread behind the thumbnails. The touch path below lets it
    // scroll and only decides where the gesture lands once it is over.
    if (event.pointerType === 'touch') return;
    dragging = true;
    moved = false;
    slop = DRAG_SLOP[event.pointerType] || DRAG_SLOP.mouse;
    originX = event.clientX;
    originScroll = track.scrollLeft;
    lastX = event.clientX;
    lastT = event.timeStamp;
    speed = 0;

    // Snap comes off at the first contact, not at the first movement. Between
    // the two, the drift stopping would hand the track back to mandatory snap
    // for long enough to yank it to the previous card — which is the jump a
    // finger landing on a drifting rail used to produce. Nothing is committed
    // by this: a press that turns out to be a tap settles on pointerup.
    track.classList.add('is-dragging');
    stepStop();

    // And the rail stops under the finger. pointerenter usually has this in
    // hand already, but a pointer that arrives by landing rather than by
    // travelling may not have fired one, and a rail that keeps drifting under
    // a finger that is already down is the same complaint as the jump.
    driftHold();

    // Capture is taken only once a drag is real. Taking it here would
    // retarget the click, and the quick-look button would stop firing.
  });

  track.addEventListener('pointermove', (event) => {
    if (!dragging) return;
    const delta = event.clientX - originX;
    if (!moved && Math.abs(delta) > slop) {
      moved = true;
      // Only once the drag is real. A press that turns out to be a click — a
      // card's link, its quick-look button — has not moved the rail and should
      // not end the drift; the pointer being over the track is already holding
      // it, and it picks up again when that pointer leaves.
      driftStop(true, false);
      hush();
      pauseAll(true);
      track.setPointerCapture(event.pointerId);
    }
    if (moved) {
      const dt = event.timeStamp - lastT;
      if (dt > 0) speed = (event.clientX - lastX) / dt;
      lastX = event.clientX;
      lastT = event.timeStamp;

      const want = originScroll - delta;
      track.scrollLeft = want;
      // A recycle under the drag moves the scroll out from under the origin
      // this is measured against; without this the next frame would drag the
      // rail back by exactly the card that was just recycled. Handed the
      // position rather than asked for it, so the write above is never read
      // back.
      originScroll += recycle(want);
    }
  });

  function endDrag(event) {
    if (!dragging) return;
    dragging = false;
    if (track.hasPointerCapture(event.pointerId)) {
      track.releasePointerCapture(event.pointerId);
    }

    // Swallow the click the drag would otherwise fire on a card link.
    if (moved) {
      if (event.type === 'pointerup') swallowNextClick();
      drainWork();
      release();
    } else {
      // A tap, not a drag — but snap has been off since the contact, and the
      // drift may have left the rail between two cards. Settling animates it
      // onto one instead of letting snap take it there in a single frame.
      settle();
    }

    // After release(), not before. Dropping .is-dragging hands the track back
    // to mandatory snap, which snaps to the nearest card the moment the class
    // goes — so reading the scroll after it would measure a gesture the
    // browser had already undone, and every drag under half a card came back
    // to the card it started on. release() puts .is-stepping on first, so the
    // track is never left for a frame with neither.
    track.classList.remove('is-dragging');
    moved = false;
    if (!stepFrame) settleWork();
  }

  // originScroll is the scroll the drag started from, kept in step with every
  // recycle underneath it — so counting cards from there is counting them from
  // where the hand started, whatever the row did on the way.
  function release() {
    const w = step();
    if (w <= 0) { settle(); return; }

    const covered = (track.scrollLeft - originScroll) / w;
    const whole = Math.trunc(covered);
    const rest = covered - whole;
    const flick = Math.abs(speed) > FLICK_SPEED;

    // The low bar only answers the first question a release asks — whether the
    // rail was meant to move at all. Once whole cards have gone past, that is
    // settled, and the remainder is the ordinary one of which card you stopped
    // nearest: a drag of 1.1 cards means the next one, not the one after it.
    let cards = whole;
    const bar = whole === 0 ? SNAP_FRACTION : 0.5;
    if (Math.abs(rest) >= bar) cards += Math.sign(rest);
    // A flick that covered almost nothing still means the next one, in the
    // direction the hand was travelling — which is the opposite sign to the
    // pointer, since dragging left walks the rail forwards.
    if (cards === 0 && flick && Math.abs(covered) > FLICK_FLOOR) {
      cards = -Math.sign(speed);
    }

    stepTo(originScroll + cards * w, RELEASE_MS);
  }

  // --- the touch gesture ------------------------------------------------

  // Watched, not driven. The browser scrolls the rail, carries its own momentum
  // and picks the card to snap to; this notes that a finger is down so the
  // read mark and the drift keep out of the way, and it hands snap
  // back at the one moment that makes the fling behave.
  let touching = false;
  let touchFrom = 0;      // scroll position at touchstart
  let touchMoved = false;

  track.addEventListener('touchstart', () => {
    // A finger on a list is the page scrolling. Taken as the rail's gesture it
    // would pause every preview and wait for a landing that never comes.
    if (listed()) return;
    // A finger arriving mid-landing takes it over, and nothing else: finishing
    // it would start the previews this is about to stop.
    landing = false;
    stopWaiting();
    touching = true;
    touchMoved = false;
    touchFrom = track.scrollLeft;
    moveX = prevX = 0; moveT = prevT = 0;
    // Off only while the rail is still. Restoring mandatory snap to a rail that
    // has stopped between two cards — which is where the drift leaves it —
    // jumps to the nearest one under the finger.
    track.classList.add('is-dragging');
    stepStop();
    driftStop(true, false);
    hush();
    pauseAll(true);
  }, { passive: true });

  // Two samples, which is all that is needed to tell a flick from a slow drag.
  // The full velocity sampling this replaced ran on every scroll event of a
  // gesture and fed arithmetic that decided where to land; this only answers
  // one yes-or-no question at the end.
  let moveX = 0, moveT = 0, prevX = 0, prevT = 0;

  function moveSpeed() {
    const dt = moveT - prevT;
    return dt > 0 ? (moveX - prevX) / dt : 0;
  }

  track.addEventListener('touchmove', (event) => {
    const touch = event.touches && event.touches[0];
    if (touch) {
      prevX = moveX; prevT = moveT;
      moveX = touch.clientX; moveT = event.timeStamp;
    }
    if (!touching || touchMoved) return;
    touchMoved = true;
    // And back on at the first movement, which is the whole trick. Snap applies
    // at the end of a scroll rather than during one, so with the scroll live
    // this yanks nothing — and the fling the browser is about to plan is
    // planned with snap and scroll-snap-stop in hand, which is what makes it
    // stop at the next card instead of running through several.
    track.classList.remove('is-dragging');
  }, { passive: true });

  function endTouch() {
    if (!touching) return;
    touching = false;
    // Before the landing, which would defer these again for as long as it runs.
    drainWork();

    // A press that never moved. Snap is still held off, and giving it back to a
    // rail standing between two cards is the yank the class exists to prevent,
    // so this walks it onto one instead.
    if (!touchMoved) {
      track.classList.remove('is-dragging');
      landWalked(snapPos(track.scrollLeft));
      return;
    }

    const w = step();
    if (w <= 0) { landing = true; finishLanding(); return; }

    // Measured at touchend, before momentum has added anything: what the finger
    // asked for, and how fast it was going when it stopped asking.
    const covered = (track.scrollLeft - touchFrom) / w;
    const flick = Math.abs(moveSpeed()) > FLICK_SPEED;

    if (flick) {
      // Hands off entirely. The fling was planned with snap in hand — see the
      // touchmove handler — so it stops at the next card on its own, and a
      // scroll written from here would only fight it.
      landFlung();
      return;
    }

    // Slow enough that there is no fling to fight. Snap on its own would return
    // a short drag to the card it started on, which is right for a stray touch
    // and wrong for the deliberate short drag this rail is mostly used with.
    let cards = 0;
    if (Math.abs(covered) >= SNAP_FRACTION) {
      cards = Math.sign(covered) * Math.max(1, Math.round(Math.abs(covered)));
    }
    landWalked(snapPos(touchFrom) + cards * w);
  }

  track.addEventListener('touchend', endTouch, { passive: true });
  track.addEventListener('touchcancel', endTouch, { passive: true });

  // Armed only where a click is actually coming, and it expires either way. A
  // swallower left waiting after a cancelled gesture does not sit harmlessly:
  // it eats whatever the next tap on a card was meant to do, which is a bug
  // that surfaces one gesture later than the one that caused it.
  function swallowNextClick() {
    const eat = (click) => {
      click.preventDefault();
      click.stopPropagation();
    };
    track.addEventListener('click', eat, { capture: true, once: true });
    setTimeout(() => track.removeEventListener('click', eat, { capture: true }), 400);
  }

  track.addEventListener('pointerup', endDrag);
  track.addEventListener('pointercancel', endDrag);

  // --- quick look -------------------------------------------------------

  const box = document.querySelector('[data-lightbox]');

  if (box) {
    const panel = box.querySelector('.lightbox__panel');
    const frame = box.querySelector('[data-lightbox-frame]');
    const slugOut = box.querySelector('[data-lightbox-slug]');
    const titleOut = box.querySelector('[data-lightbox-title], #lightbox-title');
    const noteOut = box.querySelector('[data-lightbox-note]');
    const demoOut = box.querySelector('[data-lightbox-demo]');
    const figmaOut = box.querySelector('[data-lightbox-figma]');
    const sourceOut = box.querySelector('[data-lightbox-source]');
    // The repository's address is written once, on the footer's link, and
    // read from there rather than repeated here.
    const repoLink = document.querySelector('[data-repo]');
    const repo = repoLink ? repoLink.getAttribute('href').replace(/\/+$/, '') : '';
    const closers = box.querySelectorAll('[data-lightbox-close]');

    const stage = box.querySelector('.lightbox__stage');
    const variantBar = box.querySelector('[data-lightbox-variants]');
    const dotsOut = box.querySelector('[data-lightbox-dots]');
    const variantLabel = box.querySelector('[data-lightbox-variant-label]');
    const announceOut = box.querySelector('[data-lightbox-announce]');
    const playBtn = box.querySelector('[data-lightbox-play]');

    // The play control's label is state, like the drift's, so its English is
    // here and its Danish comes off the table the language module hands over.
    const QL_EN = {
      'a11y.pauseVariants': 'Pause the variants',
      'a11y.playVariants': 'Play the variants'
    };
    let qlCopy = null;
    const qlText = (key) => (qlCopy && qlCopy[key]) || QL_EN[key];

    const AUTOPLAY_MS = 4000;   // one variant every four seconds
    const NUDGE_MS = 260;       // a manual pick moves the marker at once
    // The narrowest the panel is worth being. Sizing it to the preview is
    // right until a short viewport scales the preview down far enough to drag
    // the footer's copy into a two-word column — below this the panel keeps
    // its width and the preview sits centred in it.
    const PANEL_FLOOR = 288;

    let restoreFocus = null;
    let closeTimer = null;
    let finishClose = null;   // set while the overlay is on its way out
    let lockedAt = 0;
    let currentPiece = null;
    let variants = [];
    let variantIndex = 0;
    let marker = null;
    let dotEls = [];
    let autoplayTimer = null;
    let paused = false;

    // Two different holds, and only one of them lets go. `paused` is a pointer
    // resting on the preview, and it ends when the pointer does. `autoplay` is
    // whether the variants are playing at all, and a reader turns it off by
    // taking a variant — a dot, an arrow key, focus moved into the panel, a
    // click into the component — for as long as the overlay stays open. The
    // same rule a preview's own rotation keeps: a reader outranks it, for
    // good, because a variant that someone chose and that then moves on four
    // seconds later has been taken away from them. The button is the way back.
    let autoplay = 'on';

    // open() puts focus on the close button itself, and that is not a reader
    // moving it — so the focus rule below is told to look away while it does.
    let placingFocus = false;

    const text = (el) => (el ? el.textContent.trim() : '');

    // Taking the body out of flow is what actually stops iOS scrolling the
    // page behind the overlay, and that loses the scroll position — so it is
    // held here and put back on close.
    function lockScroll() {
      lockedAt = window.scrollY || window.pageYOffset || 0;
      document.body.style.top = -lockedAt + 'px';
      document.body.classList.add('is-locked');
    }

    function unlockScroll() {
      document.body.classList.remove('is-locked');
      document.body.style.top = '';
      // Instant, whatever the page's own scroll-behavior: the page is already
      // where it was under the overlay, and html's smooth scrolling turned
      // putting it back into a visible scroll from the top on every close —
      // the 36px a reader saw after Escape.
      window.scrollTo({ top: lockedAt, behavior: 'instant' });
    }

    // Quick look runs the preview with pointer events on so the component's
    // own :hover does the work — which is nothing at all on a device that
    // cannot hover, leaving the overlay showing a frozen card. There the
    // index falls back to the same message the cards use, so the component
    // demonstrates itself. Still generic: it names no component class, and
    // the preview decides what being active means. Re-sent after a variant
    // swap, because a preview is free to rebuild its markup on one.
    function playForTouch() {
      if (!coarse.matches || box.hidden) return;
      if (!frame.contentWindow) return;
      frame.contentWindow.postMessage(
        { source: CHANNEL, type: 'preview', active: true },
        '*'
      );
    }

    // The stage has already been laid out by the flex column above, so the
    // scale is one measurement of it — no arithmetic over the bar and footer,
    // and no feedback loop, because the frame is out of flow and the panel's
    // width no longer depends on the result.
    let lightboxScale = 1;

    // From 48rem, in landscape, the preview sits beside a fixed column rather than between a
    // bar and a footer, and index.css sizes the stage from the scale. So the
    // scale is worked out from the room the overlay has, less that column —
    // not measured off a stage whose size would be the answer.
    const sideBySide = window.matchMedia('(min-width: 48rem) and (orientation: landscape)');
    // A phone held upright. The panel keeps the full width the overlay gives
    // it there rather than narrowing to the scaled preview: narrowed to its
    // 288px floor at 375x667, a long note took the height, the preview fell to
    // 0.43 — smaller than the card that opened it — and "Open study", Figma
    // and GitHub were all below the panel's edge.
    const narrow = window.matchMedia('(max-width: 30rem)');
    const bar = box.querySelector('.lightbox__bar');

    function fitStage() {
      if (box.hidden) return;

      const rootStyle = getComputedStyle(document.documentElement);
      const previewW = parseFloat(rootStyle.getPropertyValue('--preview-w'));
      const previewH = parseFloat(rootStyle.getPropertyValue('--preview-h'));
      if (!previewW || !previewH) return;

      if (sideBySide.matches && bar) {
        panel.style.width = '';
        const cs = getComputedStyle(box);
        const room = (a, b) => parseFloat(cs[a]) + parseFloat(cs[b]);
        const border = 2;   // the panel's own hairline, both sides
        const width = box.clientWidth - room('paddingLeft', 'paddingRight')
          - bar.getBoundingClientRect().width - border;
        const height = box.clientHeight - room('paddingTop', 'paddingBottom') - border;
        lightboxScale = Math.max(0, Math.min(width / previewW, height / previewH, 1));
        box.style.setProperty('--lightbox-scale', lightboxScale.toFixed(4));
        tellScale(frame, lightboxScale);
        return;
      }

      // Measure against the panel's natural width first.
      panel.style.width = '';

      if (narrow.matches) {
        lightboxScale = Math.max(0, Math.min(
          stage.clientWidth / previewW,
          stage.clientHeight / previewH,
          1
        ));
        box.style.setProperty('--lightbox-scale', lightboxScale.toFixed(4));
        tellScale(frame, lightboxScale);
        return;
      }

      // Whatever width the overlay actually has to give — the floor can never
      // exceed it, or the panel would push past the viewport it is centred in.
      const floor = Math.min(PANEL_FLOOR, panel.getBoundingClientRect().width);

      // Two passes. The panel is narrowed to whatever the scaled preview
      // actually occupies — left at its full width, a preview limited by
      // height sits in a band of panel either side of it, which reads as a
      // gap in the page rather than a frame around it. Narrowing can rewrap
      // the footer and cost a little height, so the fit is taken again.
      for (let pass = 0; pass < 2; pass++) {
        const scale = Math.min(
          stage.clientWidth / previewW,
          stage.clientHeight / previewH,
          1
        );

        box.style.setProperty('--lightbox-scale', Math.max(0, scale).toFixed(4));
        panel.style.width =
          Math.max(Math.round(previewW * scale), floor) + 'px';
        lightboxScale = Math.max(0, scale);
      }
      tellScale(frame, lightboxScale);
    }

    // Parks the marker on a dot. `ms` is how long the trip takes: the full
    // autoplay interval when it is counting down to the next swap, a short
    // nudge when someone picked a dot themselves.
    function moveMarker(i, ms) {
      const dot = dotEls[i];
      if (!marker || !dot) return;
      marker.style.transitionDuration = (reduced.matches ? 0 : ms) + 'ms';
      marker.style.setProperty('--marker-x', (dot.offsetLeft + dot.offsetWidth / 2) + 'px');
      // The row wraps on a phone, where the dots are finger-sized, so the
      // second axis is not always zero.
      marker.style.setProperty('--marker-y', (dot.offsetTop + dot.offsetHeight / 2) + 'px');
    }

    function stopAutoplay() {
      clearTimeout(autoplayTimer);
      autoplayTimer = null;
    }

    // The marker sets off for the next dot as soon as this one lands, and the
    // variant changes when it arrives — so the travel time and the interval
    // are the same number by construction, not two settings kept in step.
    function queueAutoplay() {
      stopAutoplay();
      // The pointer leaves the stage when the overlay is taken away under it,
      // and that is not a reader letting go: the variants went on stepping in
      // a closed overlay.
      if (!boxOpen) return;
      if (autoplay !== 'on' || paused || variants.length < 2) return;

      const next = (variantIndex + 1) % variants.length;
      moveMarker(next, AUTOPLAY_MS);
      autoplayTimer = setTimeout(() => showVariant(next, { marker: false }), AUTOPLAY_MS);
    }

    function showVariant(i, options) {
      if (!variants.length) return;
      const settings = options || {};
      variantIndex = (i + variants.length) % variants.length;

      frame.contentWindow.postMessage(
        { source: CHANNEL, type: 'preview:variant', index: variantIndex },
        '*'
      );
      playForTouch();

      dotEls.forEach((dot, n) => {
        dot.setAttribute('aria-current', n === variantIndex ? 'true' : 'false');
      });
      variantLabel.textContent = variants[variantIndex].label;

      // Said aloud only when a reader asked for it. The visible label above
      // follows every step; this line follows only theirs.
      if (settings.manual) announceOut.textContent = variants[variantIndex].label;

      // Autoplay has already walked the marker here; a manual pick has not.
      if (settings.marker !== false) moveMarker(variantIndex, NUDGE_MS);

      queueAutoplay();
    }

    function renderPlay() {
      if (!playBtn) return;
      playBtn.dataset.autoplay = autoplay;
      playBtn.setAttribute(
        'aria-label',
        qlText(autoplay === 'on' ? 'a11y.pauseVariants' : 'a11y.playVariants')
      );
    }

    // A reader has the variants now. The marker goes back to the dot it
    // belongs to, since it was on its way to the next one.
    function takeOver() {
      if (autoplay === 'off') return;
      autoplay = 'off';
      stopAutoplay();
      moveMarker(variantIndex, NUDGE_MS);
      renderPlay();
    }

    // Built from what the preview reported, so the index stays ignorant of
    // what any variant actually is.
    function buildDots(list) {
      variants = Array.isArray(list) ? list : [];
      dotsOut.textContent = '';
      variantBar.hidden = variants.length < 2;

      marker = null;
      dotEls = [];

      variants.forEach((variant, n) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'lightbox__dot';
        dot.setAttribute('aria-label', variant.label);
        dot.setAttribute('aria-current', n === 0 ? 'true' : 'false');
        dot.addEventListener('click', () => {
          takeOver();
          showVariant(n, { manual: true });
        });
        dotsOut.appendChild(dot);
        dotEls.push(dot);
      });

      if (variants.length > 1) {
        marker = document.createElement('span');
        marker.className = 'lightbox__dots-marker';
        dotsOut.appendChild(marker);
      }

      variantLabel.textContent = variants.length ? variants[0].label : '';
      variantIndex = 0;

      // The dots take height off the stage, so the fit has to be redone.
      fitStage();

      // Park on the first dot without animating in from the left edge.
      moveMarker(0, 0);
      void dotsOut.offsetWidth;
      queueAutoplay();
    }

    // Variants arrive with the preview's ready message, once its iframe has
    // parsed — which is after open() has already run.
    window.addEventListener('message', (event) => {
      const data = event.data;
      if (!data || data.source !== CHANNEL || data.type !== 'preview:ready') return;
      if (box.hidden || event.source !== frame.contentWindow) return;
      tellScale(frame, lightboxScale);
      tellTheme(frame);
      tellLang(frame);
      buildDots(data.variants);
      playForTouch();
    });

    // The keydown handler further down is on this document, and the preview is
    // not in it — an iframe has its own event target, and nothing bubbles
    // across the boundary. Quick look is the one place that matters: it runs
    // the preview with pointer events live, so a click on the component moves
    // focus into the frame and Escape stops closing the overlay. The preview
    // hands Escape back over the channel instead. Same guards as above: the
    // channel name, and the frame this overlay is actually showing.
    window.addEventListener('message', (event) => {
      const data = event.data;
      if (!data || data.source !== CHANNEL || data.type !== 'preview:key') return;
      if (box.hidden || event.source !== frame.contentWindow) return;
      if (data.key === 'Escape') close();
    });

    // Everything the overlay shows is read out of the card, so this is also
    // what re-runs when the page language changes under an open overlay.
    function fillFrom(piece) {
      const link = piece.querySelector('.piece__link');
      if (!link) return;
      // The card's date line, as the card has it: the date and the type.
      const typeOut = text(piece.querySelector('.piece__type'));
      slugOut.textContent = text(piece.querySelector('.piece__slug'))
        + (typeOut ? ' · ' + typeOut : '');
      titleOut.textContent = text(link);
      noteOut.textContent = text(piece.querySelector('[data-note]'));
      // Already carries ?lang= when the card links do.
      demoOut.href = link.getAttribute('href');
      // The board this study was drawn in, where the card names one. It is a
      // Figma URL rather than a path on this site, so it takes neither ?lang=
      // nor ?theme= — the other end resolves neither.
      const figma = piece.getAttribute('data-figma');
      if (figmaOut) {
        if (figma) figmaOut.href = figma;
        else figmaOut.removeAttribute('href');
        figmaOut.hidden = !figma;
      }
      // The study's own folder on GitHub: the card's link is the folder's
      // demo page, so its first path segment is the folder. Like Figma, a URL
      // on another site, so no ?lang= or ?theme=.
      if (sourceOut) {
        const path = (link.getAttribute('data-lang-link') || link.getAttribute('href') || '').split('?')[0];
        const folder = path.split('/')[0];
        const ok = repo && /^\d{4}-\d{2}-[a-z0-9-]+$/.test(folder);
        if (ok) sourceOut.href = repo + '/tree/main/' + folder;
        else sourceOut.removeAttribute('href');
        sourceOut.hidden = !ok;
      }
    }

    document.addEventListener('lang:change', (event) => {
      qlCopy = (event.detail && event.detail.copy) || null;
      renderPlay();
      if (!box.hidden && currentPiece) fillFrom(currentPiece);
    });

    // Put into the page afresh for each document. Navigating a frame that is
    // already there adds a step to the browser's history, so every quick look
    // left two behind and Back did nothing until they had been worked through.
    // A frame's first document adds none.
    function loadFrame(src) {
      const home = frame.parentNode;
      const after = frame.nextSibling;
      frame.remove();
      frame.src = src;
      home.insertBefore(frame, after);
    }

    function open(piece) {
      const preview = piece.querySelector('[data-preview]');
      const link = piece.querySelector('.piece__link');
      if (!preview || !link) return;

      // Asked for while the last one is still fading out. That one is finished
      // first: the page it locked is what the scroll position and the focus are
      // read from below, and read off a locked page they are the top and
      // nothing.
      const from = document.activeElement;
      if (finishClose) finishClose();

      currentPiece = piece;
      fillFrom(piece);

      // Live and unscaled: pointer events are on here, so the component's own
      // :hover does the work and no message contract is involved.
      stopAutoplay();
      paused = false;
      // Every overlay starts playing, except under reduced motion, where the
      // variants wait to be asked — the button offers to play them, which is
      // the rail's arrangement for its drift.
      autoplay = reduced.matches ? 'off' : 'on';
      renderPlay();
      announceOut.textContent = '';
      variants = [];
      variantIndex = 0;
      marker = null;
      dotEls = [];
      dotsOut.textContent = '';
      variantBar.hidden = true;
      // data-src, not src: the card's own frame is loaded on approach and may
      // still be empty. The path is on the card either way.
      loadFrame(preview.getAttribute('data-src') || preview.getAttribute('src'));

      // The rail must not drift on behind the overlay: the pointer has left the
      // track to get here, so its own pointerleave would otherwise release the
      // hold a moment after this opens.
      boxOpen = true;
      driftHold();

      restoreFocus = from && !box.contains(from) ? from : document.activeElement;
      box.hidden = false;
      lockScroll();
      fitStage();   // sized before it is painted, so it never opens too tall

      // Flush layout so the transition has a start value to move from, then
      // open synchronously. A requestAnimationFrame here would never fire in
      // a background tab, and the overlay would sit there at opacity 0.
      void box.offsetHeight;
      box.classList.add('is-open');

      const closeBtn = box.querySelector('.lightbox__close');
      if (closeBtn) {
        placingFocus = true;
        closeBtn.focus();
        placingFocus = false;
      }
    }

    function close() {
      // Closing already: a second Escape would start a second timer, and the
      // one left running shut whatever was opened next.
      if (box.hidden || finishClose) return;
      stopAutoplay();
      paused = false;
      currentPiece = null;
      boxOpen = false;
      box.classList.remove('is-open');

      const finish = () => {
        clearTimeout(closeTimer);
        finishClose = null;
        box.hidden = true;
        panel.style.width = '';
        loadFrame('about:blank');   // stop the preview rather than hide it
        unlockScroll();
        // Scroll is already back where it was; letting focus move it again
        // would jump the rail to wherever the card happens to sit.
        if (restoreFocus && document.contains(restoreFocus)) {
          restoreFocus.focus({ preventScroll: true });
        }
        restoreFocus = null;
        // After the focus restore, so a keyboard close keeps the rail stopped
        // and only a pointer one hands it back.
        driftRelease(DRIFT_RESUME);
      };

      if (reduced.matches) finish();
      else {
        finishClose = finish;
        closeTimer = setTimeout(finish, 320);
      }
    }

    real().forEach((piece) => {
      const button = piece.querySelector('[data-expand]');
      if (!button) return;
      button.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopPropagation();
        open(piece);
      });
    });

    closers.forEach((el) => el.addEventListener('click', close));

    window.addEventListener('resize', fitStage);
    window.addEventListener('orientationchange', fitStage);

    // A phone's toolbars collapsing changes what is visible without always
    // firing a window resize, and the panel is sized in dvh — so the stage it
    // is fitted to has moved under it.
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', fitStage);
    }

    // Hovering the preview means someone is looking at this variant: hold it,
    // and send the marker back to the dot it belongs to.
    stage.addEventListener('pointerenter', () => {
      paused = true;
      stopAutoplay();
      moveMarker(variantIndex, NUDGE_MS);
    });

    stage.addEventListener('pointerleave', () => {
      paused = false;
      queueAutoplay();
    });

    if (playBtn) {
      playBtn.addEventListener('click', () => {
        if (autoplay === 'on') {
          takeOver();
        } else {
          autoplay = 'on';
          renderPlay();
          queueAutoplay();
        }
      });
    }

    // Focus moved inside the panel is a reader at the controls — tabbing to
    // the dots, the links, the preview — and variants changing under them
    // while they do is the thing 2.2.2 is about. The play button is left out:
    // pressing it focuses it first, and it decides for itself.
    panel.addEventListener('focusin', (event) => {
      if (placingFocus || event.target === playBtn) return;
      takeOver();
    });

    // A click into the component moves focus into its frame, which this
    // document only sees as its own window losing focus. Read after the
    // event, once activeElement has caught up. This is also the touch path:
    // a finger has no hover to hold the stage with, so a tap on the preview
    // is how it says this one.
    window.addEventListener('blur', () => {
      setTimeout(() => {
        if (!box.hidden && document.activeElement === frame) takeOver();
      }, 0);
    });

    document.addEventListener('keydown', (event) => {
      if (box.hidden) return;
      if (event.key === 'Escape') { event.preventDefault(); close(); }

      if (variants.length > 1) {
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
          event.preventDefault();
          if (event.repeat) return;   // held, it would flash through them all
          takeOver();
          showVariant(variantIndex + (event.key === 'ArrowRight' ? 1 : -1), { manual: true });
        }
      }

      if (event.key !== 'Tab') return;

      // Small trap: the panel's own controls, plus the preview itself so the
      // component inside stays reachable by keyboard.
      const focusable = Array.from(
        panel.querySelectorAll('button, a[href], iframe')
      ).filter((el) => el.offsetParent !== null);
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  }

  // --- go ---------------------------------------------------------------

  const LEDE_EN = {
    pointer: 'Hover a card to run it in place, take a quick look at its '
      + 'variants, or open the study to see it in full.',
    touch: 'Tap quick look to run a card and step through its variants, or '
      + 'open the study to see it in full.'
  };

  // Held so a pointer-type change can re-render without waiting for the next
  // language switch.
  let hintCopy = null;

  function renderLedeHint(copy) {
    hintCopy = copy;
    const touch = coarse.matches;

    // The lede's closing sentence, for the same reason: there is nothing to
    // hover on a phone, and the card's own affordance is the quick-look
    // button rather than the pointer.
    if (ledeHint) {
      const key = touch ? 'head.ledeHintTouch' : 'head.ledeHint';
      ledeHint.textContent =
        (copy && copy[key]) || (touch ? LEDE_EN.touch : LEDE_EN.pointer);
    }
  }

  // apply() writes the buttons' data-i18n-aria labels before it dispatches
  // this, so re-labelling here lands after it and the wrap label survives a
  // switch made while sitting at an edge.
  document.addEventListener('lang:change', (event) => {
    renderLedeHint(event.detail.copy);
    navCopy = event.detail.copy;
    renderNav();
  });

  // A tablet gains a trackpad, or a laptop's touchscreen takes over: the hint
  // and which preview plays both hang off this, so neither can be decided
  // once at load.
  if (coarse.addEventListener) {
    coarse.addEventListener('change', () => {
      renderLedeHint(hintCopy);
      const list = real();
      list.forEach((piece) => tell(piece, false));
      // Through the same bookkeeping handoff() keeps, or it would think the
      // card it last set playing still is.
      told = -1;
      handoff();
    });
  }

  // --- rail or list ----------------------------------------------------

  // The same cards in a second layout. Nothing moves in the DOM — an iframe
  // re-inserted reloads the component inside it — so switching is an attribute
  // on <html> and index.css does the laying out. What is left for here is
  // everything that measured the rail, or ran because it was one.
  //
  // Going in, the rail is put down rather than stopped: the drift is parked
  // without counting as the reader having taken it, the wave and a handed-off
  // card are hushed, and the read mark comes off, since a list has none.
  // Coming out, the ring is rebuilt from the top the way a filter change
  // rebuilds it, and the drift sets off again only if nobody had stopped it —
  // the rule a window narrowed back into a loopable row already follows.
  function setView(view, remember) {
    const list = view === 'list';

    if (list !== listed()) {
      if (list) {
        driftStop(false, false);
        hush();
        real().forEach((piece) => {
          piece.classList.remove('is-active');
          delete piece.dataset.next;
        });
        currentActive = -1;
        onMark = false;
        document.documentElement.setAttribute('data-view', 'list');
      } else {
        document.documentElement.removeAttribute('data-view');
      }

      // Every measurement of the row is of the other layout now. rebuildRing
      // drops them, and in the list it lays the cards out newest first.
      rebuildRing();
      rescale();
      sync();
      refreshPause();
      syncDriftBtn();

      // Late, as it is at load: the rail should be seen before it moves.
      if (!list && !taken && driftsUnasked()) {
        setTimeout(() => {
          if (!listed() && drift === 'off' && !taken) driftRun();
        }, DRIFT_DELAY);
      }
    }

    // The rail is a scroll region with a tab stop of its own, for the arrow
    // keys. A list is read with the page's keys and needs no stop to hold them.
    if (list) track.removeAttribute('tabindex');
    else track.setAttribute('tabindex', '0');

    viewBtns.forEach((btn) => {
      const on = btn.dataset.viewSet === (list ? 'list' : 'rail');
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    if (remember) {
      try { localStorage.setItem(VIEW_KEY, list ? 'list' : 'rail'); } catch (err) { /* private mode */ }
    }
  }

  viewBtns.forEach((btn) => {
    btn.addEventListener('click', () => setView(btn.dataset.viewSet, true));
  });

  // A list scrolls with the page rather than inside the track, so it is the
  // page's scroll that brings a row on screen or takes it off. Coalesced onto
  // the frame the way sync is.
  let listFrame = 0;
  window.addEventListener('scroll', () => {
    if (!listed() || listFrame) return;
    listFrame = requestAnimationFrame(() => {
      listFrame = 0;
      syncVisibility();
    });
  }, { passive: true });

  // A card's date, written from its own data-date, which carries the day. The
  // markup's slug says only the year and the month, and while every study came
  // from one month, eight cards all read "2026 · 09" and the date said nothing.
  // The browser's own date formatting does the language, so there is no month
  // table to keep: "21 Sept 2026", "21. sep. 2026". A card dated only to the
  // month keeps what its markup says, and so does every card without script.
  function renderDates(lang) {
    let format;
    try {
      format = new Intl.DateTimeFormat(lang === 'da' ? 'da-DK' : 'en-GB', {
        day: 'numeric', month: 'short', year: 'numeric'
      });
    } catch (err) { return; }
    allPieces().forEach((piece) => {
      const key = piece.dataset.date || '';
      const slug = piece.querySelector('.piece__slug');
      if (!slug || !/^\d{4}-\d{2}-\d{2}/.test(key)) return;
      const date = new Date(key.slice(0, 10) + 'T12:00');
      if (!isNaN(date)) slug.textContent = format.format(date);
    });
  }

  document.addEventListener('lang:change', (event) => {
    renderDates(event.detail && event.detail.lang);
  });

  renderLedeHint(null);
  order();
  renderDates(document.documentElement.lang);
  buildFilter();   // after order(), so the options count a settled rail
  renderTech();
  number();

  // After order(), which is the last thing that touches the DOM order the ring
  // is built from. The first recycle puts a card's worth of row to the left of
  // the newest study, which is where the rail rests.
  rebuildRing();
  // A ?type= in the address narrows the rail once it has been built, so the
  // filter starts from the same row a click on it would.
  readFilterUrl();
  sync();

  // The head script may already have put the page in the list; this labels the
  // switch and the track for whichever view it found, and changes nothing else.
  setView(listed() ? 'list' : 'rail', false);

  window.addEventListener('resize', () => {
    // A window narrowed back into a row it can loop sets the rail going again,
    // unless the reader had already stopped it.
    if (!taken && drift === 'off' && driftsUnasked()) driftRun();
    syncDriftBtn();
  });
  syncDriftBtn();
  // Late enough that the previews have landed: a rail that starts moving under
  // five loading skeletons advertises the wait rather than the work.
  //
  // Unless someone got there first. A press on Next or a swipe inside this
  // delay has taken the rail, and it used to set off under them anyway.
  setTimeout(() => {
    if (!taken && drift === 'off' && driftsUnasked()) driftRun();
  }, DRIFT_DELAY);
})();


// --- arrival -------------------------------------------------------------
//
// The page arrives once, in reading order, and index.css does all of the
// moving — see its arrival section. What this adds is the one thing CSS cannot
// ask: whether a block is on screen. Anything below the fold when the page
// boots is held at its first frame and let go as it is scrolled to, so the
// footer rises when a reader reaches it rather than while nobody is looking.
//
// Last in the file, so it measures the layout the rail has already settled —
// the filter row appearing moves everything under it — and so that anything
// failing above it leaves every block to play at load, which is the page
// without this module rather than a page with a footer held for good.
//
// Held is decided once, here. A block already on screen is left alone: its
// animation has been running since the first paint, and holding it now would
// blink it out and back.

(function () {
  const blocks = Array.from(document.querySelectorAll('[data-reveal]'));
  if (!blocks.length || !('IntersectionObserver' in window)) return;

  // The held state lives in the same media query, so where that query does
  // not match there is nothing to hold and nothing to let go of.
  const motion = window.matchMedia(
    'screen and (prefers-reduced-motion: no-preference)'
  );
  if (!motion.matches) return;

  // How far up the viewport a block has to come before it counts as reached,
  // as a fraction of the height. The observer's bottom margin is the same line.
  const REVEAL_LINE = 0.9;

  const slot = (block) =>
    parseFloat(getComputedStyle(block).getPropertyValue('--arrive-at')) || 0;

  // How many steps a block's entrance takes: one, or one per child for a
  // data-reveal="each" row — read off its last child's --arrive-i, so the cap
  // on that stagger is stated once, in index.css.
  function span(block) {
    const last = block.dataset.reveal === 'each' && block.lastElementChild;
    if (!last) return 1;
    return (parseFloat(getComputedStyle(last).getPropertyValue('--arrive-i')) || 0) + 1;
  }

  // Marks a block .has-arrived once its entrance is over, which takes the
  // animation off it — see the note on replay in index.css. Cancelled counts as
  // over: a card the filter hides mid-entrance should not replay it either.
  function settle(block) {
    if (!block.getAnimations) return;
    const own = block
      .getAnimations({ subtree: true })
      .filter((a) => /^arrive/.test(a.animationName || ''));
    Promise.allSettled(own.map((a) => a.finished)).then(() => {
      block.classList.add('has-arrived');
    });
  }

  // Everything that lands in one callback is one batch, and it runs from zero
  // in the order index.css authors, with the gaps closed up: blocks sharing a
  // slot start together, and each slot starts once the one before it has had
  // its steps. The authored slots leave the footer room for a whole row of
  // cards to land first, which is right at load and a pause for nothing when
  // the rule and the footer are reached in the same scroll.
  //
  // So the footer reached on a desktop arrives as brand, rows and bar, a beat
  // apart from the moment it is seen; on a phone each arrives as it is reached.
  // Blocks still waiting. Three things let one go, and each goes through
  // release(): crossing the line, the page running out before the line can be
  // reached, and keyboard focus arriving inside it.
  const held = new Set();

  function release(blocks) {
      const landed = blocks.filter((block) => held.has(block));
      if (!landed.length) return;

      const bySlot = new Map();
      landed.forEach((block) => {
        const at = slot(block);
        bySlot.set(at, (bySlot.get(at) || []).concat(block));
      });

      let cursor = 0;
      Array.from(bySlot.keys())
        .sort((a, b) => a - b)
        .forEach((at) => {
          const group = bySlot.get(at);
          const steps = Math.max(...group.map(span));
          group.forEach((block) => {
            held.delete(block);
            seen.unobserve(block);
            block.style.setProperty('--arrive-lead', '0ms');
            block.style.setProperty('--arrive-at', String(cursor));
            block.classList.remove('is-held');
            settle(block);
          });
          cursor += steps;
        });
  }

  const seen = new IntersectionObserver(
    (entries) => {
      release(entries.filter((e) => e.isIntersecting).map((e) => e.target));
    },
    { rootMargin: '0px 0px ' + -Math.round((1 - REVEAL_LINE) * 100) + '% 0px' }
  );

  const line = window.innerHeight * REVEAL_LINE;

  blocks.forEach((block) => {
    const box = block.getBoundingClientRect();
    if (box.top < line && box.bottom > 0) {
      settle(block);
      return;
    }
    block.classList.add('is-held');
    held.add(block);
    seen.observe(block);
  });

  // The line is unreachable at the end of a page. A block whose top sits below
  // it when the page can scroll no further would wait for a scroll that never
  // comes: on a 1920x1080 screen the footer's bar stopped at 993 against a
  // line at 972, and on 1440x900 at 813 against 810, so the byline, the tip jar
  // and back to top were never shown at all. At the end of the page, whatever
  // is on screen has been reached.
  let endFrame = 0;
  function atEnd() {
    endFrame = 0;
    if (!held.size) return;
    const doc = document.documentElement;
    if (window.scrollY + window.innerHeight < doc.scrollHeight - 2) return;
    release(Array.from(held).filter(
      (block) => block.getBoundingClientRect().top < window.innerHeight
    ));
  }
  const checkEnd = () => {
    if (!endFrame) endFrame = requestAnimationFrame(atEnd);
  };
  window.addEventListener('scroll', checkEnd, { passive: true });
  window.addEventListener('resize', checkEnd);
  checkEnd();

  // And focus outranks the line: Tab reaches the footer's links long before a
  // reader has scrolled them up past it, and a focused link must be seen.
  document.addEventListener('focusin', (event) => {
    const block = event.target.closest && event.target.closest('[data-reveal]');
    if (block && held.has(block)) release([block]);
  });
})();
