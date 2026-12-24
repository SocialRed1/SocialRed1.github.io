/* ==========================================================
   Social Red — Comics (sección legal, 2026-12-24)
   Marvel/DC: SOLO catálogo informativo. La compra/lectura
   ocurre en tiendas y apps oficiales (Amazon Kindle /
   amazon.com.mx ediciones Panini en español, amazon.com en
   inglés con tag de afiliado, Marvel Comics by WEBTOON,
   DC Universe Infinite). Nunca alojamos ni enlazamos
   descargas no autorizadas.
   Dominio público: clásicos Golden Age verificados en
   Comic Book Plus / Digital Comic Museum (lectura en línea
   gratis; descarga CBZ/CBR con cuenta gratuita en el sitio
   fuente). Enlaces verificados el 2026-12-24.
   ========================================================== */
window.SR = window.SR || {};
SR.views = SR.views || {};

(function () {
  const TAG = 'socialred01-20';
  const mx = (q) => 'https://www.amazon.com.mx/s?k=' + encodeURIComponent(q);
  const us = (q) => 'https://www.amazon.com/s?k=' + encodeURIComponent(q) + '&tag=' + TAG;
  const dpMX = (asin) => 'https://www.amazon.com.mx/dp/' + asin;
  const dpUS = (asin) => 'https://www.amazon.com/dp/' + asin + '?tag=' + TAG;

  /* Ediciones: cada cómic declara en qué idioma se puede
     comprar/leer y a dónde lleva cada botón. */
  const esMX = (q, note) => ({ lang: 'es', store: 'Amazon México', format: 'Impreso / Kindle según edición', url: mx(q), note: note || 'Edición en español (Panini u otra editorial) en Amazon México' });
  const enUS = (q, note) => ({ lang: 'en', store: 'Amazon.com', format: 'Kindle / impreso', url: us(q), note: note || 'Edición en inglés en Amazon.com (enlace de afiliado)' });

  SR.COMICS = [
    /* ---------------- MARVEL ---------------- */
    { id: 'ultimate-spider-man-vol-1', brand: 'marvel', title: 'Ultimate Spider-Man Vol. 1: Familia', year: 2024, creators: 'Jonathan Hickman y Marco Checchetto', publisher: 'Marvel Comics · Panini (español)', hue: 355, next: 'ultimate-spider-man-vol-2',
      desc: 'Peter Parker recibe sus poderes ya adulto, casado y con hijos. El relanzamiento Ultimate que se convirtió en el cómic Marvel más celebrado de la década.',
      editions: [
        { lang: 'es', store: 'Amazon México', format: 'Impreso (Panini)', url: dpMX('6075824812'), note: 'Edición en español de Editorial Panini en Amazon México' },
        enUS('Ultimate Spider-Man Vol 1 Married with Children Hickman')
      ] },
    { id: 'ultimate-spider-man-vol-2', brand: 'marvel', title: 'Ultimate Spider-Man Vol. 2', year: 2025, creators: 'Jonathan Hickman y Marco Checchetto', publisher: 'Marvel Comics · Panini (español)', hue: 215,
      desc: 'Continúa la historia del Peter Parker adulto: el Duende Verde, Kraven y el precio de ser héroe con familia.',
      editions: [esMX('Ultimate Spider-Man Vol 2 Panini español'), enUS('Ultimate Spider-Man Vol 2 Hickman Checchetto')] },
    { id: 'secret-wars-2015', brand: 'marvel', title: 'Secret Wars', year: 2015, creators: 'Jonathan Hickman y Esad Ribić', publisher: 'Marvel Comics · Panini (español)', hue: 265,
      desc: 'El multiverso Marvel colapsa y el Doctor Doom se convierte en dios del Battleworld. El evento que inspiró la próxima era del MCU.',
      editions: [esMX('Secret Wars Hickman Panini español comic'), enUS('Secret Wars Jonathan Hickman Esad Ribic graphic novel')] },
    { id: 'civil-war', brand: 'marvel', title: 'Civil War', year: 2006, creators: 'Mark Millar y Steve McNiven', publisher: 'Marvel Comics · Panini (español)', hue: 220,
      desc: 'Iron Man contra Capitán América: el registro de superhéroes divide al Universo Marvel en dos bandos.',
      editions: [esMX('Civil War Marvel Panini español comic Millar'), enUS('Civil War Mark Millar Steve McNiven Marvel')] },
    { id: 'house-of-m', brand: 'marvel', title: 'Dinastía de M (House of M)', year: 2005, creators: 'Brian Michael Bendis y Olivier Coipel', publisher: 'Marvel Comics · Panini (español)', hue: 0,
      desc: 'La Bruja Escarlata reescribe la realidad: los mutantes gobiernan el mundo y Magneto es rey. "No más mutantes".',
      editions: [esMX('Dinastía de M Marvel Must Have Panini'), enUS('House of M Bendis Coipel Marvel graphic novel')] },
    { id: 'old-man-logan', brand: 'marvel', title: 'Wolverine: Old Man Logan', year: 2008, creators: 'Mark Millar y Steve McNiven', publisher: 'Marvel Comics · Panini (español)', hue: 35,
      desc: 'Un Logan envejecido cruza unos Estados Unidos repartidos entre villanos. La historia que inspiró la película Logan.',
      editions: [esMX('Old Man Logan Panini español comic'), enUS('Wolverine Old Man Logan Millar McNiven')] },
    { id: 'infinity-gauntlet', brand: 'marvel', title: 'El Guantelete del Infinito', year: 1991, creators: 'Jim Starlin, George Pérez y Ron Lim', publisher: 'Marvel Comics · Panini (español)', hue: 275,
      desc: 'Thanos reúne las Gemas del Infinito y borra a la mitad del universo con un chasquido. El clásico cósmico definitivo.',
      editions: [esMX('Guantelete del Infinito Panini español comic'), enUS('Infinity Gauntlet Jim Starlin Marvel graphic novel')] },
    { id: 'kravens-last-hunt', brand: 'marvel', title: 'Spider-Man: La última cacería de Kraven', year: 1987, creators: 'J. M. DeMatteis y Mike Zeck', publisher: 'Marvel Comics · Panini (español)', hue: 130,
      desc: 'Kraven derrota a Spider-Man, lo entierra vivo y se pone su traje para "ser mejor" que él. Oscura e imprescindible.',
      editions: [esMX('La última cacería de Kraven Panini español'), enUS('Spider-Man Kravens Last Hunt DeMatteis Zeck')] },
    { id: 'daredevil-born-again', brand: 'marvel', title: 'Daredevil: Born Again', year: 1986, creators: 'Frank Miller y David Mazzucchelli', publisher: 'Marvel Comics · Panini (español)', hue: 350,
      desc: 'Kingpin descubre la identidad de Matt Murdock y destruye su vida pieza a pieza. La obra maestra de Daredevil.',
      editions: [esMX('Daredevil Born Again Frank Miller Panini español'), enUS('Daredevil Born Again Frank Miller Mazzucchelli')] },
    { id: 'xmen-days-future-past', brand: 'marvel', title: 'X-Men: Días del futuro pasado', year: 1981, creators: 'Chris Claremont y John Byrne', publisher: 'Marvel Comics · Panini (español)', hue: 200,
      desc: 'Kitty Pryde viaja al pasado para evitar un futuro donde los Centinelas exterminaron a los mutantes.',
      editions: [esMX('X-Men Días del futuro pasado Panini español'), enUS('X-Men Days of Future Past Claremont Byrne')] },

    /* ---------------- DC ---------------- */
    { id: 'absolute-batman-vol-1', brand: 'dc', title: 'Absolute Batman Vol. 1: El zoológico', year: 2025, creators: 'Scott Snyder y Nick Dragotta', publisher: 'DC Comics · Panini (español)', hue: 230,
      desc: 'Un Batman sin fortuna ni mansión: ingeniero, enorme y brutal contra la banda Party Animals. El fenómeno DC del momento.',
      editions: [esMX('Absolute Batman Panini español comic Snyder'), enUS('Absolute Batman Vol 1 The Zoo Snyder Dragotta')] },
    { id: 'absolute-wonder-woman-vol-1', brand: 'dc', title: 'Absolute Wonder Woman Vol. 1', year: 2025, creators: 'Kelly Thompson y Hayden Sherman', publisher: 'DC Comics · Panini (español)', hue: 45,
      desc: 'Diana criada en el Infierno por Circe, con magia y una espada gigante. La reinvención más elogiada de Wonder Woman.',
      editions: [esMX('Absolute Wonder Woman Panini español comic'), enUS('Absolute Wonder Woman Vol 1 Kelly Thompson')] },
    { id: 'dc-x-sonic', brand: 'dc', title: 'DC x Sonic the Hedgehog', year: 2025, creators: 'Ian Flynn y Adam Bryce Thomas', publisher: 'DC Comics / IDW', hue: 205,
      desc: 'La Liga de la Justicia y Sonic unen fuerzas contra Darkseid. Crossover oficial DC e IDW, ideal para nuevos lectores.',
      editions: [
        { lang: 'en', store: 'Amazon México', format: 'Kindle / impreso', url: dpMX('1799505685'), note: 'Edición en inglés en Amazon México (Kindle disponible)' },
        enUS('DC x Sonic the Hedgehog Ian Flynn')
      ] },
    { id: 'dark-crisis-1', brand: 'dc', title: 'Dark Crisis N.1', year: 2022, creators: 'Joshua Williamson y Daniel Sampere', publisher: 'DC Comics · Panini (español)', hue: 260, next: 'dark-crisis-2',
      desc: 'La Liga de la Justicia ha muerto y los héroes jóvenes deben defender la Tierra de la Gran Oscuridad.',
      editions: [esMX('Dark Crisis N.1 Panini español DC'), enUS('Dark Crisis on Infinite Earths Williamson Sampere')] },
    { id: 'dark-crisis-2', brand: 'dc', title: 'Dark Crisis N.2', year: 2023, creators: 'Joshua Williamson y Daniel Sampere', publisher: 'DC Comics · Panini (español)', hue: 280,
      desc: 'Segunda parte en español: Deathstroke y su ejército cazan a los héroes mientras el multiverso se oscurece.',
      editions: [
        { lang: 'es', store: 'Amazon México', format: 'Impreso (Panini)', url: dpMX('6075784160'), note: 'Edición en español de Editorial Panini en Amazon México' },
        enUS('Dark Crisis on Infinite Earths graphic novel')
      ] },
    { id: 'superman-red-son', brand: 'dc', title: 'Superman: Hijo Rojo (Red Son)', year: 2003, creators: 'Mark Millar, Dave Johnson y Kilian Plunkett', publisher: 'DC Comics · Panini (español)', hue: 0,
      desc: '¿Y si la nave de Kal-El hubiera caído en la Unión Soviética? El Elseworlds más famoso de Superman.',
      editions: [esMX('Superman Hijo Rojo Red Son Panini español'), enUS('Superman Red Son Mark Millar graphic novel')] },
    { id: 'batman-hush', brand: 'dc', title: 'Batman: Silencio (Hush)', year: 2002, creators: 'Jeph Loeb y Jim Lee', publisher: 'DC Comics · Panini (español)', hue: 210,
      desc: 'Un villano misterioso manipula a toda la galería de Batman. Arte espectacular de Jim Lee, perfecto para empezar.',
      editions: [esMX('Batman Silencio Hush Panini español Jim Lee'), enUS('Batman Hush Jeph Loeb Jim Lee')] },
    { id: 'kingdom-come', brand: 'dc', title: 'Kingdom Come', year: 1996, creators: 'Mark Waid y Alex Ross', publisher: 'DC Comics · Panini (español)', hue: 40,
      desc: 'Los héroes clásicos regresan de su retiro en un futuro dominado por metahumanos violentos. Pintado por Alex Ross.',
      editions: [esMX('Kingdom Come DC Pocket Panini español'), enUS('Kingdom Come Mark Waid Alex Ross DC')] },
    { id: 'batman-killing-joke', brand: 'dc', title: 'Batman: La broma asesina', year: 1988, creators: 'Alan Moore y Brian Bolland', publisher: 'DC Comics · Panini (español)', hue: 140,
      desc: 'El Joker intenta demostrar que cualquiera puede volverse loco en un mal día. El origen definitivo del payaso.',
      editions: [esMX('Batman La broma asesina Panini español Alan Moore'), enUS('Batman The Killing Joke Alan Moore Brian Bolland')] },
    { id: 'watchmen', brand: 'dc', title: 'Watchmen', year: 1986, creators: 'Alan Moore y Dave Gibbons', publisher: 'DC Comics · Panini (español)', hue: 55,
      desc: '¿Quién vigila a los vigilantes? La novela gráfica que cambió el cómic para siempre, en la lista de Time de las 100 mejores novelas.',
      editions: [esMX('Watchmen Alan Moore Panini español comic'), enUS('Watchmen Alan Moore Dave Gibbons graphic novel')] },
    { id: 'dark-knight-returns', brand: 'dc', title: 'Batman: El regreso del Caballero Oscuro', year: 1986, creators: 'Frank Miller, Klaus Janson y Lynn Varley', publisher: 'DC Comics · Panini (español)', hue: 225,
      desc: 'Un Bruce Wayne de 55 años vuelve a ponerse la capa en una Gotham decadente. Incluye el duelo Batman vs Superman.',
      editions: [esMX('Batman El regreso del Caballero Oscuro Panini español'), enUS('Batman The Dark Knight Returns Frank Miller')] },

    /* ------------- DOMINIO PÚBLICO (Golden Age) ------------- */
    { id: 'phantom-lady-13', brand: 'publico', title: 'Phantom Lady #13', year: 1947, creators: 'Ruth Roche y Matt Baker', publisher: 'Fox Feature Syndicate', hue: 320, size: '11.29 MB',
      desc: 'El debut de la Phantom Lady de Fox, con el arte legendario de Matt Baker. Dominio público: léelo o descárgalo gratis.',
      read: { url: 'https://digitalcomicmuseum.com/index.php?dlid=1449', label: 'Leer / descargar gratis', source: 'Digital Comic Museum' },
      editions: [enUS('Phantom Lady Matt Baker golden age reprint')] },
    { id: 'black-terror-16', brand: 'publico', title: 'The Black Terror #16', year: 1946, creators: 'Portada de Alex Schomburg', publisher: 'Nedor / Pines', hue: 160, size: '—',
      desc: 'Bob Benton y Tim, los Terror Twins, contra villanos de feria y tesoros vakupi. Portada clásica de Schomburg.',
      read: { url: 'https://comicbookplus.com/?dlid=60359&comicpage=&b=i', label: 'Leer / descargar gratis', source: 'Comic Book Plus' },
      editions: [enUS('Black Terror golden age comics reprint')] },
    { id: 'crime-does-not-pay-22', brand: 'publico', title: 'Crime Does Not Pay #22', year: 1942, creators: 'Charles Biro y Lev Gleason', publisher: 'Lev Gleason', hue: 15, size: '—',
      desc: 'El número que lanzó el género de crimen en cómics: historias "reales" de gánsteres como Lepke. Dominio público.',
      read: { url: 'https://comicbookplus.com/?dlid=21465', label: 'Leer / descargar gratis', source: 'Comic Book Plus' },
      editions: [enUS('Crime Does Not Pay golden age reprint Biro')] },
    { id: 'daredevil-comics-1', brand: 'publico', title: 'Daredevil Comics #1', year: 1941, creators: 'Charles Biro y Bob Wood', publisher: 'Lev Gleason', hue: 350, size: '89.74 MB',
      desc: '"Daredevil Battles Hitler": una de las portadas más famosas de la Edad de Oro, con el Daredevil original (Bart Hill).',
      read: { url: 'https://comicbookplus.com/?dlid=74077&comicpage=&b=i', label: 'Leer / descargar gratis', source: 'Comic Book Plus' },
      editions: [enUS('Daredevil Comics golden age Charles Biro reprint')] },
    { id: 'whiz-comics-13', brand: 'publico', title: 'Whiz Comics #13', year: 1941, creators: 'Bill Parker y C. C. Beck', publisher: 'Fawcett Comics', hue: 45, size: '—', next: 'whiz-comics-14',
      desc: 'Capitán Marvel (hoy Shazam) contra la fuente de la juventud del Dr. Sivana. Clásico de Fawcett en dominio público.',
      read: { url: 'https://comicbookplus.com/?dlid=68554&comicpage=&b=i', label: 'Leer / descargar gratis', source: 'Comic Book Plus' },
      editions: [enUS('Shazam Captain Marvel golden age archives')] },
    { id: 'whiz-comics-14', brand: 'publico', title: 'Whiz Comics #14', year: 1941, creators: 'Bill Parker y C. C. Beck', publisher: 'Fawcett Comics', hue: 25, size: '—',
      desc: 'Continuación: el Capitán Marvel contra el poder fantasmal de Sivana, con aparición del presidente Roosevelt.',
      read: { url: 'https://Comicbookplus.com/?dlid=68417', label: 'Leer / descargar gratis', source: 'Comic Book Plus' },
      editions: [enUS('Shazam Captain Marvel golden age archives')] },
    { id: 'planet-comics-1', brand: 'publico', title: 'Planet Comics #1', year: 1940, creators: 'Estudio Eisner & Iger · portada de Lou Fine', publisher: 'Fiction House', hue: 190, size: '—',
      desc: 'El primer cómic dedicado por completo a la ciencia ficción: Flint Baker rumbo a Marte. Dominio público verificado.',
      read: { url: 'https://comicbookplus.com/?cid=878', label: 'Leer / descargar gratis', source: 'Comic Book Plus' },
      editions: [enUS('Planet Comics Roy Thomas Presents Fiction House')] },
    { id: 'blue-beetle-1', brand: 'publico', title: 'Blue Beetle #1', year: 1940, creators: 'Will Eisner y Charles Nicholas · portada de Lou Fine', publisher: 'Fox Feature Syndicate', hue: 210, size: '—',
      desc: 'El origen del Blue Beetle original, Dan Garret, policía de día y héroe de noche. Dominio público.',
      read: { url: 'https://comicbookplus.com/?dlid=16369&comicpage=&b=i', label: 'Leer / descargar gratis', source: 'Comic Book Plus' },
      editions: [enUS('Blue Beetle golden age Fox comics reprint')] },
    { id: 'jumbo-comics-13', brand: 'publico', title: 'Jumbo Comics #13', year: 1940, creators: 'Will Eisner (portada) y Bob Powell', publisher: 'Fiction House', hue: 120, size: '—',
      desc: 'Sheena, reina de la jungla, protagoniza por primera vez la portada. Aventura clásica de Fiction House.',
      read: { url: 'https://comicbookplus.com/?dlid=31146', label: 'Leer / descargar gratis', source: 'Comic Book Plus' },
      editions: [enUS('Sheena Jumbo Comics golden age reprint')] }
  ];

  /* Catálogo ampliado (js/comics-data.js): cientos de títulos
     reales por tandas. Marvel/DC solo compra oficial; dominio
     público lectura/descarga gratis en Internet Archive. */
  (window.SR_COMICS_EXTRA || []).forEach((r, i) => {
    const [brand, id, title, year, creators, desc, extra] = r;
    const hue = (year * 7 + title.length * 13 + i * 29) % 360;
    if (brand === 'publico') {
      SR.COMICS.push({ id, brand, title, year, creators, publisher: extra, hue, size: '—', desc,
        read: { url: 'https://archive.org/search?query=' + encodeURIComponent(title + ' comic'), label: 'Leer / descargar gratis', source: 'Internet Archive' },
        editions: [enUS(title + ' golden age reprint')] });
    } else {
      const label = brand === 'marvel' ? 'Marvel Comics' : 'DC Comics';
      const eds = [];
      if (extra) eds.push(esMX(title + ' Panini español comic'));
      eds.push(enUS(title + ' ' + label + ' graphic novel'));
      SR.COMICS.push({ id, brand, title, year, creators, hue, desc,
        publisher: label + (extra ? ' · Panini (español)' : ''), editions: eds });
    }
  });

  const READERS = [
    { name: 'Amazon Kindle', platform: 'Windows · Android · iPhone · iPad', hue: 35,
      text: 'Para los cómics que compres en Amazon (español e inglés). Se descargan dentro de la app para leer sin conexión.',
      links: [
        { label: 'Android', url: 'https://play.google.com/store/apps/details?id=com.amazon.kindle&hl=es_MX' },
        { label: 'iPhone / iPad', url: 'https://apps.apple.com/mx/app/amazon-kindle/id302584613' }
      ] },
    { name: 'Marvel Comics by WEBTOON', platform: 'Android · iPhone · iPad · Web', hue: 355,
      text: 'La app oficial actual de Marvel (sustituyó a Marvel Unlimited): más de 35,000 cómics con suscripción. Catálogo principalmente en inglés.',
      links: [
        { label: 'iPhone / iPad', url: 'https://apps.apple.com/us/app/marvel-comics/id6818062526?l=es-MX&platform=ipad' },
        { label: 'Buscar en Google Play', url: 'https://play.google.com/store/search?q=Marvel%20Comics%20WEBTOON&c=apps' }
      ] },
    { name: 'DC Universe Infinite', platform: 'Android · iPhone · iPad · Web', hue: 215,
      text: 'La suscripción oficial de DC, disponible en México. Miles de cómics DC para descargar y leer sin conexión; catálogo principalmente en inglés.',
      links: [
        { label: 'Sitio oficial', url: 'https://www.dcuniverseinfinite.com' },
        { label: 'iPhone / iPad', url: 'https://apps.apple.com/mx/app/dc-universe-infinite/id1329018000' }
      ] },
    { name: 'Sumatra PDF', platform: 'Windows (gratis y libre)', hue: 150,
      text: 'Lector ligero y gratuito para los archivos CBZ/CBR/PDF de los cómics de dominio público que descargues.',
      links: [
        { label: 'Descargar oficial', url: 'https://www.sumatrapdfreader.org/' },
        { label: 'Comic Book Plus', url: 'https://comicbookplus.com/' }
      ] }
  ];

  const BRANDS = {
    marvel: { label: 'Marvel', cls: 'is-marvel' },
    dc: { label: 'DC', cls: 'is-dc' },
    publico: { label: 'Dominio público', cls: 'is-publico' }
  };
  const langLabel = (l) => (l === 'es' ? 'Español latino' : 'English');
  const byId = (id) => SR.COMICS.find((c) => c.id === id);

  /* Portada oficial (miniatura local en assets/comics-covers/,
     mapa en js/comics-covers.js) sobre el diseño estilizado de
     respaldo: si no hay portada verificada o la imagen falla,
     se ve el diseño propio (lomo, banda, título y año). */
  function cover(c, big) {
    const h = c.hue || 260;
    const brand = BRANDS[c.brand].label.toUpperCase();
    const src = (window.SR_COMIC_COVERS || {})[c.id];
    return `<div class="comic-cover${big ? ' is-big' : ''}" style="--ch:${h}">
      <span class="comic-cover-band" aria-hidden="true">${SR.esc(brand)}</span>
      <span class="comic-cover-burst" aria-hidden="true"></span>
      <span class="comic-cover-title" aria-hidden="true">${SR.esc(c.title)}</span>
      <span class="comic-cover-meta" aria-hidden="true"><b>${c.year}</b><i>${SR.esc(c.creators.split(' y ')[0].split(' · ')[0])}</i></span>
      <span class="comic-cover-spine" aria-hidden="true"></span>
      ${src ? `<img class="comic-cover-img" src="${SR.esc(src)}" alt="Portada oficial de ${SR.esc(c.title)}" loading="lazy" decoding="async" onerror="this.remove()">` : ''}
    </div>`;
  }

  function langBadges(c) {
    const langs = Array.from(new Set(c.editions.map((e) => e.lang).concat(c.read ? ['en'] : [])));
    return langs.map((l) => `<span class="comic-lang is-${l}">${langLabel(l)}</span>`).join('');
  }

  function card(c) {
    return `<article class="comic-card" data-reveal>
      <button type="button" class="comic-card-btn" data-comic="${SR.esc(c.id)}" aria-label="Ver ficha de ${SR.esc(c.title)}">
        <span class="comic-card-media">${cover(c)}
          <span class="comic-brand ${BRANDS[c.brand].cls}">${BRANDS[c.brand].label}</span>
          ${c.read ? '<span class="comic-free">GRATIS</span>' : ''}
        </span>
        <span class="comic-card-body">
          <span class="comic-card-title">${SR.esc(c.title)}</span>
          <span class="comic-card-sub">${c.year} · ${SR.esc(c.creators)}</span>
          <span class="comic-card-langs">${langBadges(c)}</span>
        </span>
      </button>
    </article>`;
  }

  function openDetail(c) {
    const next = c.next ? byId(c.next) : null;
    const format = c.read ? 'CBZ / CBR (descarga) · lectura en línea' : 'Kindle / app oficial / impreso';
    const editionBtns = c.editions.map((e) => `
      <a class="comic-buy is-${e.lang}" href="${SR.esc(e.url)}" target="_blank" rel="noopener sponsored">
        <span>${SR.icon('cart')} Comprar en ${langLabel(e.lang)}</span>
        <small>${SR.esc(e.store)} · ${SR.esc(e.format)}</small>
      </a>`).join('');
    const html = `
    <button type="button" class="comic-modal-close" data-close aria-label="Cerrar">${SR.icon('close')}</button>
    <div class="comic-modal-grid">
      <div class="comic-modal-cover">${cover(c, true)}</div>
      <div class="comic-modal-info">
        <span class="comic-brand ${BRANDS[c.brand].cls}">${BRANDS[c.brand].label}</span>
        <h3>${SR.esc(c.title)}</h3>
        <p class="comic-modal-desc">${SR.esc(c.desc)}</p>
        <dl class="comic-facts">
          <div><dt>Año de lanzamiento</dt><dd>${c.year}</dd></div>
          <div><dt>Creador(es)</dt><dd>${SR.esc(c.creators)}</dd></div>
          <div><dt>Editorial</dt><dd>${SR.esc(c.publisher)}</dd></div>
          <div><dt>Empresa</dt><dd>${BRANDS[c.brand].label}</dd></div>
          <div><dt>Formato</dt><dd>${format}</dd></div>
          <div><dt>Peso</dt><dd>${SR.esc(c.size || '—')}</dd></div>
          <div><dt>Idioma(s)</dt><dd>${Array.from(new Set(c.editions.map((e) => langLabel(e.lang)).concat(c.read ? ['English (original)'] : []))).join(' · ')}</dd></div>
        </dl>
        <div class="comic-modal-actions">
          ${c.read ? `<a class="comic-buy is-free" href="${SR.esc(c.read.url)}" target="_blank" rel="noopener"><span>${SR.icon('download')} ${SR.esc(c.read.label)}</span><small>${SR.esc(c.read.source)} · dominio público</small></a>` : ''}
          ${editionBtns}
        </div>
        ${c.read ? '<p class="comic-modal-note">La lectura en línea es gratis; la descarga CBZ/CBR pide una cuenta gratuita en el sitio fuente. El botón de compra es para ediciones impresas de colección.</p>'
                 : '<p class="comic-modal-note">La compra y la descarga para leer sin conexión ocurren dentro de la tienda/app oficial. Enlace de afiliado en Amazon.com, sin costo extra para ti.</p>'}
        ${next ? `<button type="button" class="comic-next" data-next="${SR.esc(next.id)}">Siguiente parte: <b>${SR.esc(next.title)}</b> ${SR.icon('arrow')}</button>` : ''}
      </div>
    </div>`;
    const wrap = SR.openOverlay(html, { cls: 'comic-modal' });
    const nb = wrap.querySelector('[data-next]');
    if (nb) nb.addEventListener('click', () => openDetail(byId(nb.dataset.next)));
  }

  SR.comicsView = function () {
    const sec = SR.SECTIONS.comics;
    const counts = {
      marvel: SR.COMICS.filter((c) => c.brand === 'marvel').length,
      dc: SR.COMICS.filter((c) => c.brand === 'dc').length,
      publico: SR.COMICS.filter((c) => c.brand === 'publico').length
    };
    const html = `
    <section class="cat-hero comics-hero" data-accent="comics">
      <div class="cat-bg" aria-hidden="true"><span class="orb o1"></span><span class="orb o2"></span><span class="grid-lines"></span><span class="comic-halftone"></span></div>
      <div class="container cat-hero-inner">
        <p class="cat-eyebrow"><span></span>${SR.esc(sec.eyebrow)}<span></span></p>
        <h1><em>${SR.esc(sec.title[0])}</em><strong>${SR.esc(sec.title[1])}</strong></h1>
        <p class="cat-sub">${SR.esc(sec.subtitle)}</p>
        <div class="comic-stats" data-reveal>
          <span><b>${SR.COMICS.length}</b> cómics y creciendo por tandas</span><i>·</i>
          <span><b>${counts.marvel}</b> Marvel</span><i>·</i>
          <span><b>${counts.dc}</b> DC</span><i>·</i>
          <span><b>${counts.publico}</b> dominio público gratis</span>
        </div>
      </div>
    </section>

    <section class="catalog comics-catalog" data-accent="comics">
      <div class="container">
        <div class="comic-readers" data-reveal>
          <div class="comic-readers-head">
            <span class="eyebrow">Antes de leer</span>
            <h2>Apps lectoras oficiales</h2>
            <p>Instala el lector de tu plataforma: ahí se descargan y se leen los cómics que compres, en Windows, Android, iPhone y iPad.</p>
          </div>
          <div class="comic-readers-grid">
            ${READERS.map((r) => `
            <article class="comic-reader" style="--ch:${r.hue}">
              <span class="comic-reader-ic">${SR.icon('book')}</span>
              <h3>${SR.esc(r.name)}</h3>
              <small>${SR.esc(r.platform)}</small>
              <p>${SR.esc(r.text)}</p>
              <div class="comic-reader-links">
                ${r.links.map((l) => `<a href="${SR.esc(l.url)}" target="_blank" rel="noopener">${SR.esc(l.label)} ${SR.icon('arrow')}</a>`).join('')}
              </div>
            </article>`).join('')}
          </div>
        </div>

        <div class="catalog-head" data-reveal>
          <div><span class="eyebrow">Catálogo</span><h2>Elige marca e idioma</h2></div>
          <div class="catalog-tools">
            <label class="search-pill">${SR.icon('search')}<input id="comicSearch" type="search" placeholder="Buscar cómics…" autocomplete="off"></label>
            <select id="comicSort" class="select" aria-label="Ordenar cómics">
              <option value="new">Más recientes primero</option>
              <option value="old">Más antiguos primero</option>
              <option value="az">A – Z</option>
            </select>
          </div>
        </div>

        <div class="comic-filters" data-reveal>
          <div class="comic-filter-group">
            <span class="comic-filter-label">Marca</span>
            <div class="chips" id="comicBrandChips">
              <button class="chip is-active" data-brand="">Todos</button>
              <button class="chip" data-brand="marvel">Marvel</button>
              <button class="chip" data-brand="dc">DC</button>
              <button class="chip" data-brand="publico">Dominio público</button>
            </div>
          </div>
          <div class="comic-filter-group">
            <span class="comic-filter-label">Idioma</span>
            <div class="chips" id="comicLangChips">
              <button class="chip is-active" data-lang="">Ambos</button>
              <button class="chip" data-lang="es">Español latino</button>
              <button class="chip" data-lang="en">English</button>
            </div>
          </div>
        </div>

        <p class="comic-count" id="comicCount" aria-live="polite"></p>
        <div class="comic-grid" id="comicGrid"></div>
        <div class="comic-more-wrap"><button type="button" class="btn comic-more" id="comicMore" hidden>Cargar más cómics</button></div>
        <div class="comic-empty" id="comicEmpty" hidden>
          <span class="comic-empty-ic">${SR.icon('book')}</span>
          <h3>Sin resultados con esos filtros</h3>
          <p>Prueba con otra marca o cambia el idioma: los clásicos de dominio público están en su inglés original.</p>
          <button type="button" class="btn" id="comicReset">Ver todo el catálogo</button>
        </div>

        <aside class="shop-disclosure" data-reveal>
          <b>Cómo funciona y divulgación de afiliado</b>
          <p>Este catálogo reúne cientos de títulos y sigue creciendo por tandas; no es todavía el archivo completo de Marvel y DC (son decenas de miles). Social Red no aloja cómics de Marvel ni DC: cada botón te lleva a la tienda o app oficial, donde compras y descargas para leer sin conexión. Como afiliado de Amazon, gano por las compras que cumplan los requisitos en Amazon.com, sin costo adicional para ti. Los cómics de dominio público se leen y descargan gratis desde Comic Book Plus y Digital Comic Museum. Las apps oficiales de Marvel y DC tienen su catálogo principalmente en inglés; las ediciones en español latino son las de Panini en Amazon México.</p>
        </aside>
        <p class="tagline-strip">${sec.tagline.map((t) => `<span>${SR.esc(t)}</span>`).join('<i>·</i>')}</p>
      </div>
    </section>`;

    return {
      title: sec.label, view: 'category', theme: 'dark', accent: 'comics', html,
      mount(root) {
        const grid = SR.$('#comicGrid', root);
        const empty = SR.$('#comicEmpty', root);
        const count = SR.$('#comicCount', root);
        const search = SR.$('#comicSearch', root);
        const sort = SR.$('#comicSort', root);
        let brand = '';
        let lang = '';
        const PAGE = 48;
        let shown = PAGE;
        const moreBtn = SR.$('#comicMore', root);
        const hasLang = (c, l) => c.editions.some((e) => e.lang === l) || (l === 'en' && !!c.read);
        const draw = (keepShown) => {
          if (!keepShown) shown = PAGE;
          const q = SR.norm(search.value.trim());
          let list = SR.COMICS.filter((c) =>
            (!brand || c.brand === brand) &&
            (!lang || hasLang(c, lang)) &&
            (!q || SR.norm([c.title, c.creators, c.publisher, c.desc].join(' ')).includes(q)));
          if (sort.value === 'new') list.sort((a, b) => b.year - a.year || a.title.localeCompare(b.title, 'es'));
          if (sort.value === 'old') list.sort((a, b) => a.year - b.year || a.title.localeCompare(b.title, 'es'));
          if (sort.value === 'az') list.sort((a, b) => a.title.localeCompare(b.title, 'es'));
          const slice = list.slice(0, shown);
          grid.innerHTML = slice.map(card).join('');
          empty.hidden = list.length > 0;
          count.textContent = (list.length === 1 ? '1 cómic' : list.length + ' cómics') +
            (list.length > slice.length ? ' · mostrando ' + slice.length : '');
          moreBtn.hidden = list.length <= shown;
          if (!moreBtn.hidden) moreBtn.textContent = 'Cargar más cómics (' + (list.length - shown) + ' restantes)';
          SR.reveal(grid);
        };
        draw();
        moreBtn.addEventListener('click', () => { shown += PAGE; draw(true); });
        const wire = (sel, attr, set) => {
          SR.$(sel, root).addEventListener('click', (e) => {
            const b = e.target.closest('.chip');
            if (!b) return;
            SR.$$(sel + ' .chip', root).forEach((c) => c.classList.toggle('is-active', c === b));
            set(b.dataset[attr]);
            draw();
          });
        };
        wire('#comicBrandChips', 'brand', (v) => { brand = v; });
        wire('#comicLangChips', 'lang', (v) => { lang = v; });
        search.addEventListener('input', SR.debounce(draw, 120));
        sort.addEventListener('change', draw);
        grid.addEventListener('click', (e) => {
          const b = e.target.closest('[data-comic]');
          if (b) openDetail(byId(b.dataset.comic));
        });
        SR.$('#comicReset', root).addEventListener('click', () => {
          brand = ''; lang = ''; search.value = '';
          SR.$$('#comicBrandChips .chip, #comicLangChips .chip', root).forEach((c) =>
            c.classList.toggle('is-active', !(c.dataset.brand || c.dataset.lang)));
          draw();
        });
        SR._catCtx = { key: 'comics', route: 'comics' };
      }
    };
  };
})();
