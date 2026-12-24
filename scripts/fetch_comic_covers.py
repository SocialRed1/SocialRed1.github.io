#!/usr/bin/env python3
"""Busca la portada oficial de cada cómic del catálogo Comics.

Fuentes legítimas de metadatos (miniaturas de identificación para un
catálogo que enlaza a compra oficial):
  1. Open Library (search.json + covers.openlibrary.org)
  2. Marvel/DC Database y Golden Age Comics (Fandom, API MediaWiki)
  3. Wikipedia EN (generator=search + pageimages, pilicense=any)

Validación antes de aceptar una portada: coincidencia de título
(traducido ES->EN con el diccionario de abajo), autor y año; si el
título trae volumen o número (#N), debe coincidir. Si la coincidencia
es dudosa, la entrada queda sin portada y el sitio muestra el diseño
estilizado de respaldo.

Salida: assets/comics-covers/<id>.jpg (~300px) y js/comics-covers.js
con el mapa id -> ruta. Uso: python3 scripts/fetch_comic_covers.py
"""
import io
import json
import re
import subprocess
import sys
import time
import unicodedata
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "assets" / "comics-covers"
UA = {"User-Agent": "SocialRedComics/1.0 (https://socialred1.github.io; catalogo Comics)"}

# Traducciones ES -> EN de franquicias y arcos frecuentes en el catálogo.
PHRASES = [
    ("los cuatro fantásticos", "Fantastic Four"), ("cuatro fantásticos", "Fantastic Four"),
    ("el increíble hulk", "The Incredible Hulk"), ("increíble hulk", "Incredible Hulk"),
    ("la patrulla-x", "X-Men"), ("patrulla-x", "X-Men"),
    ("los vengadores", "The Avengers"), ("nuevos vengadores", "New Avengers"),
    ("vengadores oscuros", "Dark Avengers"), ("imposibles vengadores", "Uncanny Avengers"),
    ("jóvenes vengadores", "Young Avengers"), ("vengadores", "Avengers"),
    ("capitán américa", "Captain America"), ("capitana marvel", "Captain Marvel"),
    ("capitán marvel", "Captain Marvel"), ("estela plateada", "Silver Surfer"),
    ("el castigador", "The Punisher"), ("castigador", "Punisher"),
    ("lobezno", "Wolverine"), ("lobezna", "Wolverine"), ("masacre", "Deadpool"),
    ("pantera negra", "Black Panther"), ("ojo de halcón", "Hawkeye"),
    ("viuda negra", "Black Widow"), ("hombre hormiga", "Ant-Man"),
    ("la avispa", "Wasp"), ("avispa", "Wasp"), ("hulka", "She-Hulk"),
    ("motorista fantasma", "Ghost Rider"), ("caballero luna", "Moon Knight"),
    ("los defensores", "The Defenders"), ("defensores", "Defenders"),
    ("nuevos mutantes", "New Mutants"), ("factor-x", "X-Factor"),
    ("fuerza-x", "X-Force"), ("generación x", "Generation X"),
    ("guardianes de la galaxia", "Guardians of the Galaxy"),
    ("la cosa del pantano", "Swamp Thing"), ("cosa del pantano", "Swamp Thing"),
    ("liga de la justicia", "Justice League"), ("v de vendetta", "V for Vendetta"),
    ("100 balas", "100 Bullets"), ("fábulas", "Fables"),
    ("y: el último hombre", "Y The Last Man"), ("el último hombre", "The Last Man"),
    ("muerte", "Death"), ("inumanos", "Inhumans"), ("inhumanos", "Inhumans"),
    ("veneno", "Venom"), ("tierra x", "Earth X"), ("los eternos", "Eternals"),
    ("howard el pato", "Howard the Duck"), ("namor, el submarinero", "Namor the Sub-Mariner"),
    ("dinastía de m", "House of M"), ("el guantelete del infinito", "Infinity Gauntlet"),
    ("guantelete del infinito", "Infinity Gauntlet"),
    ("la última cacería de kraven", "Kraven's Last Hunt"),
    ("días del futuro pasado", "Days of Future Past"),
    ("hijo rojo", "Red Son"), ("la broma asesina", "The Killing Joke"),
    ("el regreso del caballero oscuro", "The Dark Knight Returns"),
    ("la trilogía de galactus", "Galactus Trilogy"),
    ("este hombre, este monstruo", "This Man This Monster"),
    ("la guerra kree-skrull", "Kree-Skrull War"),
    ("la tumba de drácula", "Tomb of Dracula"),
    ("la muerte de gwen stacy", "The Night Gwen Stacy Died"),
    ("la saga de fénix oscura", "Dark Phoenix Saga"),
    ("dios ama, el hombre mata", "God Loves Man Kills"),
    ("la muerte del capitán marvel", "Death of Captain Marvel"),
    ("bill rayos beta", "Beta Ray Bill"),
    ("la saga del traje negro", "Black Suit Saga"),
    ("asalto a la mansión", "Under Siege"), ("círculo de sangre", "Circle of Blood"),
    ("la guerra de las armaduras", "Armor Wars"),
    ("futuro imperfecto", "Future Imperfect"), ("génesis mutante", "Mutant Genesis"),
    ("protector letal", "Lethal Protector"), ("la persecución del círculo", "Circle Chase"),
    ("la era de apocalipsis", "Age of Apocalypse"), ("la saga del clon", "Clone Saga"),
    ("diablo guardián", "Guardian Devil"), ("ultrón ilimitado", "Ultron Unlimited"),
    ("bienvenido de nuevo, frank", "Welcome Back Frank"),
    ("la gente del mañana", "Tomorrow People"), ("e de extinción", "E Is for Extinction"),
    ("vuelta a casa", "Coming Home"), ("orgullo y alegría", "Pride and Joy"),
    ("dotados", "Gifted"), ("desunidos", "Avengers Disassembled"),
    ("el soldado de invierno", "Winter Soldier"), ("planeta hulk", "Planet Hulk"),
    ("aniquilación", "Annihilation"), ("invasión secreta", "Secret Invasion"),
    ("solución a todo", "Solve Everything"), ("asedio", "Siege"),
    ("el hombre sin miedo", "Man Without Fear"), ("agente veneno", "Agent Venom"),
    ("mi vida como arma", "My Life as a Weapon"), ("la sombra roja", "Red Shadow"),
    ("presidentes muertos", "Dead Presidents"), ("mi peor enemigo", "My Own Worst Enemy"),
    ("vengadores cósmicos", "Cosmic Avengers"), ("infinito", "Infinity"),
    ("fuera de lo normal", "No Normal"), ("de entre los muertos", "From the Dead"),
    ("la diosa del trueno", "Goddess of Thunder"), ("pecado original", "Original Sin"),
    ("la visión", "The Vision"), ("el camino de lo extraño", "Way of the Weird"),
    ("las cuatro hermanas", "Four Sisters"),
    ("una nación bajo nuestros pies", "A Nation Under Our Feet"),
    ("cambiar el mundo", "Change the World"), ("el inmortal hulk", "Immortal Hulk"),
    ("casa de x / potencias de x", "House of X Powers of X"),
    ("conoce el miedo", "Know Fear"), ("rey de negro", "King in Black"),
    ("el rey devorador", "Devourer King"), ("la misión de medianoche", "Midnight Mission"),
    ("el juramento", "The Oath"), ("ley y desorden", "Laws and Disorder"),
    ("reunión familiar", "Sidekicks"), ("poder superior", "Higher Further Faster More"),
    ("guerra de reyes", "War of Kings"), ("nombre de la rosa", "Name of the Rose"),
    ("pájaro burlón", "Mockingbird"), ("el hombre en el hormiguero", "Man in the Ant Hill"),
    ("la saga de thanos", "Thanos Saga"), ("la saga de magus", "Magus Saga"),
    ("la saga de nebulón", "Nebulon Saga"), ("la saga del oso místico", "Demon Bear Saga"),
    ("la caída de los mutantes", "Fall of the Mutants"),
    ("la espada se desenvaina", "The Sword Is Drawn"), ("parábola", "Parable"),
    ("tormento", "Torment"), ("corazones de oscuridad", "Hearts of Darkness"),
    ("la canción del verdugo", "X-Cutioner's Song"),
    ("la próxima generación", "Next Generation"), ("siempre vengadores", "Avengers Forever"),
    ("enemigo del estado", "Enemy of the State"), ("el fin", "The End"),
    ("azul", "Blue"), ("amarillo", "Yellow"), ("gris", "Gray"), ("blanco", "White"),
    ("primera clase", "First Class"), ("el carnicero de dioses", "God Butcher"),
    ("infame", "Infamous"), ("lunático", "Lunatic"),
    ("mata al universo marvel", "Kills the Marvel Universe"),
    ("más buscada", "Most Wanted"), ("la hija púrpura", "Purple Daughter"),
    ("el pelotón", "The Platoon"), ("el regreso de lobezno", "Return of Wolverine"),
    ("toda una vida", "Life Story"), ("mundo roto", "Smashed"),
    ("solo la muerte es eterna", "Only Death Is Eternal"),
    ("hermanos y hermanas", "Brothers and Sisters"),
    ("los lazos que atan", "Ties That Bind"), ("ciudad de los muertos", "City of the Dead"),
    ("espíritu de venganza", "Spirits of Vengeance"), ("zona de guerra", "War Zone"),
    ("el cazador de vampiros", "Vampire Hunter"),
    ("crisis en tierras infinitas", "Crisis on Infinite Earths"),
    ("crisis infinita", "Infinite Crisis"), ("crisis final", "Final Crisis"),
    ("crisis de identidad", "Identity Crisis"), ("crisis", "Crisis"),
    ("para el hombre que lo tiene todo", "For the Man Who Has Everything"),
    ("¿qué le sucedió al hombre del mañana?", "Whatever Happened to the Man of Tomorrow"),
    ("año uno", "Year One"), ("año cero", "Zero Year"),
    ("dioses y mortales", "Gods and Mortals"), ("los cazadores", "The Hunters"),
    ("prueba de fuego", "Trial by Fire"), ("una muerte en la familia", "A Death in the Family"),
    ("pecados originales", "Original Sins"), ("el culto", "The Cult"),
    ("preludios y nocturnos", "Preludes and Nocturnes"),
    ("gotham a luz de gas", "Gotham by Gaslight"),
    ("amanecer esmeralda", "Emerald Dawn"), ("el último czarniano", "The Last Czarnian"),
    ("estación de nieblas", "Season of Mists"), ("veneno", "Venom"),
    ("hábitos peligrosos", "Dangerous Habits"), ("nacido para correr", "Born to Run"),
    ("la muerte de superman", "The Death of Superman"),
    ("la caída del murciélago", "Knightfall"), ("el alto coste de la vida", "The High Cost of Living"),
    ("el regreso de barry allen", "The Return of Barry Allen"),
    ("pecados del padre", "Sins of the Father"), ("amor loco", "Mad Love"),
    ("rumbo a texas", "Gone to Texas"), ("velocidad terminal", "Terminal Velocity"),
    ("nuevo orden mundial", "New World Order"), ("el largo Halloween", "The Long Halloween"),
    ("un caballero en blüdhaven", "A Knight in Bludhaven"),
    ("de vuelta a las calles", "Back on the Street"),
    ("las cuatro estaciones", "For All Seasons"),
    ("primer disparo, último aviso", "First Shot Last Call"),
    ("torre de babel", "Tower of Babel"), ("tierra 2", "Earth 2"),
    ("el diablo en la puerta", "Devil in the Gateway"), ("carcaj", "Quiver"),
    ("el rastro de catwoman", "Trail of the Catwoman"),
    ("sin hombres", "Unmanned"), ("leyendas en el exilio", "Legends in Exile"),
    ("legado", "Legacy"), ("un juego de niños", "A Kid's Game"),
    ("renacimiento", "Rebirth"), ("la nueva frontera", "The New Frontier"),
    ("si vas a roma", "When in Rome"), ("bajo la capucha roja", "Under the Red Hood"),
    ("hombre de acero", "Man of Steel"), ("el hombre que ríe", "The Man Who Laughs"),
    ("batman e hijo", "Batman and Son"), ("el último hijo", "Last Son"),
    ("la guerra de los sinestro corps", "Sinestro Corps War"),
    ("país indio", "Indian Country"), ("la noche más oscura", "Blackest Night"),
    ("renacido", "Reborn"), ("fuera del bosque", "Out of the Deep Woods"),
    ("el espejo oscuro", "The Black Mirror"), ("el día más brillante", "Brightest Day"),
    ("tierra uno", "Earth One"), ("el tribunal de los búhos", "The Court of Owls"),
    ("la fosa", "The Trench"), ("sangre", "Blood"), ("la caza", "The Hunt"),
    ("origen", "Origin"), ("la muerte de la familia", "Death of the Family"),
    ("overtura", "Overture"), ("calor en la ciudad", "Hot in the City"),
    ("la guerra de darkseid", "Darkseid War"), ("yo soy gotham", "I Am Gotham"),
    ("las mentiras", "The Lies"), ("hijo de superman", "Son of Superman"),
    ("mejor que batman", "Better Than Batman"), ("la cámara negra", "The Black Vault"),
    ("el rayo golpea dos veces", "Lightning Strikes Twice"),
    ("el ahogamiento", "The Drowning"), ("caballero blanco", "White Knight"),
    ("con denado", "Damned"), ("condenado", "Damned"),
    ("el último caballero de la tierra", "Last Knight on Earth"),
    ("sonrisa asesina", "Killer Smile"), ("los tres jokers", "Three Jokers"),
    ("tierra muerta", "Dead Earth"), ("estado de miedo", "Fear State"),
    ("los mejores del mundo", "World's Finest"), ("el caballero", "The Knight"),
    ("forajida", "Outlaw"), ("el zoológico", "The Zoo"), ("familia", "Married with Children"),
    ("silencio", "Hush"), ("la saga de ra's al ghul", "Tales of the Demon"),
    ("la muerte de un príncipe", "Death of a Prince"),
    ("el contrato de judas", "The Judas Contract"),
    ("la saga de korvac", "Korvac Saga"), ("el demonio en la botella", "Demon in a Bottle"),
    ("la saga de elektra", "Elektra Saga"), ("honor", "Honor"),
    ("la llegada de veneno", "Venom"), ("justicia, como el rayo", "Justice Like Lightning"),
    ("el cliente", "The Client"), ("fama y fortuna", "Fame and Fortune"),
    ("lo fantástico", "The Fantastic"), ("fuga", "Breakout"),
    ("reuníos", "Assemble"), ("el origen", "Origin"),
    ("primera aparición", "First Appearance"), ("el nacimiento", "Coming"),
    ("la nueva patrulla-x", "All-New X-Men"), ("la llegada", "Coming"),
]
WORDS = {
    "el": "", "la": "", "los": "", "las": "", "de": "", "del": "", "y": "and",
    "en": "in", "un": "", "una": "", "contra": "vs", "hombre": "Man",
    "mujer": "Woman", "muerte": "Death", "guerra": "War", "saga": "Saga",
    "origen": "Origin", "regreso": "Return", "nacimiento": "Birth",
    "familia": "Family", "hija": "Daughter", "hijo": "Son", "rey": "King",
    "dios": "God", "trueno": "Thunder", "hechicero": "Sorcerer",
    "supremo": "Supreme", "miedo": "Fear", "destino": "Destiny",
    "mundo": "World", "tierra": "Earth", "noche": "Night", "día": "Day",
    "sangre": "Blood", "fuego": "Fire", "hielo": "Ice", "oscuro": "Dark",
    "oscura": "Dark", "nuevo": "New", "nueva": "New", "último": "Last",
    "última": "Last", "primera": "First", "primero": "First",
    "increíble": "Incredible", "fantástico": "Fantastic",
}
STOP = {"the", "a", "an", "of", "and", "in", "on", "to", "vol", "volume",
        "comics", "comic", "graphic", "novel", "marvel", "dc"}


