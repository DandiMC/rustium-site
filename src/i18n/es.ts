import { brand } from '../content'

// The dictionary below is the reference: every other language must match its
// keys exactly, and TypeScript reports the ones that do not.
export const es = {
  meta: {
    title: 'Rustium — Minecraft como empezó, en Rust',
    description:
      'Launcher y port a Rust de las primeras builds de Minecraft: quince builds desde rd-131655 hasta Classic 0.0.12a. Sin Java y sin cuenta.',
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
    badge: 'incluye Classic 0.0.12a',
    titleA: 'El Minecraft original,',
    titleB: 'sin Java y sin ',
    highlight: 'cuenta',
    titleC: '',
    description:
      'Quince builds, desde la Cave game tech test hasta Classic 0.0.12a, portadas a Rust. Un instalador, nada descargado de Mojang y tus mundos guardados donde tú decidas.',
    primary: 'Descargar para Windows',
    secondary: 'Ver las builds',
    facts: ['Windows 10/11 de 64 bits', 'Apache 2.0'],
    shotAlt: 'El launcher de Rustium con el selector de builds y el botón Jugar',
    windowTitle: 'Rustium.exe',
    windowMeta: 'Windows · x86_64',
  },
  strip: {
    caption: 'Quince builds en el selector, todas jugables hoy',
  },
  builds: {
    eyebrow: 'Las quince builds',
    title: 'De la Cave game tech test a Classic 0.0.12a',
    description:
      'Cada build tiene su propio ejecutable compilado dentro del instalador, así que un mundo de rd-132211 nunca se abre con los ids de otra familia.',
    items: [
      {
        id: 'rd-131655',
        tag: 'Reconstruida',
        note: 'La Cave game tech test: hierba aterronada, roca y cuevas enormes. Sin inventario ni edición de bloques.',
      },
      {
        id: 'rd-132211',
        tag: 'Original',
        note: 'El mundo RubyDung: hierba, piedra y el resaltado que pulsa sobre el bloque que miras.',
      },
      { id: 'rd-132328', tag: 'Original', note: 'El primer mob: zombis con la skin de Steve.' },
      { id: 'rd-20090515', tag: 'Original', note: 'Partículas, más bloques y el cubo de bloque en la esquina.' },
      { id: 'rd-160052', tag: 'Original', note: 'El mismo motor, una build anterior.' },
      { id: 'rd-161348', tag: 'Original', note: 'La última pre-clásica; su jar es el mismo que el de rd-20090515.' },
      {
        id: 'mc-161607',
        tag: 'Reconstruida',
        note: 'La primera Minecraft anónima: Escape libera el ratón y no hay número de versión en pantalla.',
      },
      { id: 'mc-161616', tag: 'Reconstruida', note: 'La Y invierte el eje del ratón.' },
      { id: 'mc-161625', tag: 'Reconstruida', note: 'Arreglos de textura y del ratón invertido.' },
      { id: 'mc-161648', tag: 'Reconstruida', note: 'Arreglo del mouse-look; la última sin número de versión.' },
      {
        id: 'c0.0.3a',
        tag: 'Reconstruida',
        note: 'Vuelven las cuevas, a 1024×768, antes del modo construcción y del contador de FPS.',
      },
      {
        id: 'c0.0.9a',
        tag: 'Reconstruida',
        note: 'Modo construcción con el overlay blanco en todas las caras, contador de FPS, 640×480 y Escape para salir.',
      },
      { id: 'c0.0.10a', tag: 'Reconstruida', note: 'Como la 0.0.9a, pero Escape solo libera el ratón.' },
      {
        id: 'c0.0.11a',
        tag: 'Original',
        note: 'La primera Classic que se conserva: terreno NoiseMap con cuevas, HUD de FPS y chunks, y modo pintura con clic derecho.',
      },
      {
        id: 'c0.0.12a',
        tag: 'Original',
        note: 'Agua, lava y bedrock: océano alrededor de las islas, lagos de lava y las teclas 7, 8 y 9 para colocar agua, lava y bedrock.',
      },
    ],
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
          'El selector que está sobre el botón Jugar arranca cualquiera de las quince, de la Cave game a Classic 0.0.12a.',
      },
      {
        title: 'Juega y guarda',
        description:
          'Cada instancia recuerda su mundo, su carpeta y su tamaño de ventana original. En la 0.0.12a, 7, 8 y 9 colocan agua, lava y bedrock.',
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
    before: [
      { value: 15, suffix: '', label: 'builds jugables' },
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
    shaLabel: 'SHA-256',
    note: 'Estos datos salen de la última release de GitHub, sin copias fijas: publicar una versión nueva basta para que la web la muestre. El launcher solo descarga los .exe que traen su size y su digest sha256, y comprueba el hash antes de ejecutar nada.',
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
        a: 'Que su jar nunca se archivó. Las cuatro mc-, c0.0.3a, c0.0.9a, c0.0.10a y rd-131655 se reconstruyeron a partir del código de c0.0.11a y de lo que documenta la Minecraft Wiki para cada una, con las texturas y la fuente de la 0.0.11a. En rd-131655 se usan las mismas texturas RubyDung que en rd-132211.',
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
      'Launcher y port a Rust de las primeras builds de Minecraft: seis pre-clásicas, las cuatro Classic privadas y las cinco primeras Classic públicas.',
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
          { label: 'DandiMC', href: 'https://github.com/DandiMC' },
        ],
      },
    ],
    socials: [{ label: 'GitHub', href: brand.repo }],
    legal: `© ${new Date().getFullYear()} DandiMC · Rustium no está afiliado a Mojang ni a Microsoft.`,
  },
}

export type Dict = typeof es
