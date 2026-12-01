import { brand } from '../content'
import type { Dict } from './es'

export const pt: Dict = {
  meta: {
    title: 'Rustium — Minecraft como começou, em Rust',
    description:
      'Launcher e porte para Rust das primeiras builds do Minecraft: quinze builds, de rd-131655 até a Classic 0.0.12a. Sem Java e sem conta.',
  },
  nav: {
    links: [
      { label: 'As builds', href: '#builds' },
      { label: 'Como funciona', href: '#how' },
      { label: 'Recursos', href: '#features' },
      { label: 'Perguntas', href: '#faq' },
    ],
    github: 'GitHub',
    cta: 'Baixar',
    menuOpen: 'Abrir menu',
    menuClose: 'Fechar menu',
    language: 'Idioma',
  },
  hero: {
    badge: 'inclui a Classic 0.0.12a',
    titleA: 'O Minecraft original,',
    titleB: 'sem Java e sem ',
    highlight: 'conta',
    titleC: '',
    description:
      'Quinze builds, da Cave game tech test até a Classic 0.0.12a, portadas para Rust. Um instalador, nada baixado da Mojang e seus mundos guardados onde você quiser.',
    primary: 'Baixar para Windows',
    secondary: 'Ver as builds',
    facts: ['Windows 10/11 de 64 bits', 'Apache 2.0'],
    shotAlt: 'O launcher do Rustium com o seletor de builds e o botão Jogar',
    windowTitle: 'Rustium.exe',
    windowMeta: 'Windows · x86_64',
  },
  strip: {
    caption: 'Quinze builds no seletor, todas jogáveis hoje',
  },
  builds: {
    eyebrow: 'As quinze builds',
    title: 'Da Cave game tech test à Classic 0.0.12a',
    description:
      'Cada build tem seu próprio executável compilado dentro do instalador, então um mundo de rd-132211 nunca abre com os ids de outra família.',
    items: [
      {
        id: 'rd-131655',
        tag: 'Reconstruída',
        note: 'A Cave game tech test: terra com grama, rocha e cavernas enormes. Sem inventário nem edição de blocos.',
      },
      {
        id: 'rd-132211',
        tag: 'Original',
        note: 'O mundo RubyDung: grama, pedra e o contorno que pulsa no bloco que você olha.',
      },
      { id: 'rd-132328', tag: 'Original', note: 'O primeiro mob: zumbis com a skin do Steve.' },
      { id: 'rd-20090515', tag: 'Original', note: 'Partículas, mais blocos e o cubo de bloco no canto.' },
      { id: 'rd-160052', tag: 'Original', note: 'O mesmo motor, uma build anterior.' },
      { id: 'rd-161348', tag: 'Original', note: 'A última pré-clássica; seu jar é o mesmo usado por rd-20090515.' },
      {
        id: 'mc-161607',
        tag: 'Reconstruída',
        note: 'O primeiro Minecraft anônimo: Escape libera o mouse e não há número de versão na tela.',
      },
      { id: 'mc-161616', tag: 'Reconstruída', note: 'A tecla Y inverte o eixo do mouse.' },
      { id: 'mc-161625', tag: 'Reconstruída', note: 'Correções de textura e do mouse invertido.' },
      { id: 'mc-161648', tag: 'Reconstruída', note: 'Correção do mouse-look; a última sem número de versão.' },
      {
        id: 'c0.0.3a',
        tag: 'Reconstruída',
        note: 'As cavernas voltam, em 1024×768, antes do modo de construção e do contador de FPS.',
      },
      {
        id: 'c0.0.9a',
        tag: 'Reconstruída',
        note: 'Modo de construção com a sobreposição branca em todas as faces, contador de FPS, 640×480 e Escape para sair.',
      },
      { id: 'c0.0.10a', tag: 'Reconstruída', note: 'Como a 0.0.9a, mas Escape só libera o mouse.' },
      {
        id: 'c0.0.11a',
        tag: 'Original',
        note: 'A primeira Classic preservada: terreno NoiseMap com cavernas, HUD de FPS e chunks, e modo pintura com o botão direito.',
      },
      {
        id: 'c0.0.12a',
        tag: 'Original',
        note: 'Água, lava e bedrock: oceano ao redor das ilhas, lagos de lava e as teclas 7, 8 e 9 para colocar água, lava e bedrock.',
      },
    ],
  },
  features: {
    eyebrow: 'O que vem',
    title: 'Quatro coisas que o launcher oficial não faz',
    description: 'Tudo é compilado e ligado dentro do instalador: não há runtime para instalar nem sessão para abrir.',
    items: [
      {
        key: 'nojava',
        span: 2,
        title: 'Nem Java, nem conta',
        description:
          'O launcher e um executável por build vão dentro do instalador, ligados apenas às DLLs do Windows. Java só é usado se você clicar em “Medir FPS”.',
      },
      {
        key: 'worlds',
        span: 1,
        title: 'Seus mundos, a salvo',
        description: 'Um backup antes de salvar e um level.dat por instância, na pasta que você escolher.',
      },
      {
        key: 'anybuild',
        span: 1,
        title: 'Cada build, seu executável',
        description: 'Os ids de bloco de uma família nunca abrem com o executável de outra.',
      },
      {
        key: 'installer',
        span: 2,
        title: 'Um instalador, sem administrador',
        description:
          'Instala por usuário em %LOCALAPPDATA%\\Rustium e atualiza por cima da versão anterior sem tocar nos seus mundos.',
      },
    ],
    requirements: [
      { label: 'Java no sistema', value: 'Só para medir FPS', state: 'opt' },
      { label: 'Conta da Mojang', value: 'Nenhuma', state: 'no' },
      { label: 'Jogo dentro do instalador', value: 'Sim', state: 'yes' },
    ],
    worldsSample: [
      { name: 'Instância padrão', meta: 'level.dat' },
      { name: 'c0.0.12a · oceano', meta: 'backup antes de salvar' },
      { name: 'rd-132211 · RubyDung', meta: 'pasta própria' },
    ],
    installer: {
      sub: 'Instalação por usuário · sem administrador',
      keep: 'Seus mundos sobrevivem à atualização',
    },
  },
  steps: {
    eyebrow: 'Como funciona',
    title: 'Do download ao primeiro bloco em um minuto',
    items: [
      {
        title: 'Baixe o instalador',
        description: 'Um único .exe. Não precisa de Rust, Java, do launcher oficial nem de uma conta.',
      },
      {
        title: 'Escolha a build',
        description:
          'O seletor acima do botão Jogar inicia qualquer uma das quinze, da Cave game à Classic 0.0.12a.',
      },
      {
        title: 'Jogue e salve',
        description:
          'Cada instância lembra seu mundo, sua pasta e o tamanho original da janela. Na 0.0.12a, 7, 8 e 9 colocam água, lava e bedrock.',
      },
    ],
  },
  showcase: {
    eyebrow: 'Por dentro',
    title: 'O launcher, a aba de mundos e uma partida de verdade',
    tabs: [
      {
        key: 'launcher',
        title: 'Launcher',
        description: 'O seletor de builds acima de Jogar, o contador de jogadores e Novidades com a versão em que cada coisa chegou.',
        alt: 'O launcher do Rustium',
      },
      {
        key: 'worlds',
        title: 'Mundos',
        description: 'Quanto cada mundo ocupa, quando você jogou por último, sua pasta e as instâncias logo abaixo.',
        alt: 'A aba Mundos do launcher, com o tamanho e a última partida de cada mundo',
      },
      {
        key: 'performance',
        title: 'Desempenho',
        description: 'A comparação entre o mesmo mundo em Java e em Rust, medida pelo próprio launcher.',
        alt: 'O painel de desempenho que compara Java e Rust',
      },
      {
        key: 'game',
        title: 'Em jogo',
        description: 'Classic 0.0.12a com o oceano ao redor das ilhas e os lagos de lava na superfície.',
        alt: 'Classic 0.0.12a com água, lava e bedrock',
      },
    ],
  },
  metrics: {
    before: [
      { value: 15, suffix: '', label: 'builds jogáveis' },
      { value: 5, suffix: '', label: 'idiomas' },
    ],
    sizeLabel: 'o instalador completo',
    after: [{ value: 0, suffix: '', label: 'contas para criar' }],
  },
  download: {
    eyebrow: 'Baixar',
    description:
      'Instalador único para Windows de 64 bits. Instala por cima da versão anterior, mantém seus mundos e não pede administrador.',
    buttonPrefix: 'Baixar',
    platform: 'Windows 10/11 · x86_64',
    shaLabel: 'SHA-256',
    note: 'Estes dados vêm da última release do GitHub, sem valores fixos: publicar uma versão nova basta para o site mostrá-la. O launcher só baixa os .exe que trazem seu size e seu digest sha256, e verifica o hash antes de executar qualquer coisa.',
    releaseNotes: 'Notas da versão',
    allReleases: { label: 'Todas as versões', href: brand.releases },
    facts: { version: 'Versão', size: 'Tamanho', published: 'Publicada', platform: 'Plataforma' },
    unavailable: 'Não foi possível consultar o GitHub agora; mostrando os dados da última versão conhecida.',
  },
  faq: {
    title: 'Perguntas, respostas',
    items: [
      {
        q: 'Preciso ter Java instalado?',
        a: 'Não. O Rustium e um executável por build já vão compilados e ligados dentro do instalador; as únicas DLLs usadas são as do Windows. Java só é usado se você clicar em “Medir FPS” para comparar.',
      },
      {
        q: 'Preciso de uma conta Mojang ou Microsoft?',
        a: 'Não. O Rustium não baixa nada da Mojang, então não há login nem verificação de propriedade.',
      },
      {
        q: 'De onde vêm as texturas?',
        a: 'Da cópia de Minecraft que já está no seu computador: o Rustium lê as texturas dela e desenha as suas se não encontrar nenhuma. Na Classic 0.0.12a, água, lava e bedrock são importados do jar oficial da c0.0.13a_03 quando presente, validando os tiles antes de usar.',
      },
      {
        q: 'Onde meus mundos são salvos?',
        a: 'Por padrão em %APPDATA%\\Rustium\\worlds\\<instância>\\level.dat. Cada instância pode apontar para outra pasta nas opções, e as instâncias padrão reaproveitam o id da build, então mundos salvos antes das instâncias continuam onde estão.',
      },
      {
        q: 'O que significa uma build “reconstruída”?',
        a: 'Que o jar dela nunca foi arquivado. As quatro mc-, a c0.0.3a, a c0.0.9a, a c0.0.10a e a rd-131655 foram reconstruídas a partir do código da c0.0.11a e do que a Minecraft Wiki documenta para cada uma, com as texturas e a fonte da 0.0.11a. A rd-131655 usa as mesmas texturas RubyDung que a rd-132211.',
      },
      {
        q: 'Funciona no Linux ou macOS?',
        a: 'Hoje só o instalador de Windows x86_64 é publicado. O projeto compila contra x86_64-pc-windows-gnu com MinGW-W64 GCC; outras plataformas precisariam de um porte próprio e ainda não há builds publicadas.',
      },
      {
        q: 'Como atualizo sem perder nada?',
        a: 'Baixe o instalador novo e execute por cima do anterior: seus mundos e instâncias permanecem. O launcher confere o SHA-256 de cada release antes de baixá-la.',
      },
      {
        q: 'Isto é afiliado à Mojang?',
        a: 'Não. A licença Apache 2.0 cobre apenas o código do Rustium: aqui não há código, texturas nem assets da Mojang. Minecraft é uma marca da Mojang Studios e este projeto não é afiliado nem endossado pela Mojang ou pela Microsoft.',
      },
    ],
  },
  footer: {
    blurb:
      'Launcher e porte para Rust das primeiras builds do Minecraft: seis pré-clássicas, as quatro Classic privadas e as cinco primeiras Classic públicas.',
    columns: [
      {
        title: 'Projeto',
        links: [
          { label: 'Repositório', href: brand.repo },
          { label: 'Issues', href: `${brand.repo}/issues` },
          { label: 'Releases', href: brand.releases },
          { label: 'Como compilar', href: `${brand.repo}#to-build-from-source` },
        ],
      },
      {
        title: 'Downloads',
        links: [
          { label: 'Última versão', href: `${brand.repo}/releases/latest` },
          { label: 'Todas as versões', href: brand.releases },
          { label: 'Como compilar', href: `${brand.repo}#to-build-from-source` },
          { label: 'Relatar um bug', href: `${brand.repo}/issues` },
        ],
      },
      {
        title: 'Documentação',
        links: [
          { label: 'README', href: `${brand.repo}#readme` },
          { label: 'README em espanhol', href: `${brand.repo}/blob/master/README.es.md` },
          { label: 'Licença Apache 2.0', href: `${brand.repo}/blob/master/LICENSE` },
          { label: 'NOTICE', href: `${brand.repo}/blob/master/NOTICE` },
        ],
      },
      {
        title: 'Legal',
        links: [
          { label: 'Aviso de marcas', href: `${brand.repo}#license` },
          { label: 'Licenças das fontes', href: `${brand.repo}/blob/master/assets/fonts/OFL.txt` },
          { label: 'Capturas de tela', href: `${brand.repo}/tree/master/docs/screenshots` },
          { label: 'DandiMC', href: 'https://github.com/DandiMC' },
        ],
      },
    ],
    socials: [{ label: 'GitHub', href: brand.repo }],
    legal: `© ${new Date().getFullYear()} DandiMC · Rustium não é afiliado à Mojang nem à Microsoft.`,
  },
}
