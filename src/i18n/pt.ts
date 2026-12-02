import { brand } from '../content'
import type { Dict } from './es'

export const pt: Dict = {
  meta: {
    title: 'Rustium — Minecraft como começou, em Rust',
    description:
      'Launcher e porte para Rust das primeiras builds do Minecraft: {n} builds, de rd-131655 até a {last}. Sem Java e sem conta.',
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
    badge: '{n} builds em um instalador',
    titleA: 'O Minecraft original,',
    titleB: 'sem Java e sem ',
    highlight: 'conta',
    titleC: '',
    description:
      '{n} builds, da Cave game tech test até a {last}, portadas para Rust. Um instalador, nada baixado da Mojang e seus mundos guardados onde você quiser.',
    primary: 'Baixar para Windows',
    secondary: 'Ver as builds',
    facts: ['Windows 10/11 de 64 bits', 'Apache 2.0'],
    shotAlt: 'O launcher do Rustium com o seletor de builds e o botão Jogar',
    windowTitle: 'Rustium.exe',
    windowMeta: 'Windows · x86_64',
  },
  strip: {
    caption: '{n} builds no seletor, todas jogáveis hoje',
  },
  why: {
    eyebrow: 'Por que Rustium',
    title: 'O Minecraft original não te deixa mais jogar estas builds',
    description:
      'O launcher oficial só serve as versões que a Mojang mantém. As pre-classic e as Classic são de 2009: para abrir uma é preciso achar o jar, instalar Java e iniciar na mão. O Rustium traz todas dentro.',
    columns: { original: 'Minecraft original', rustium: 'Rustium' },
    rows: [
      { label: 'Estas builds', original: 'Não aparecem no launcher dela', rustium: '40 em um seletor' },
      { label: 'Java', original: 'Precisa instalar', rustium: 'Não precisa' },
      { label: 'Conta', original: 'Sim', rustium: 'Nenhuma' },
      { label: 'Teus mundos', original: 'No perfil do launcher', rustium: 'Na pasta que você escolher' },
    ],
    note: 'Outras ferramentas abrem os jars que você encontrar, mas ainda exigem Java e uma cópia de cada versão. Dentro do Rustium nem tudo é 1:1: as seis pre-classic são; as Classic reconstruídas e a 0.25 estão em beta, e o seletor avisa.',
  },
  builds: {
    eyebrow: 'As {n} builds',
    title: 'Da Cave game tech test à {last}',
    description:
      'Cada build tem seu próprio executável compilado dentro do instalador, então um mundo de rd-132211 nunca abre com os ids de outra família.',
    tags: {
      original: 'Original',
      rebuilt: 'Reconstruída',
    },
    genericNote: 'Está no seletor do Rustium: inicia e roda no port, ainda sem descrição escrita.',
    notes: {
      'rd-131655':
        'A Cave game tech test: terra com grama, rocha e cavernas enormes. Sem inventário nem edição de blocos.',
      'rd-132211':
        'O mundo RubyDung: grama, pedra e o contorno que pulsa no bloco que você olha.',
      'rd-132328':
        'O primeiro mob: zumbis com a skin do Steve.',
      'rd-20090515':
        'Partículas, mais blocos e o cubo de bloco no canto.',
      'rd-160052':
        'O mesmo motor, uma build anterior.',
      'rd-161348':
        'A última pré-clássica; seu jar é o mesmo usado por rd-20090515.',
      'mc-161607':
        'O primeiro Minecraft anônimo: Escape libera o mouse e não há número de versão na tela.',
      'mc-161616':
        'A tecla Y inverte o eixo do mouse.',
      'mc-161625':
        'Correções de textura e do mouse invertido.',
      'mc-161648':
        'Correção do mouse-look; a última sem número de versão.',
      'c0.0.3a':
        'As cavernas voltam, em 1024×768, antes do modo de construção e do contador de FPS.',
      'c0.0.9a':
        'Modo de construção com a sobreposição branca em todas as faces, contador de FPS, 640×480 e Escape para sair.',
      'c0.0.10a':
        'Como a 0.0.9a, mas Escape só libera o mouse.',
      'c0.0.11a':
        'A primeira Classic preservada: terreno NoiseMap com cavernas, HUD de FPS e chunks, e modo pintura com o botão direito.',
      'c0.0.12a':
        'Água, lava e bedrock: oceano ao redor das ilhas, lagos de lava, natação e a névoa laranja fina sob a lava.',
    },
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
          'O seletor acima do botão Jogar inicia qualquer uma das {n}, da Cave game até a {last}.',
      },
      {
        title: 'Jogue e salve',
        description:
          'Cada instância lembra seu mundo, sua pasta e seu tamanho original de janela, e o launcher guarda um level.dat para cada uma.',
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
    buildsLabel: 'builds jogáveis',
    before: [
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
    totalLabel: 'Downloads no total',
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
        a: 'Que o jar dela nunca foi arquivado. Elas são reconstruídas a partir do código da c0.0.11a e do que a Minecraft Wiki documenta para cada uma, com as texturas e a fonte da 0.0.11a quando não há um jar próprio. A rd-131655 usa as mesmas texturas RubyDung que a rd-132211.',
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
      'Launcher e porte para Rust das primeiras builds do Minecraft, da Cave game tech test aos survival tests.',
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
          { label: 'DandiMC', href: 'https://dandimc.github.io/' },
        ],
      },
    ],
    socials: [{ label: 'GitHub', href: brand.repo }],
    legal: `© ${new Date().getFullYear()} DandiMC · Rustium não é afiliado à Mojang nem à Microsoft.`,
  },
}