def norm(s):
    s = unicodedata.normalize("NFKD", s or "")
    s = "".join(c for c in s if not unicodedata.combining(c))
    return re.sub(r"[^a-z0-9# ]", " ", s.lower()).split()


def tokens(s):
    return [t for t in norm(s) if t not in STOP and len(t) > 1]


def to_english(title):
    t = title
    # Título en inglés entre paréntesis manda.
    m = re.search(r"\(([^)]+)\)", t)
    if m and re.search(r"[A-Za-z]{3}", m.group(1)):
        head = t.split(":")[0].split("(")[0].strip()
        # Solo el personaje/franquicia del encabezado + título en inglés.
        return (head + " " + m.group(1)).strip() if ":" in t.split("(")[0] else m.group(1).strip()
    low = t.lower()
    for es, en in sorted(PHRASES, key=lambda p: -len(p[0])):
        low = low.replace(es, en)
    out = []
    for w in re.split(r"(\s+)", low):
        key = w.strip(" :¡!¿?.,-").lower()
        if key in WORDS:
            out.append(WORDS[key])
        else:
            out.append(w)
    q = re.sub(r"\s+", " ", "".join(out)).strip(" :-")
    return q


def get_json(url, tries=2):
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers=UA)
            with urllib.request.urlopen(req, timeout=25) as r:
                return json.load(r)
        except Exception:
            if i == tries - 1:
                return None
            time.sleep(1.5 * (i + 1))
    return None


