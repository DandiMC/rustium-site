import { brand } from '../content'
import type { Dict } from './es'

export const fr: Dict = {
  meta: {
    title: 'Rustium — Minecraft tel qu’il a commencé, en Rust',
    description:
      'Launcher et portage en Rust des premières versions de Minecraft : {n} builds, de rd-131655 à {last}. Sans Java et sans compte.',
  },
  nav: {
    links: [
      { label: 'Les builds', href: '#builds' },
      { label: 'Fonctionnement', href: '#how' },
      { label: 'Fonctions', href: '#features' },
      { label: 'Questions', href: '#faq' },
    ],
    github: 'GitHub',
    cta: 'Télécharger',
    menuOpen: 'Ouvrir le menu',
    menuClose: 'Fermer le menu',
    language: 'Langue',
  },
  hero: {
    badge: '{n} builds en un seul installateur',
    titleA: 'Le Minecraft d’origine,',
    titleB: 'sans Java et sans ',
    highlight: 'compte',
    titleC: '',
    description:
      '{n} builds, de la Cave game tech test à {last}, portées en Rust. Un seul installateur, rien de téléchargé chez Mojang et vos mondes rangés où vous voulez.',
    primary: 'Télécharger pour Windows',
    secondary: 'Voir les builds',
    facts: ['Windows 10/11 64 bits', 'Apache 2.0'],
    shotAlt: 'Le launcher Rustium avec le sélecteur de builds et le bouton Jouer',
    windowTitle: 'Rustium.exe',
    windowMeta: 'Windows · x86_64',
  },
  strip: {
    caption: '{n} builds dans le sélecteur, toutes jouables aujourd’hui',
  },
  why: {
    eyebrow: 'Pourquoi Rustium',
    title: 'Le Minecraft original ne te laisse plus jouer à ces versions',
    description:
      'Le launcher officiel ne sert que les versions que Mojang maintient. Les pre-classic et les Classic datent de 2009 : pour en ouvrir une, il faut trouver son jar, installer Java et le lancer à la main. Rustium les embarque.',
    columns: { original: 'Minecraft original', rustium: 'Rustium' },
    rows: [
      { label: 'Ces versions', original: 'Absentes de son launcher', rustium: '40 dans un sélecteur' },
      { label: 'Java', original: 'À installer', rustium: 'Pas nécessaire' },
      { label: 'Compte', original: 'Oui', rustium: 'Aucun' },
      { label: 'Tes mondes', original: 'Dans le profil du launcher', rustium: 'Dans le dossier que tu choisis' },
    ],
    note: 'D’autres outils ouvrent les jars que tu trouves, mais il faut toujours Java et une copie de chaque version. Dans Rustium, tout n’est pas 1:1 : les six pre-classic le sont ; les Classic reconstruites et la 0.25 sont en bêta, et le sélecteur l’indique.',
  },
  builds: {
    eyebrow: 'Les {n} builds',
    title: 'De la Cave game tech test à {last}',
    description:
      'Chaque build a son propre exécutable compilé dans l’installateur : un monde créé en rd-132211 ne s’ouvre jamais avec les ids d’une autre famille.',
    tags: {
      original: 'Originale',
      rebuilt: 'Reconstruite',
    },
    genericNote: 'Elle est dans le sélecteur de Rustium : elle démarre et se joue dans le port, sans fiche rédigée pour l’instant.',
    notes: {
      'rd-131655':
        'La Cave game tech test : terre herbeuse, roche et cavernes immenses. Sans inventaire ni édition de blocs.',
      'rd-132211':
        'Le monde RubyDung : herbe, pierre et le contour qui pulse sur le bloc visé.',
      'rd-132328':
        'Le premier mob : des zombies avec la skin de Steve.',
      'rd-20090515':
        'Particules, plus de blocs et le cube de bloc dans le coin.',
      'rd-160052':
        'Le même moteur, une build plus ancienne.',
      'rd-161348':
        'La dernière pré-classique ; son jar est le même que celui de rd-20090515.',
      'mc-161607':
        'Le premier Minecraft anonyme : Échap libère la souris et aucun numéro de version ne s’affiche.',
      'mc-161616':
        'La touche Y inverse l’axe de la souris.',
      'mc-161625':
        'Corrections de texture et de la souris inversée.',
      'mc-161648':
        'Correction du mouse-look ; la dernière sans numéro de version.',
      'c0.0.3a':
        'Les cavernes reviennent, en 1024×768, avant le mode construction et le compteur de FPS.',
      'c0.0.9a':
        'Mode construction avec l’overlay blanc sur toutes les faces, compteur de FPS, 640×480 et Échap pour quitter.',
      'c0.0.10a':
        'Comme la 0.0.9a, mais Échap ne fait que libérer la souris.',
      'c0.0.11a':
        'La première Classic conservée : terrain NoiseMap avec cavernes, HUD de FPS et de chunks, et mode peinture au clic droit.',
      'c0.0.12a':
        'Eau, lave et bedrock : océan autour des îles, lacs de lave, nage et la fine brume orange sous la lave.',
    },
  },
  features: {
    eyebrow: 'Ce qu’il contient',
    title: 'Quatre choses que le launcher officiel ne fait pas',
    description: 'Tout est compilé et lié dans l’installateur : aucun runtime à installer, aucune session à ouvrir.',
    items: [
      {
        key: 'nojava',
        span: 2,
        title: 'Ni Java ni compte',
        description:
          'Le launcher et un exécutable par build sont dans l’installateur, liés uniquement aux DLL de Windows. Java ne sert que si vous cliquez sur « Mesurer les FPS ».',
      },
      {
        key: 'worlds',
        span: 1,
        title: 'Vos mondes, à l’abri',
        description: 'Une sauvegarde avant chaque enregistrement et un level.dat par instance, dans le dossier que vous choisissez.',
      },
      {
        key: 'anybuild',
        span: 1,
        title: 'Chaque build, son exécutable',
        description: 'Les ids de blocs d’une famille ne s’ouvrent jamais avec l’exécutable d’une autre.',
      },
      {
        key: 'installer',
        span: 2,
        title: 'Un installateur, sans administrateur',
        description:
          'Il s’installe par utilisateur dans %LOCALAPPDATA%\\Rustium et se met à jour par-dessus la version précédente sans toucher à vos mondes.',
      },
    ],
    requirements: [
      { label: 'Java sur le système', value: 'Pour mesurer les FPS', state: 'opt' },
      { label: 'Compte Mojang', value: 'Aucun', state: 'no' },
      { label: 'Jeu dans l’installateur', value: 'Oui', state: 'yes' },
    ],
    worldsSample: [
      { name: 'Instance par défaut', meta: 'level.dat' },
      { name: 'c0.0.12a · océan', meta: 'copie avant sauvegarde' },
      { name: 'rd-132211 · RubyDung', meta: 'dossier dédié' },
    ],
    installer: {
      sub: 'Installation par utilisateur · sans administrateur',
      keep: 'Vos mondes survivent à la mise à jour',
    },
  },
  steps: {
    eyebrow: 'Fonctionnement',
    title: 'Du téléchargement au premier bloc en une minute',
    items: [
      {
        title: 'Téléchargez l’installateur',
        description: 'Un seul .exe. Pas besoin de Rust, de Java, du launcher officiel ni d’un compte.',
      },
      {
        title: 'Choisissez une build',
        description:
          'Le sélecteur au-dessus du bouton Jouer lance n’importe laquelle des {n}, de la Cave game à {last}.',
      },
      {
        title: 'Jouez et sauvegardez',
        description:
          'Chaque instance retient son monde, son dossier et sa taille de fenêtre d’origine, et le launcher garde un level.dat pour chacune.',
      },
    ],
  },
  showcase: {
    eyebrow: 'À l’intérieur',
    title: 'Le launcher, l’onglet des mondes et une vraie partie',
    tabs: [
      {
        key: 'launcher',
        title: 'Launcher',
        description: 'Le sélecteur de builds au-dessus de Jouer, le compteur de joueurs et Nouveautés avec la version d’arrivée de chaque chose.',
        alt: 'Le launcher Rustium',
      },
      {
        key: 'worlds',
        title: 'Mondes',
        description: 'La place de chaque monde, votre dernière partie, son dossier et les instances juste en dessous.',
        alt: 'L’onglet Mondes du launcher, avec la taille et la dernière partie de chaque monde',
      },
      {
        key: 'performance',
        title: 'Performances',
        description: 'La comparaison du même monde en Java et en Rust, mesurée par le launcher lui-même.',
        alt: 'Le panneau de performances qui compare Java et Rust',
      },
      {
        key: 'game',
        title: 'En jeu',
        description: 'Classic 0.0.12a avec l’océan autour des îles et les lacs de lave en surface.',
        alt: 'Classic 0.0.12a avec eau, lave et bedrock',
      },
    ],
  },
  metrics: {
    buildsLabel: 'builds jouables',
    before: [
      { value: 5, suffix: '', label: 'langues' },
    ],
    sizeLabel: 'l’installateur complet',
    after: [{ value: 0, suffix: '', label: 'comptes à créer' }],
  },
  download: {
    eyebrow: 'Télécharger',
    description:
      'Un installateur pour Windows 64 bits. Il s’installe par-dessus la version précédente, garde vos mondes et ne demande pas d’administrateur.',
    buttonPrefix: 'Télécharger',
    platform: 'Windows 10/11 · x86_64',
    totalLabel: 'Téléchargements au total',
    releaseNotes: 'Notes de version',
    allReleases: { label: 'Toutes les versions', href: brand.releases },
    facts: { version: 'Version', size: 'Taille', published: 'Publiée le', platform: 'Plateforme' },
    unavailable: 'GitHub est injoignable pour le moment ; la dernière version connue est affichée.',
  },
  faq: {
    title: 'Questions, réponses',
    items: [
      {
        q: 'Faut-il installer Java ?',
        a: 'Non. Rustium et un exécutable par build sont déjà compilés et liés dans l’installateur ; les seules DLL utilisées sont celles de Windows. Java ne sert que si vous cliquez sur « Mesurer les FPS » pour comparer.',
      },
      {
        q: 'Faut-il un compte Mojang ou Microsoft ?',
        a: 'Non. Rustium ne télécharge rien chez Mojang : pas de connexion, pas de vérification de propriété.',
      },
      {
        q: 'D’où viennent les textures ?',
        a: 'De la copie de Minecraft déjà présente sur la machine : Rustium lit ses textures et dessine les siennes si elle n’en trouve aucune. Dans Classic 0.0.12a, l’eau, la lave et le bedrock sont importés du jar officiel c0.0.13a_03 s’il est présent, après validation des tuiles.',
      },
      {
        q: 'Où sont enregistrés mes mondes ?',
        a: 'Par défaut dans %APPDATA%\\Rustium\\worlds\\<instance>\\level.dat. Chaque instance peut pointer vers un autre dossier depuis ses options, et les instances par défaut réutilisent l’id de la build : les mondes enregistrés avant l’arrivée des instances restent où ils sont.',
      },
      {
        q: 'Que veut dire une build « reconstruite » ?',
        a: 'Que son jar n’a jamais été archivé. Elles sont reconstruites à partir du code de c0.0.11a et de ce que documente le Minecraft Wiki pour chacune, avec les textures et la police de la 0.0.11a quand il n’y a pas de jar propre. rd-131655 reprend les textures RubyDung de rd-132211.',
      },
      {
        q: 'Ça marche sous Linux ou macOS ?',
        a: 'Seul l’installateur Windows x86_64 est publié aujourd’hui. Le projet compile contre x86_64-pc-windows-gnu avec MinGW-W64 GCC ; les autres plateformes demanderaient leur propre portage et aucune build n’est publiée pour elles.',
      },
      {
        q: 'Comment mettre à jour sans rien perdre ?',
        a: 'Téléchargez le nouvel installateur et lancez-le par-dessus l’ancien : vos mondes et vos instances sont conservés. Le launcher vérifie le SHA-256 de chaque release avant de la télécharger.',
      },
      {
        q: 'Est-ce lié à Mojang ?',
        a: 'Non. La licence Apache 2.0 ne couvre que le code de Rustium : aucun code, texture ni asset de Mojang n’est présent. Minecraft est une marque de Mojang Studios ; ce projet n’est ni affilié ni approuvé par Mojang ou Microsoft.',
      },
    ],
  },
  footer: {
    blurb:
      'Launcher et portage en Rust des premières versions de Minecraft, de la Cave game tech test aux survival tests.',
    columns: [
      {
        title: 'Projet',
        links: [
          { label: 'Dépôt', href: brand.repo },
          { label: 'Issues', href: `${brand.repo}/issues` },
          { label: 'Releases', href: brand.releases },
          { label: 'Comment compiler', href: `${brand.repo}#to-build-from-source` },
        ],
      },
      {
        title: 'Téléchargements',
        links: [
          { label: 'Dernière version', href: `${brand.repo}/releases/latest` },
          { label: 'Toutes les versions', href: brand.releases },
          { label: 'Comment compiler', href: `${brand.repo}#to-build-from-source` },
          { label: 'Signaler un bug', href: `${brand.repo}/issues` },
        ],
      },
      {
        title: 'Documentation',
        links: [
          { label: 'README', href: `${brand.repo}#readme` },
          { label: 'README en espagnol', href: `${brand.repo}/blob/master/README.es.md` },
          { label: 'Licence Apache 2.0', href: `${brand.repo}/blob/master/LICENSE` },
          { label: 'NOTICE', href: `${brand.repo}/blob/master/NOTICE` },
        ],
      },
      {
        title: 'Mentions',
        links: [
          { label: 'Marques', href: `${brand.repo}#license` },
          { label: 'Licences des polices', href: `${brand.repo}/blob/master/assets/fonts/OFL.txt` },
          { label: 'Captures d’écran', href: `${brand.repo}/tree/master/docs/screenshots` },
          { label: 'DandiMC', href: 'https://dandimc.github.io/' },
        ],
      },
    ],
    socials: [{ label: 'GitHub', href: brand.repo }],
    legal: `© ${new Date().getFullYear()} DandiMC · Rustium n’est pas affilié à Mojang ni à Microsoft.`,
  },
}
