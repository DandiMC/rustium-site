import { brand } from '../content'
import type { Dict } from './es'

export const fr: Dict = {
  meta: {
    title: 'Rustium — Minecraft tel qu’il a commencé, en Rust',
    description:
      'Launcher et portage en Rust des premières versions de Minecraft : quinze builds, de rd-131655 à Classic 0.0.12a. Sans Java et sans compte.',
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
    badge: 'inclut Classic 0.0.12a',
    titleA: 'Le Minecraft d’origine,',
    titleB: 'sans Java et sans ',
    highlight: 'compte',
    titleC: '',
    description:
      'Quinze builds, de la Cave game tech test à Classic 0.0.12a, portées en Rust. Un seul installateur, rien de téléchargé chez Mojang et vos mondes rangés où vous voulez.',
    primary: 'Télécharger pour Windows',
    secondary: 'Voir les builds',
    facts: ['Windows 10/11 64 bits', 'Apache 2.0'],
    shotAlt: 'Le launcher Rustium avec le sélecteur de builds et le bouton Jouer',
    windowTitle: 'Rustium.exe',
    windowMeta: 'Windows · x86_64',
  },
  strip: {
    caption: 'Quinze builds dans le sélecteur, toutes jouables aujourd’hui',
  },
  builds: {
    eyebrow: 'Les quinze builds',
    title: 'De la Cave game tech test à Classic 0.0.12a',
    description:
      'Chaque build a son propre exécutable compilé dans l’installateur : un monde créé en rd-132211 ne s’ouvre jamais avec les ids d’une autre famille.',
    items: [
      {
        id: 'rd-131655',
        tag: 'Reconstruite',
        note: 'La Cave game tech test : terre herbeuse, roche et cavernes immenses. Sans inventaire ni édition de blocs.',
      },
      {
        id: 'rd-132211',
        tag: 'Originale',
        note: 'Le monde RubyDung : herbe, pierre et le contour qui pulse sur le bloc visé.',
      },
      { id: 'rd-132328', tag: 'Originale', note: 'Le premier mob : des zombies avec la skin de Steve.' },
      { id: 'rd-20090515', tag: 'Originale', note: 'Particules, plus de blocs et le cube de bloc dans le coin.' },
      { id: 'rd-160052', tag: 'Originale', note: 'Le même moteur, une build plus ancienne.' },
      { id: 'rd-161348', tag: 'Originale', note: 'La dernière pré-classique ; son jar est le même que celui de rd-20090515.' },
      {
        id: 'mc-161607',
        tag: 'Reconstruite',
        note: 'Le premier Minecraft anonyme : Échap libère la souris et aucun numéro de version ne s’affiche.',
      },
      { id: 'mc-161616', tag: 'Reconstruite', note: 'La touche Y inverse l’axe de la souris.' },
      { id: 'mc-161625', tag: 'Reconstruite', note: 'Corrections de texture et de la souris inversée.' },
      { id: 'mc-161648', tag: 'Reconstruite', note: 'Correction du mouse-look ; la dernière sans numéro de version.' },
      {
        id: 'c0.0.3a',
        tag: 'Reconstruite',
        note: 'Les cavernes reviennent, en 1024×768, avant le mode construction et le compteur de FPS.',
      },
      {
        id: 'c0.0.9a',
        tag: 'Reconstruite',
        note: 'Mode construction avec l’overlay blanc sur toutes les faces, compteur de FPS, 640×480 et Échap pour quitter.',
      },
      { id: 'c0.0.10a', tag: 'Reconstruite', note: 'Comme la 0.0.9a, mais Échap ne fait que libérer la souris.' },
      {
        id: 'c0.0.11a',
        tag: 'Originale',
        note: 'La première Classic conservée : terrain NoiseMap avec cavernes, HUD de FPS et de chunks, et mode peinture au clic droit.',
      },
      {
        id: 'c0.0.12a',
        tag: 'Originale',
        note: 'Eau, lave et bedrock : océan autour des îles, lacs de lave et les touches 7, 8 et 9 pour poser eau, lave et bedrock.',
      },
    ],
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
          'Le sélecteur au-dessus du bouton Jouer lance n’importe laquelle des quinze, de la Cave game à Classic 0.0.12a.',
      },
      {
        title: 'Jouez et sauvegardez',
        description:
          'Chaque instance retient son monde, son dossier et sa taille de fenêtre d’origine. En 0.0.12a, 7, 8 et 9 posent eau, lave et bedrock.',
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
    before: [
      { value: 15, suffix: '', label: 'builds jouables' },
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
    shaLabel: 'SHA-256',
    note: 'Ces données viennent de la dernière release GitHub, sans valeurs figées : publier une nouvelle version suffit pour que le site l’affiche. Le launcher ne télécharge que les .exe qui portent leur size et leur digest sha256, et vérifie le hash avant d’exécuter quoi que ce soit.',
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
        a: 'Que son jar n’a jamais été archivé. Les quatre mc-, c0.0.3a, c0.0.9a, c0.0.10a et rd-131655 ont été reconstruites à partir du code de c0.0.11a et de ce que documente le Minecraft Wiki pour chacune, avec les textures et la police de la 0.0.11a. rd-131655 reprend les textures RubyDung de rd-132211.',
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
      'Launcher et portage en Rust des premières versions de Minecraft : six pré-classiques, les quatre Classic privées et les cinq premières Classic publiques.',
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
          { label: 'DandiMC', href: 'https://github.com/DandiMC' },
        ],
      },
    ],
    socials: [{ label: 'GitHub', href: brand.repo }],
    legal: `© ${new Date().getFullYear()} DandiMC · Rustium n’est pas affilié à Mojang ni à Microsoft.`,
  },
}