def surnames(creators):
    names = re.split(r"\s+y\s+|,\s*|·", creators or "")
    out = []
    for n in names:
        parts = [p for p in norm(n) if p not in ("portada", "estudio", "editorial", "de", "la")]
        if parts:
            out.append(parts[-1])
    return out


def vol_issue(title):
    vol = re.search(r"vol\.?\s*(\d+)", title.lower())
    issue = re.search(r"#\s*(\d+)", title)
    return (vol.group(1) if vol else None, issue.group(1) if issue else None)


def score_candidate(c, eng, cand_title, cand_authors, cand_year):
    """Devuelve puntaje o None si se descarta."""
    vol, issue = vol_issue(c["title"])
    ctoks = tokens(cand_title)
    etoks = tokens(eng)
    if not etoks or not ctoks:
        return None
    if vol:
        m = re.search(r"(?:vol|volume)\.?\s*(\d+)", cand_title.lower())
        if m and m.group(1) != vol:
            return None
        if not m and vol != "1":
            return None
    if issue:
        nums = re.findall(r"#?\s*\b(\d{1,4})\b", cand_title)
        if issue not in nums:
            return None
    overlap = len(set(etoks) & set(ctoks)) / len(set(etoks))
    auth = surnames(c["creators"])
    cand_auth = " ".join(norm(" ".join(cand_authors or [])))
    auth_hit = any(a in cand_auth.split() for a in auth if len(a) > 2)
    if overlap < 0.5:
        return None
    if not auth_hit and overlap < 0.85:
        return None
    score = overlap * 10 + (3 if auth_hit else 0)
    if cand_year:
        diff = cand_year - c["year"]
        if diff < -3:
            return None
        score += 2 if diff <= 12 else 0.5
    return score


