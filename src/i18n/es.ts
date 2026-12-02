import { brand } from '../content'

// The dictionary below is the reference: every other language must match its
// keys exactly, and TypeScript reports the ones that do not.
export const es = {
  meta: {
    title: 'Rustium — Minecraft como empezó, en Rust',
    description:
      'Launcher y port a Rust de las primeras builds de Minecraft: {n} builds, de rd-131655 a la {last}. Sin Java y sin cuenta.',
  },
  nav: {
    links: [
      { label: 'Las builds', href: '#builds' },
      { label: 'Cómo funciona', href: '#how' },
      { label: 'Características', href: '#features' },
      { label: 'Preguntas', href: '#faq' },
    ],
    github: 'GitHub',
    cta: 'Descargar',
    menuOpen: 'Abrir menú',
    menuClose: 'Cerrar menú',
    language: 'Idioma',
  },
  hero: {
    badge: '{n} builds en un instalador',
    titleA: 'El Minecraft original,',
    titleB: 'sin Java y sin ',
    highlight: 'cuenta',
    titleC: '',
    description:
      '{n} builds, desde la Cave game tech test hasta la {last}, portadas a Rust. Un instalador, nada descargado de Mojang y tus mundos guardados donde tú decidas.',
    primary: 'Descargar para Windows',
    secondary: 'Ver las builds',
    facts: ['Windows 10/11 de 64 bits', 'Apache 2.0'],
    shotAlt: 'El launcher de Rustium con el selector de builds y el botón Jugar',
    windowTitle: 'Rustium.exe',
    windowMeta: 'Windows · x86_64',
  },
  strip: {
    caption: '{n} builds en el selector, todas jugables hoy',
  },
  why: {
    eyebrow: 'Por qué Rustium',
    title: 'El Minecraft original ya no te deja jugar a estas builds',
    description:
      'El launcher oficial solo sirve las versiones que Mojang mantiene. Las pre-clásicas y las Classic son de 2009: para abrirlas hay que encontrar su jar, instalar Java y arrancarlo a mano. Rustium las trae dentro.',
    columns: { original: 'Minecraft original', rustium: 'Rustium' },
    rows: [
      { label: 'Estas builds', original: 'No salen en su launcher', rustium: '40 en un selector' },
      { label: 'Java', original: 'Hay que instalarlo', rustium: 'No hace falta' },
      { label: 'Cuenta', original: 'Sí', rustium: 'Ninguna' },
      { label: 'Tus mundos', original: 'En el perfil del launcher', rustium: 'En la carpeta que elijas' },
    ],
    note: 'Con otras herramientas sí se abren los jars que encuentres, pero siguen pidiendo Java y una copia de cada versión. Dentro de Rustium no todo es 1:1: las seis pre-clásicas sí; las Classic reconstruidas y la 0.25 están en beta y el selector lo marca.',
  },
  builds: {
    eyebrow: 'Las {n} builds',
    title: 'De la Cave game tech test a la {last}',
    description:
      'Cada build tiene su propio ejecutable compilado dentro del instalador, así que un mundo de rd-132211 nunca se abre con los ids de otra familia.',
    tags: {
      original: 'Original',
      rebuilt: 'Reconstruida',
    },
    genericNote: 'Está en el selector de Rustium: arranca y se juega en el port, todavía sin nota redactada.',
    notes: {
      'rd-131655':
        'La Cave game tech test: hierba aterronada, roca y cuevas enormes. Sin inventario ni edición de bloques.',
      'rd-132211':
        'El mundo RubyDung: hierba, piedra y el resaltado que pulsa sobre el bloque que miras.',
      'rd-132328':
        'El primer mob: zombis con la skin de Steve.',
      'rd-20090515':
        'Partículas, más bloques y el cubo de bloque en la esquina.',
      'rd-160052':
        'El mismo motor, una build anterior.',
      'rd-161348':
        'La última pre-clásica; su jar es el mismo que el de rd-20090515.',
      'mc-161607':
        'La primera Minecraft anónima: Escape libera el ratón y no hay número de versión en pantalla.',
      'mc-161616':
        'La Y invierte el eje del ratón.',
      'mc-161625':
        'Arreglos de textura y del ratón invertido.',
      'mc-161648':
        'Arreglo del mouse-look; la última sin número de versión.',
      'c0.0.3a':
        'Vuelven las cuevas, a 1024×768, antes del modo construcción y del contador de FPS.',
      'c0.0.9a':
        'Modo construcción con el overlay blanco en todas las caras, contador de FPS, 640×480 y Escape para salir.',
      'c0.0.10a':
        'Como la 0.0.9a, pero Escape solo libera el ratón.',
      'c0.0.11a':
        'La primera Classic que se conserva: terreno NoiseMap con cuevas, HUD de FPS y chunks, y modo pintura con clic derecho.',
      'c0.0.12a':
        'Agua, lava y bedrock: océano alrededor de las islas, lagos de lava, natación y la niebla naranja bajo la lava.',
    },
  },
  features: {
    eyebrow: 'Qué trae',
    title: 'Cuatro cosas que el launcher oficial no hace',
    description: 'Todo está compilado y enlazado dentro del instalador: no hay runtime que instalar ni sesión que abrir.',
    items: [
      {
        key: 'nojava',
        span: 2,
        title: 'Ni Java ni cuenta',
        description:
          'El launcher y un ejecutable por build van dentro del instalador, enlazados solo contra las DLL de Windows. Java únicamente se usa si pulsas «Medir FPS».',
      },
      {
        key: 'worlds',
        span: 1,
        title: 'Tus mundos, a salvo',
        description: 'Una copia de seguridad antes de guardar y un level.dat por instancia, en la carpeta que tú elijas.',
      },
      {
        key: 'anybuild',
        span: 1,
        title: 'Cada build, su ejecutable',
        description: 'Los ids de bloque de una familia nunca se abren con el ejecutable de otra.',
      },
      {
        key: 'installer',
        span: 2,
        title: 'Un instalador, sin administrador',
        description:
          'Se instala por usuario en %LOCALAPPDATA%\\Rustium y se actualiza encima de la versión anterior sin tocar tus mundos.',
      },
    ],
    requirements: [
      { label: 'Java en el sistema', value: 'Solo para medir FPS', state: 'opt' },
      { label: 'Cuenta de Mojang', value: 'Ninguna', state: 'no' },
      { label: 'Juego dentro del instalador', value: 'Sí', state: 'yes' },
    ],
    worldsSample: [
      { name: 'Instancia predeterminada', meta: 'level.dat' },
      { name: 'c0.0.12a · océano', meta: 'copia antes de guardar' },
      { name: 'rd-132211 · RubyDung', meta: 'carpeta propia' },
    ],
    installer: {
      sub: 'Instalación por usuario · sin administrador',
      keep: 'Tus mundos se conservan al actualizar encima',
    },
  },
  steps: {
    eyebrow: 'Cómo funciona',
    title: 'De la descarga al primer bloque en un minuto',
    items: [
      {
        title: 'Descarga el instalador',
        description: 'Un único .exe. No hace falta Rust, ni Java, ni el launcher oficial, ni una cuenta.',
      },
      {
        title: 'Elige la build',
        description:
          'El selector que está sobre el botón Jugar arranca cualquiera de las {n}, de la Cave game a la {last}.',
      },
      {
        title: 'Juega y guarda',
        description:
          'Cada instancia recuerda su mundo, su carpeta y su tamaño de ventana original, y el launcher guarda el level.dat de cada una.',
      },
    ],
  },
  showcase: {
    eyebrow: 'Por dentro',
    title: 'El launcher, la pestaña de mundos y una partida de verdad',
    tabs: [
      {
        key: 'launcher',
        title: 'Launcher',
        description:
          'El selector de builds sobre Jugar, el contador de jugadores y Novedades con la versión en la que llegó cada cosa.',
        alt: 'El launcher de Rustium',
      },
      {
        key: 'worlds',
        title: 'Mundos',
        description: 'Cuánto ocupa cada mundo, cuándo lo jugaste por última vez, su carpeta y las instancias justo debajo.',
        alt: 'La pestaña Mundos del launcher, con el espacio y la última partida de cada mundo',
      },
      {
        key: 'performance',
        title: 'Rendimiento',
        description: 'La comparación entre el mismo mundo en Java y en Rust, medida desde el propio launcher.',
        alt: 'El panel de rendimiento que compara Java y Rust',
      },
      {
        key: 'game',
        title: 'En juego',
        description: 'Classic 0.0.12a con el océano alrededor de las islas y los lagos de lava en superficie.',
        alt: 'Classic 0.0.12a con agua, lava y bedrock',
      },
    ],
  },
  metrics: {
    buildsLabel: 'builds jugables',
    before: [
      { value: 5, suffix: '', label: 'idiomas' },
    ],
    sizeLabel: 'el instalador completo',
    after: [{ value: 0, suffix: '', label: 'cuentas que crear' }],
  },
  download: {
    eyebrow: 'Descargar',
    description:
      'Instalador único para Windows de 64 bits. Se ejecuta encima de la versión anterior, conserva tus mundos y no pide administrador.',
    buttonPrefix: 'Descargar',
    platform: 'Windows 10/11 · x86_64',
    totalLabel: 'Descargas en total',
    releaseNotes: 'Notas de la versión',
    allReleases: { label: 'Todas las versiones', href: brand.releases },
    facts: { version: 'Versión', size: 'Tamaño', published: 'Publicada', platform: 'Plataforma' },
    unavailable: 'No se pudo consultar GitHub ahora mismo; se muestran los datos de la última versión conocida.',
  },
  faq: {
    title: 'Preguntas, respuestas',
    items: [
      {
        q: '¿Necesito Java instalado?',
        a: 'No. Rustium y un ejecutable por build van ya compilados y enlazados dentro del instalador; las únicas DLL que usan son las que vienen con Windows. Java solo se usa si pulsas «Medir FPS» para comparar.',
      },
      {
        q: '¿Necesito una cuenta de Mojang o de Microsoft?',
        a: 'No. Rustium no descarga nada de Mojang, así que no hay inicio de sesión ni verificación de propiedad.',
      },
      {
        q: '¿De dónde salen las texturas?',
        a: 'De la copia de Minecraft que ya tengas en el equipo: Rustium lee sus texturas y, si no encuentra ninguna, dibuja las suyas. En Classic 0.0.12a el agua, la lava y el bedrock se importan del jar oficial de c0.0.13a_03 si está presente, validando los tiles antes de usarlos.',
      },
      {
        q: '¿Dónde se guardan mis mundos?',
        a: 'Por defecto en %APPDATA%\\Rustium\\worlds\\<instancia>\\level.dat. Cada instancia puede apuntar a otra carpeta desde sus opciones, y las instancias por defecto reutilizan el id de la build, así que los mundos guardados antes de que existieran las instancias se quedan donde están.',
      },
      {
        q: '¿Qué significa que una build sea «reconstruida»?',
        a: 'Que su jar nunca se archivó. Se reconstruyen a partir del código de c0.0.11a y de lo que documenta la Minecraft Wiki para cada una, con las texturas y la fuente de la 0.0.11a cuando no hay un jar propio. rd-131655 usa las mismas texturas RubyDung que rd-132211.',
      },
      {
        q: '¿Funciona en Linux o macOS?',
        a: 'Hoy solo se publica el instalador de Windows x86_64. El proyecto compila contra x86_64-pc-windows-gnu con MinGW-W64 GCC; otras plataformas necesitarían su propio port y hoy no hay builds publicadas.',
      },
      {
        q: '¿Cómo actualizo sin perder nada?',
        a: 'Descarga el instalador nuevo y ejecútalo encima del anterior: conserva tus mundos y tus instancias. El launcher comprueba el SHA-256 de cada release antes de descargarla.',
      },
      {
        q: '¿Esto está afiliado a Mojang?',
        a: 'No. La licencia Apache 2.0 cubre solo el código de Rustium: aquí no hay código, texturas ni assets de Mojang. Minecraft es una marca de Mojang Studios y este proyecto no está afiliado ni respaldado por Mojang ni por Microsoft.',
      },
    ],
  },
  footer: {
    blurb:
      'Launcher y port a Rust de las primeras builds de Minecraft, de la Cave game tech test a las survival test.',
    columns: [
      {
        title: 'Proyecto',
        links: [
          { label: 'Repositorio', href: brand.repo },
          { label: 'Issues', href: `${brand.repo}/issues` },
          { label: 'Releases', href: brand.releases },
          { label: 'Cómo compilar', href: `${brand.repo}#to-build-from-source` },
        ],
      },
      {
        title: 'Descargas',
        links: [
          { label: 'Última versión', href: `${brand.repo}/releases/latest` },
          { label: 'Todas las versiones', href: brand.releases },
          { label: 'Cómo compilar', href: `${brand.repo}#to-build-from-source` },
          { label: 'Informar de un fallo', href: `${brand.repo}/issues` },
        ],
      },
      {
        title: 'Documentación',
        links: [
          { label: 'README', href: `${brand.repo}#readme` },
          { label: 'README en español', href: `${brand.repo}/blob/master/README.es.md` },
          { label: 'Licencia Apache 2.0', href: `${brand.repo}/blob/master/LICENSE` },
          { label: 'NOTICE', href: `${brand.repo}/blob/master/NOTICE` },
        ],
      },
      {
        title: 'Legal',
        links: [
          { label: 'Aviso de marcas', href: `${brand.repo}#license` },
          { label: 'Licencias de las fuentes', href: `${brand.repo}/blob/master/assets/fonts/OFL.txt` },
          { label: 'Capturas', href: `${brand.repo}/tree/master/docs/screenshots` },
          { label: 'DandiMC', href: 'https://dandimc.github.io/' },
        ],
      },
    ],
    socials: [{ label: 'GitHub', href: brand.repo }],
    legal: `© ${new Date().getFullYear()} DandiMC · Rustium no está afiliado a Mojang ni a Microsoft.`,
  },
}

export type Dict = typeof es
