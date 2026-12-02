import { brand } from '../content'
import type { Dict } from './es'

export const de: Dict = {
  meta: {
    title: 'Rustium — Minecraft, wie es begann, in Rust',
    description:
      'Launcher und Rust-Port der ersten Minecraft-Builds: {n} Builds, von rd-131655 bis {last}. Ohne Java und ohne Konto.',
  },
  nav: {
    links: [
      { label: 'Die Builds', href: '#builds' },
      { label: 'So funktioniert es', href: '#how' },
      { label: 'Funktionen', href: '#features' },
      { label: 'Fragen', href: '#faq' },
    ],
    github: 'GitHub',
    cta: 'Herunterladen',
    menuOpen: 'Menü öffnen',
    menuClose: 'Menü schließen',
    language: 'Sprache',
  },
  hero: {
    badge: '{n} Builds in einem Installer',
    titleA: 'Das originale Minecraft,',
    titleB: 'ohne Java und ohne ',
    highlight: 'Konto',
    titleC: '',
    description:
      '{n} Builds, vom Cave game tech test bis {last}, nach Rust portiert. Ein Installer, nichts von Mojang heruntergeladen und deine Welten liegen, wo du willst.',
    primary: 'Für Windows herunterladen',
    secondary: 'Die Builds ansehen',
    facts: ['Windows 10/11, 64 Bit', 'Apache 2.0'],
    shotAlt: 'Der Rustium-Launcher mit der Build-Auswahl und der Schaltfläche Jugar',
    windowTitle: 'Rustium.exe',
    windowMeta: 'Windows · x86_64',
  },
  strip: {
    caption: '{n} Builds in der Auswahl, heute alle spielbar',
  },
  why: {
    eyebrow: 'Warum Rustium',
    title: 'Das originale Minecraft lässt dich diese Builds nicht mehr spielen',
    description:
      'Der offizielle Launcher liefert nur die Versionen, die Mojang noch pflegt. Die Pre-Classic- und Classic-Builds sind von 2009: Um eine zu öffnen, musst du ihr Jar finden, Java installieren und es von Hand starten. Rustium bringt sie mit.',
    columns: { original: 'Minecraft original', rustium: 'Rustium' },
    rows: [
      { label: 'Diese Builds', original: 'Nicht in seinem Launcher', rustium: '40 in einer Auswahl' },
      { label: 'Java', original: 'Muss installiert werden', rustium: 'Nicht nötig' },
      { label: 'Konto', original: 'Ja', rustium: 'Keins' },
      { label: 'Deine Welten', original: 'Im Profil des Launchers', rustium: 'Im Ordner deiner Wahl' },
    ],
    note: 'Andere Werkzeuge öffnen die Jars, die du findest, brauchen aber weiter Java und eine Kopie jeder Version. In Rustium ist nicht alles 1:1: die sechs Pre-Classic-Builds sind es; die rekonstruierten Classic-Builds und 0.25 sind Beta, und die Auswahl zeigt es.',
  },
  builds: {
    eyebrow: 'Die {n} Builds',
    title: 'Vom Cave game tech test bis {last}',
    description:
      'Jeder Build bringt seine eigene ausführbare Datei im Installer mit, daher öffnet sich eine Welt aus rd-132211 nie mit den Block-IDs einer anderen Familie.',
    tags: {
      original: 'Original',
      rebuilt: 'Nachgebaut',
    },
    genericNote: 'Steckt in der Rustium-Auswahl: startet und läuft im Port, bisher ohne Beschreibung.',
    notes: {
      'rd-131655':
        'Der Cave game tech test: bewachsene Erde, Fels und riesige Höhlen. Ohne Inventar und ohne Blockbearbeitung.',
      'rd-132211':
        'Die RubyDung-Welt: Gras, Stein und der pulsierende Rahmen um den Block, den du ansiehst.',
      'rd-132328':
        'Der erste Mob: Zombies mit Steves Skin.',
      'rd-20090515':
        'Partikel, mehr Blöcke und der Blockwürfel in der Ecke.',
      'rd-160052':
        'Dieselbe Engine, ein älterer Build.',
      'rd-161348':
        'Der letzte Pre-Classic; sein Jar ist dasselbe wie bei rd-20090515.',
      'mc-161607':
        'Das erste anonyme Minecraft: Escape gibt die Maus frei, eine Versionsnummer steht nicht auf dem Bildschirm.',
      'mc-161616':
        'Die Y-Taste dreht die Mausachse um.',
      'mc-161625':
        'Korrekturen an Texturen und der umgekehrten Maus.',
      'mc-161648':
        'Ein Mouse-Look-Fix; der letzte Build ohne Versionsnummer.',
      'c0.0.3a':
        'Die Höhlen sind zurück, in 1024×768, vor dem Baumodus und dem FPS-Zähler.',
      'c0.0.9a':
        'Baumodus mit weißem Overlay auf allen Seiten, FPS-Zähler, 640×480 und Escape zum Beenden.',
      'c0.0.10a':
        'Wie 0.0.9a, aber Escape gibt nur die Maus frei.',
      'c0.0.11a':
        'Die erste erhaltene Classic: NoiseMap-Gelände mit Höhlen, FPS- und Chunk-HUD sowie Farbmodus per Rechtsklick.',
      'c0.0.12a':
        'Wasser, Lava und Bedrock: Ozean um die Inseln, Lavaseen, Schwimmen und der dünne orange Dunst unter Lava.',
    },
  },
  features: {
    eyebrow: 'Was drin ist',
    title: 'Vier Dinge, die der offizielle Launcher nicht kann',
    description: 'Alles ist in den Installer kompiliert und gelinkt: keine Laufzeit zu installieren, keine Sitzung anzumelden.',
    items: [
      {
        key: 'nojava',
        span: 2,
        title: 'Kein Java, kein Konto',
        description:
          'Launcher und eine ausführbare Datei pro Build liegen im Installer, gelinkt nur gegen die Windows-DLLs. Java wird nur genutzt, wenn du „FPS messen“ drückst.',
      },
      {
        key: 'worlds',
        span: 1,
        title: 'Deine Welten, sicher',
        description: 'Eine Sicherung vor jedem Speichern und eine level.dat pro Instanz, in dem Ordner, den du wählst.',
      },
      {
        key: 'anybuild',
        span: 1,
        title: 'Jeder Build seine Datei',
        description: 'Block-IDs einer Familie öffnen sich nie mit der Datei einer anderen.',
      },
      {
        key: 'installer',
        span: 2,
        title: 'Ein Installer, kein Administrator',
        description:
          'Er installiert pro Benutzer nach %LOCALAPPDATA%\\Rustium und aktualisiert über die vorige Version, ohne deine Welten anzutasten.',
      },
    ],
    requirements: [
      { label: 'Java im System', value: 'Nur für FPS-Messung', state: 'opt' },
      { label: 'Mojang-Konto', value: 'Keins', state: 'no' },
      { label: 'Spiel im Installer', value: 'Ja', state: 'yes' },
    ],
    worldsSample: [
      { name: 'Standardinstanz', meta: 'level.dat' },
      { name: 'c0.0.12a · Ozean', meta: 'Sicherung vor dem Speichern' },
      { name: 'rd-132211 · RubyDung', meta: 'eigener Ordner' },
    ],
    installer: {
      sub: 'Installation pro Benutzer · ohne Administrator',
      keep: 'Deine Welten überstehen das Update',
    },
  },
  steps: {
    eyebrow: 'So funktioniert es',
    title: 'Vom Download zum ersten Block in einer Minute',
    items: [
      {
        title: 'Installer herunterladen',
        description: 'Eine einzige .exe. Kein Rust, kein Java, kein offizieller Launcher und kein Konto nötig.',
      },
      {
        title: 'Build auswählen',
        description:
          'Die Auswahl über der Schaltfläche Jugar startet jede der {n}, vom Cave game bis {last}.',
      },
      {
        title: 'Spielen und speichern',
        description:
          'Jede Instanz merkt sich ihre Welt, ihren Ordner und ihre ursprüngliche Fenstergröße, und der Launcher hält für jede eine level.dat bereit.',
      },
    ],
  },
  showcase: {
    eyebrow: 'Von innen',
    title: 'Der Launcher, der Welten-Tab und eine echte Partie',
    tabs: [
      {
        key: 'launcher',
        title: 'Launcher',
        description: 'Die Build-Auswahl über Jugar, der Spielerzähler und Neuigkeiten mit der Version, in der alles kam.',
        alt: 'Der Rustium-Launcher',
      },
      {
        key: 'worlds',
        title: 'Welten',
        description: 'Wie viel jede Welt belegt, wann du sie zuletzt gespielt hast, ihr Ordner und die Instanzen darunter.',
        alt: 'Der Welten-Tab des Launchers mit Größe und letzter Partie jeder Welt',
      },
      {
        key: 'performance',
        title: 'Leistung',
        description: 'Der Vergleich derselben Welt in Java und in Rust, gemessen vom Launcher selbst.',
        alt: 'Das Leistungsfenster, das Java und Rust vergleicht',
      },
      {
        key: 'game',
        title: 'Im Spiel',
        description: 'Classic 0.0.12a mit Ozean um die Inseln und Lavaseen an der Oberfläche.',
        alt: 'Classic 0.0.12a mit Wasser, Lava und Bedrock',
      },
    ],
  },
  metrics: {
    buildsLabel: 'spielbare Builds',
    before: [
      { value: 5, suffix: '', label: 'Sprachen' },
    ],
    sizeLabel: 'der komplette Installer',
    after: [{ value: 0, suffix: '', label: 'Konten anzulegen' }],
  },
  download: {
    eyebrow: 'Herunterladen',
    description:
      'Ein Installer für Windows 64 Bit. Er läuft über die vorige Version, behält deine Welten und braucht keinen Administrator.',
    buttonPrefix: 'Herunterladen',
    platform: 'Windows 10/11 · x86_64',
    totalLabel: 'Downloads insgesamt',
    releaseNotes: 'Versionshinweise',
    allReleases: { label: 'Alle Versionen', href: brand.releases },
    facts: { version: 'Version', size: 'Größe', published: 'Veröffentlicht', platform: 'Plattform' },
    unavailable: 'GitHub ist gerade nicht erreichbar; es werden die Daten der letzten bekannten Version gezeigt.',
  },
  faq: {
    title: 'Fragen, Antworten',
    items: [
      {
        q: 'Brauche ich Java?',
        a: 'Nein. Rustium und eine ausführbare Datei pro Build sind bereits kompiliert und im Installer gelinkt; die einzigen DLLs sind die von Windows. Java wird nur genutzt, wenn du „FPS messen“ drückst.',
      },
      {
        q: 'Brauche ich ein Mojang- oder Microsoft-Konto?',
        a: 'Nein. Rustium lädt nichts von Mojang, es gibt also keine Anmeldung und keine Besitzprüfung.',
      },
      {
        q: 'Woher kommen die Texturen?',
        a: 'Aus der Minecraft-Kopie, die schon auf dem Rechner liegt: Rustium liest deren Texturen und zeichnet eigene, wenn es keine findet. In Classic 0.0.12a werden Wasser, Lava und Bedrock aus dem offiziellen Jar c0.0.13a_03 importiert, wenn es vorhanden ist, mit Prüfung der Kacheln.',
      },
      {
        q: 'Wo werden meine Welten gespeichert?',
        a: 'Standardmäßig in %APPDATA%\\Rustium\\worlds\\<Instanz>\\level.dat. Jede Instanz kann in ihren Optionen auf einen anderen Ordner zeigen, und Standardinstanzen nutzen die Build-ID weiter, sodass ältere Welten bleiben, wo sie sind.',
      },
      {
        q: 'Was heißt „nachgebaut“?',
        a: 'Dass ihr Jar nie archiviert wurde. Sie werden aus dem Code von c0.0.11a und dem, was das Minecraft Wiki für jede dokumentiert, rekonstruiert – mit den Texturen und der Schrift von 0.0.11a, wenn kein eigenes Jar vorliegt. rd-131655 nutzt dieselben RubyDung-Texturen wie rd-132211.',
      },
      {
        q: 'Läuft es unter Linux oder macOS?',
        a: 'Heute wird nur der Windows-x86_64-Installer veröffentlicht. Das Projekt baut gegen x86_64-pc-windows-gnu mit MinGW-W64 GCC; andere Plattformen bräuchten einen eigenen Port, dafür gibt es noch keine Builds.',
      },
      {
        q: 'Wie aktualisiere ich ohne Verlust?',
        a: 'Lade den neuen Installer und führe ihn über den alten aus: Welten und Instanzen bleiben erhalten. Der Launcher prüft vor jedem Download den SHA-256 der Release.',
      },
      {
        q: 'Gehört das zu Mojang?',
        a: 'Nein. Die Apache-2.0-Lizenz deckt nur Rustiums Code: hier gibt es keinen Code, keine Texturen und keine Assets von Mojang. Minecraft ist eine Marke von Mojang Studios; dieses Projekt ist weder mit Mojang noch mit Microsoft verbunden.',
      },
    ],
  },
  footer: {
    blurb:
      'Launcher und Rust-Port der frühen Minecraft-Builds, vom Cave game tech test bis zu den Survival-Tests.',
    columns: [
      {
        title: 'Projekt',
        links: [
          { label: 'Repository', href: brand.repo },
          { label: 'Issues', href: `${brand.repo}/issues` },
          { label: 'Releases', href: brand.releases },
          { label: 'Selbst bauen', href: `${brand.repo}#to-build-from-source` },
        ],
      },
      {
        title: 'Downloads',
        links: [
          { label: 'Neueste Version', href: `${brand.repo}/releases/latest` },
          { label: 'Alle Versionen', href: brand.releases },
          { label: 'Selbst bauen', href: `${brand.repo}#to-build-from-source` },
          { label: 'Fehler melden', href: `${brand.repo}/issues` },
        ],
      },
      {
        title: 'Dokumentation',
        links: [
          { label: 'README', href: `${brand.repo}#readme` },
          { label: 'README auf Spanisch', href: `${brand.repo}/blob/master/README.es.md` },
          { label: 'Apache-2.0-Lizenz', href: `${brand.repo}/blob/master/LICENSE` },
          { label: 'NOTICE', href: `${brand.repo}/blob/master/NOTICE` },
        ],
      },
      {
        title: 'Rechtliches',
        links: [
          { label: 'Markenhinweis', href: `${brand.repo}#license` },
          { label: 'Schriftlizenzen', href: `${brand.repo}/blob/master/assets/fonts/OFL.txt` },
          { label: 'Screenshots', href: `${brand.repo}/tree/master/docs/screenshots` },
          { label: 'DandiMC', href: 'https://dandimc.github.io/' },
        ],
      },
    ],
    socials: [{ label: 'GitHub', href: brand.repo }],
    legal: `© ${new Date().getFullYear()} DandiMC · Rustium ist nicht mit Mojang oder Microsoft verbunden.`,
  },
}