def from_openlibrary(c, eng):
    author = (c["creators"].split(" y ")[0].split(",")[0]).strip()
    queries = [
        "https://openlibrary.org/search.json?title=" + urllib.parse.quote(eng) +
        "&author=" + urllib.parse.quote(author) +
        "&limit=10&fields=title,author_name,first_publish_year,cover_i",
        "https://openlibrary.org/search.json?q=" + urllib.parse.quote(eng + " " + author) +
        "&limit=10&fields=title,author_name,first_publish_year,cover_i",
    ]
    best = None
    for u in queries:
        d = get_json(u)
        if not d:
            continue
        for doc in d.get("docs", []):
            if not doc.get("cover_i"):
                continue
            s = score_candidate(c, eng, doc.get("title", ""), doc.get("author_name"),
                                doc.get("first_publish_year"))
            if s and (best is None or s > best[0]):
                best = (s, "https://covers.openlibrary.org/b/id/%s-L.jpg" % doc["cover_i"],
                        "Open Library: " + doc.get("title", ""))
        if best and best[0] >= 12:
            break
    return best


BAD_DESC = ("film", "television", "tv series", "video game", "fictional character",
            "actor", "singer", "album", "song", "novel by", "football")
GOOD_DESC = ("comic", "graphic novel", "story arc", "storyline", "manga", "webcomic")
BAD_FILE = ("poster", "logo", "screenshot", "blu-ray", "dvd", "soundtrack", "trailer")


