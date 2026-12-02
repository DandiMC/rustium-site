import { brand } from '../content'
import type { Dict } from './es'

export const en: Dict = {
  meta: {
    title: 'Rustium — Minecraft as it began, in Rust',
    description:
      'Launcher and Rust port of the first Minecraft builds: {n} builds, from rd-131655 to {last}. No Java, no account.',
  },
  nav: {
    links: [
      { label: 'Builds', href: '#builds' },
      { label: 'How it works', href: '#how' },
      { label: 'Features', href: '#features' },
      { label: 'Questions', href: '#faq' },
    ],
    github: 'GitHub',
    cta: 'Download',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    language: 'Language',
  },
  hero: {
    badge: '{n} builds in one installer',
    titleA: 'The original Minecraft,',
    titleB: 'no Java and no ',
    highlight: 'account',
    titleC: '',
    description:
      '{n} builds, from the Cave game tech test to {last}, ported to Rust. One installer, nothing downloaded from Mojang, and your worlds stored wherever you choose.',
    primary: 'Download for Windows',
    secondary: 'See the builds',
    facts: ['64-bit Windows 10/11', 'Apache 2.0'],
    shotAlt: 'The Rustium launcher with the build selector and the Play button',
    windowTitle: 'Rustium.exe',
    windowMeta: 'Windows · x86_64',
  },
  strip: {
    caption: '{n} builds in the selector, all playable today',
  },
  why: {
    eyebrow: 'Why Rustium',
    title: 'The original Minecraft no longer lets you play these builds',
    description:
      'The official launcher only serves the versions Mojang still maintains. The pre-classic and Classic builds are from 2009: to open one you have to find its jar, install Java and start it by hand. Rustium ships them.',
    columns: { original: 'Minecraft original', rustium: 'Rustium' },
    rows: [
      { label: 'These builds', original: 'Not in its launcher', rustium: '40 in a picker' },
      { label: 'Java', original: 'Must be installed', rustium: 'Not needed' },
      { label: 'Account', original: 'Yes', rustium: 'None' },
      { label: 'Your worlds', original: 'In the launcher profile', rustium: 'In the folder you choose' },
    ],
    note: 'Other tools can open the jars you find, but they still need Java and a copy of each version. Inside Rustium not everything is 1:1: all six pre-classic builds are; the rebuilt Classic ones and 0.25 are in beta, and the picker says so.',
  },
  builds: {
    eyebrow: 'The {n} builds',
    title: 'From the Cave game tech test to {last}',
    description:
      'Every build ships its own executable inside the installer, so a world made in rd-132211 never opens with another family’s block ids.',
    tags: {
      original: 'Original',
      rebuilt: 'Rebuilt',
    },
    genericNote: 'It ships in the Rustium selector: it starts and plays in the port, with no write-up yet.',
    notes: {
      'rd-131655':
        'The Cave game tech test: grassy dirt, rock and huge caves. No inventory, no block editing.',
      'rd-132211':
        'The RubyDung world: grass, stone and the pulsing outline on the block you look at.',
      'rd-132328':
        'The first mob: zombies wearing Steve’s skin.',
      'rd-20090515':
        'Particles, more blocks and the block cube in the corner.',
      'rd-160052':
        'The same engine, an earlier build.',
      'rd-161348':
        'The last pre-classic; its jar is the same one rd-20090515 uses.',
      'mc-161607':
        'The first anonymous Minecraft: Escape frees the mouse and no version number is shown.',
      'mc-161616':
        'The Y key inverts the mouse axis.',
      'mc-161625':
        'Texture and inverted-mouse fixes.',
      'mc-161648':
        'A mouse-look fix; the last build without a version number.',
      'c0.0.3a':
        'Caves are back, at 1024×768, before build mode and the FPS counter.',
      'c0.0.9a':
        'Build mode with the white overlay on every face, an FPS counter, 640×480 and Escape to quit.',
      'c0.0.10a':
        'Like 0.0.9a, but Escape only frees the mouse.',
      'c0.0.11a':
        'The first Classic that survives: NoiseMap terrain with caves, an FPS and chunk HUD, and paint mode on right click.',
      'c0.0.12a':
        'Water, lava and bedrock: ocean around the islands, lava lakes, swimming and the thin orange mist under lava.',
    },
  },
  features: {
    eyebrow: 'What you get',
    title: 'Four things the official launcher does not do',
    description: 'Everything is compiled and linked into the installer: no runtime to install, no session to sign into.',
    items: [
      {
        key: 'nojava',
        span: 2,
        title: 'No Java, no account',
        description:
          'The launcher and one executable per build live inside the installer, linked only against the Windows DLLs. Java is used only if you press “Measure FPS”.',
      },
      {
        key: 'worlds',
        span: 1,
        title: 'Your worlds, kept safe',
        description: 'A backup before every save and one level.dat per instance, in the folder you pick.',
      },
      {
        key: 'anybuild',
        span: 1,
        title: 'Every build, its own executable',
        description: 'Block ids from one family never open with another family’s executable.',
      },
      {
        key: 'installer',
        span: 2,
        title: 'One installer, no administrator',
        description:
          'It installs per user into %LOCALAPPDATA%\\Rustium and updates over the previous version without touching your worlds.',
      },
    ],
    requirements: [
      { label: 'Java on the system', value: 'Only to measure FPS', state: 'opt' },
      { label: 'Mojang account', value: 'None', state: 'no' },
      { label: 'Game inside the installer', value: 'Yes', state: 'yes' },
    ],
    worldsSample: [
      { name: 'Default instance', meta: 'level.dat' },
      { name: 'c0.0.12a · ocean', meta: 'backup before saving' },
      { name: 'rd-132211 · RubyDung', meta: 'its own folder' },
    ],
    installer: {
      sub: 'Per-user install · no administrator',
      keep: 'Your worlds survive an update on top',
    },
  },
  steps: {
    eyebrow: 'How it works',
    title: 'From download to first block in a minute',
    items: [
      {
        title: 'Download the installer',
        description: 'A single .exe. No Rust, no Java, no official launcher and no account.',
      },
      {
        title: 'Pick a build',
        description:
          'The selector above the Play button starts any of the {n}, from the Cave game to {last}.',
      },
      {
        title: 'Play and save',
        description:
          'Each instance remembers its world, its folder and its original window size, and the launcher keeps a level.dat for each one.',
      },
    ],
  },
  showcase: {
    eyebrow: 'Inside',
    title: 'The launcher, the worlds tab and a real session',
    tabs: [
      {
        key: 'launcher',
        title: 'Launcher',
        description: 'The build selector above Play, the player counter and What’s new with the version each feature landed in.',
        alt: 'The Rustium launcher',
      },
      {
        key: 'worlds',
        title: 'Worlds',
        description: 'How much each world takes, when you last played it, its folder and the instances right below.',
        alt: 'The launcher’s Worlds tab, with each world’s size and last session',
      },
      {
        key: 'performance',
        title: 'Performance',
        description: 'The same world in Java and in Rust, measured by the launcher itself.',
        alt: 'The performance panel comparing Java and Rust',
      },
      {
        key: 'game',
        title: 'In game',
        description: 'Classic 0.0.12a with the ocean around the islands and lava lakes on the surface.',
        alt: 'Classic 0.0.12a with water, lava and bedrock',
      },
    ],
  },
  metrics: {
    buildsLabel: 'playable builds',
    before: [
      { value: 5, suffix: '', label: 'languages' },
    ],
    sizeLabel: 'the full installer',
    after: [{ value: 0, suffix: '', label: 'accounts to create' }],
  },
  download: {
    eyebrow: 'Download',
    description:
      'One installer for 64-bit Windows. It runs over the previous version, keeps your worlds and asks for no administrator.',
    buttonPrefix: 'Download',
    platform: 'Windows 10/11 · x86_64',
    totalLabel: 'Downloads in total',
    releaseNotes: 'Release notes',
    allReleases: { label: 'All versions', href: brand.releases },
    facts: { version: 'Version', size: 'Size', published: 'Published', platform: 'Platform' },
    unavailable: 'GitHub could not be reached right now; the last known version is shown.',
  },
  faq: {
    title: 'Questions, answers',
    items: [
      {
        q: 'Do I need Java installed?',
        a: 'No. Rustium and one executable per build are already compiled and linked into the installer; the only DLLs they use come with Windows. Java is used only if you press “Measure FPS” to compare.',
      },
      {
        q: 'Do I need a Mojang or Microsoft account?',
        a: 'No. Rustium downloads nothing from Mojang, so there is no sign-in and no ownership check.',
      },
      {
        q: 'Where do the textures come from?',
        a: 'From the copy of Minecraft already on your machine: Rustium reads its textures and draws its own if it finds none. In Classic 0.0.12a, water, lava and bedrock are imported from the official c0.0.13a_03 jar when present, validating the tiles before use.',
      },
      {
        q: 'Where are my worlds saved?',
        a: 'By default in %APPDATA%\\Rustium\\worlds\\<instance>\\level.dat. Each instance can point at another folder from its options, and default instances reuse the build id, so worlds saved before instances existed stay where they are.',
      },
      {
        q: 'What does a “rebuilt” build mean?',
        a: 'That its jar was never archived. They are rebuilt from c0.0.11a’s code and what the Minecraft Wiki documents for each one, using 0.0.11a’s textures and font when there is no jar of its own. rd-131655 uses the same RubyDung textures as rd-132211.',
      },
      {
        q: 'Does it run on Linux or macOS?',
        a: 'Only the Windows x86_64 installer is published today. The project builds against x86_64-pc-windows-gnu with MinGW-W64 GCC; other platforms would need their own port and there are no builds for them yet.',
      },
      {
        q: 'How do I update without losing anything?',
        a: 'Download the new installer and run it over the old one: your worlds and instances stay. The launcher checks each release’s SHA-256 before downloading it.',
      },
      {
        q: 'Is this affiliated with Mojang?',
        a: 'No. The Apache 2.0 licence covers only Rustium’s code: there is no Mojang code, texture or asset here. Minecraft is a trademark of Mojang Studios and this project is neither affiliated with nor endorsed by Mojang or Microsoft.',
      },
    ],
  },
  footer: {
    blurb:
      'Launcher and Rust port of the early Minecraft builds, from the Cave game tech test to the survival tests.',
    columns: [
      {
        title: 'Project',
        links: [
          { label: 'Repository', href: brand.repo },
          { label: 'Issues', href: `${brand.repo}/issues` },
          { label: 'Releases', href: brand.releases },
          { label: 'How to build', href: `${brand.repo}#to-build-from-source` },
        ],
      },
      {
        title: 'Downloads',
        links: [
          { label: 'Latest version', href: `${brand.repo}/releases/latest` },
          { label: 'All versions', href: brand.releases },
          { label: 'How to build', href: `${brand.repo}#to-build-from-source` },
          { label: 'Report a bug', href: `${brand.repo}/issues` },
        ],
      },
      {
        title: 'Documentation',
        links: [
          { label: 'README', href: `${brand.repo}#readme` },
          { label: 'Spanish README', href: `${brand.repo}/blob/master/README.es.md` },
          { label: 'Apache 2.0 licence', href: `${brand.repo}/blob/master/LICENSE` },
          { label: 'NOTICE', href: `${brand.repo}/blob/master/NOTICE` },
        ],
      },
      {
        title: 'Legal',
        links: [
          { label: 'Trademark notice', href: `${brand.repo}#license` },
          { label: 'Font licences', href: `${brand.repo}/blob/master/assets/fonts/OFL.txt` },
          { label: 'Screenshots', href: `${brand.repo}/tree/master/docs/screenshots` },
          { label: 'DandiMC', href: 'https://dandimc.github.io/' },
        ],
      },
    ],
    socials: [{ label: 'GitHub', href: brand.repo }],
    legal: `© ${new Date().getFullYear()} DandiMC · Rustium is not affiliated with Mojang or Microsoft.`,
  },
}