def from_wikipedia(c, eng):
    author = surnames(c["creators"])
    q = eng + " comic" + (" " + author[0] if author else "")
    u = ("https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=" +
         urllib.parse.quote(q) + "&gsrlimit=6&prop=pageimages|description" +
         "&piprop=thumbnail&pithumbsize=400&pilicense=any&format=json")
    d = get_json(u)
    if not d:
        return None
    best = None
    vol, issue = vol_issue(c["title"])
    for p in d.get("query", {}).get("pages", {}).values():
        thumb = (p.get("thumbnail") or {}).get("source")
        if not thumb:
            continue
        desc = (p.get("description") or "").lower()
        if any(b in desc for b in BAD_DESC):
            continue
        if desc and not any(g in desc for g in GOOD_DESC):
            continue
        fname = urllib.parse.unquote(thumb.rsplit("/", 1)[-1]).lower()
        if any(b in fname for b in BAD_FILE):
            continue
        if issue and not re.search(r"(?<!\d)" + issue + r"(?!\d)", fname.replace("_", " ")):
            # Portada de la serie pero no de ese número: solo vale si el
            # artículo es exactamente ese número/título.
            if issue not in p["title"]:
                continue
        s = score_candidate(c, eng, p["title"], [], None)
        if s is None:
            # Artículo de la serie/arco: exige solape alto de título.
            et, ct = set(tokens(eng)), set(tokens(p["title"]))
            if not et or len(et & ct) / len(et) < 0.7:
                continue
            s = 8
        if best is None or s > best[0]:
            best = (s, thumb.split("?")[0], "Wikipedia: " + p["title"])
    return best


BAD_FANDOM = ("logo", "blank", "facsimile", "textless", "variant", "poster",
              "screenshot", "promo", "banner", "archives", "collected")


def from_fandom(c, eng):
    """Marvel Database / DC Database (Fandom): portada exacta por número."""
    wikis = {"marvel": ["marvel"], "dc": ["dc"], "publico": ["goldenagecomics", "dc", "marvel"]}[c["brand"]]
    vol, issue = vol_issue(c["title"])
    queries = [eng]
    base = re.sub(r"#\s*\d+", "", eng).split(":")[0].strip()
    if issue:
        queries.insert(0, "%s Vol 1 %s" % (base, issue))
    best = None
    for wiki in wikis:
        if issue:
            titles = "|".join(["%s Vol 1 %s" % (base, issue), "%s %s" % (base, issue),
                               "%s Vol 1 #%s" % (base, issue)])
            u = ("https://%s.fandom.com/api.php?action=query&titles=" % wiki +
                 urllib.parse.quote(titles) +
                 "&prop=pageimages&piprop=thumbnail&pithumbsize=400&format=json")
            d = get_json(u)
            for pg in (d or {}).get("query", {}).get("pages", {}).values():
                thumb = (pg.get("thumbnail") or {}).get("source")
                if not thumb or "missing" in pg:
                    continue
                fname = urllib.parse.unquote(thumb.split("/revision/")[0].rsplit("/", 1)[-1]).lower()
                if any(b in fname for b in BAD_FANDOM):
                    continue
                if re.search(r"(?<!\d)" + issue + r"(?!\d)", (pg["title"] + " " + fname).replace("_", " ")):
                    return (15, thumb, "%s Database: %s" % (wiki.upper(), pg["title"]))
        for q in queries:
            u = ("https://%s.fandom.com/api.php?action=query&generator=search&gsrsearch=" % wiki +
                 urllib.parse.quote(q) + "&gsrlimit=6&prop=pageimages" +
                 "&piprop=thumbnail&pithumbsize=400&format=json")
            d = get_json(u)
            if not d:
                continue
            for p in d.get("query", {}).get("pages", {}).values():
                thumb = (p.get("thumbnail") or {}).get("source")
                if not thumb:
                    continue
                fname = urllib.parse.unquote(thumb.split("/revision/")[0].rsplit("/", 1)[-1]).lower()
                if any(b in fname for b in BAD_FANDOM):
                    continue
                if issue and not re.search(r"(?<!\d)" + issue + r"(?!\d)",
                                           (p["title"] + " " + fname).replace("_", " ")):
                    continue
                et, ct = set(tokens(base if issue else eng)), set(tokens(p["title"]))
                overlap = len(et & ct) / len(et) if et else 0
                if overlap < 0.5:
                    continue
                s = overlap * 10 + (4 if issue else 0)
                if best is None or s > best[0]:
                    best = (s, thumb, "%s Database: %s" % (wiki.upper(), p["title"]))
            if best and best[0] >= 13:
                return best
    return best


def download_cover(url, dest):
    try:
        req = urllib.request.Request(url, headers=UA)
        with urllib.request.urlopen(req, timeout=30) as r:
            data = r.read()
        img = Image.open(io.BytesIO(data)).convert("RGB")
        if img.width < 120 or img.height < 150:
            return False
        if img.height < img.width:  # apaisada: no es portada
            return False
        img.thumbnail((300, 460))
        img.save(dest, "JPEG", quality=82, optimize=True)
        return dest.stat().st_size > 4000
    except Exception:
        return False


def load_catalog():
    js = """
global.window=global; global.SR={views:{},esc:s=>s,icon:()=>'',SECTIONS:{comics:{}}};
require('./js/comics-data.js'); require('./js/comics-catalog.js');
console.log(JSON.stringify(SR.COMICS.map(c=>({id:c.id,brand:c.brand,title:c.title,year:c.year,creators:c.creators}))));
"""
    out = subprocess.run(["node", "-e", js], cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


# Portadas detectadas como equivocadas en revisión visual (2026-12-24):
# quedan con el diseño estilizado de respaldo.
SKIP = {"ultimate-spider-man-vol-2", "batman-amor-loco-1994", "batman-caballero-blanco-2017"}


def process(c):
    if c["id"] in SKIP:
        dest = OUT_DIR / (c["id"] + ".jpg")
        if dest.exists():
            dest.unlink()
        return c["id"], None, ""
    eng = to_english(c["title"])
    dest = OUT_DIR / (c["id"] + ".jpg")
    if dest.exists() and dest.stat().st_size > 4000:
        return c["id"], "cache", eng
    for finder in (from_fandom, from_openlibrary, from_wikipedia):
        try:
            found = finder(c, eng)
        except Exception:
            found = None
        if found and download_cover(found[1], dest):
            return c["id"], found[2], eng
        if dest.exists():
            dest.unlink()
    return c["id"], None, eng


def main():
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    comics = load_catalog()
    print("Catálogo:", len(comics), flush=True)
    results = {}
    with ThreadPoolExecutor(max_workers=3) as ex:
        for i, (cid, source, eng) in enumerate(ex.map(process, comics), 1):
            results[cid] = source
            if i % 50 == 0:
                ok = sum(1 for v in results.values() if v)
                print(f"{i}/{len(comics)} · con portada {ok}", flush=True)
    ok = {k: v for k, v in results.items() if v}
    lines = ["/* Portadas oficiales (miniaturas de identificación) — generado por",
             "   scripts/fetch_comic_covers.py desde Open Library / Wikipedia.",
             "   Las entradas sin portada usan el diseño estilizado de respaldo. */",
             "window.SR_COMIC_COVERS = {"]
    for c in comics:
        if c["id"] in ok:
            lines.append("  %s: 'assets/comics-covers/%s.jpg'," % (json.dumps(c["id"]), c["id"]))
    lines.append("};")
    (ROOT / "js" / "comics-covers.js").write_text("\n".join(lines) + "\n")
    by_brand = {}
    for c in comics:
        b = by_brand.setdefault(c["brand"], [0, 0])
        b[1] += 1
        if c["id"] in ok:
            b[0] += 1
    total = sum(p.stat().st_size for p in OUT_DIR.glob("*.jpg"))
    print("Con portada oficial:", len(ok), "/", len(comics))
    print("Por marca (con/total):", by_brand)
    print("Tamaño total portadas: %.1f MB" % (total / 1e6))
    missing = [c["title"] for c in comics if c["id"] not in ok]
    print("Sin portada (%d): %s" % (len(missing), "; ".join(missing[:40])))


if __name__ == "__main__":
    sys.exit(main())
