export const languages = {
  en: 'English',
  pt: 'Português',
} as const;

export type Lang = keyof typeof languages;

export type AppId =
  | 'terminal'
  | 'about'
  | 'focus'
  | 'toolchain'
  | 'work'
  | 'contact'
  | 'settings';

export const APP_ORDER: AppId[] = [
  'about',
  'focus',
  'toolchain',
  'work',
  'terminal',
  'contact',
  'settings',
];

/** cls: cmd = bright prompt line, out = dim output, err = error */
export interface TermLine {
  cls: 'cmd' | 'out' | 'err';
  html: string;
}

export interface CommandDef {
  /** exact (lowercase) command the user types */
  cmd: string;
  /** one-line description shown by help */
  desc: string;
  /** output lines, trusted local HTML */
  output: string[];
}

export interface Content {
  htmlLang: string;
  title: string;
  description: string;
  boot: string[];
  apps: Record<AppId, { title: string; label: string }>;
  settings: { heading: string; lang: string; rain: string };
  work: { desc: string; linkLabel: string; discord: string };
  bootHint: string;
  prompt: string;
  help: string[];
  commands: CommandDef[];
  unknownCmd: (c: string) => string;
  unknownHint: string;
  langUsage: string;
  langSet: (l: string) => string;
  sudo: string;
  whoamiHeading: string;
  whoami: string[];
  quote: string;
  focusHeading: string;
  focus: { k: string; d: string }[];
  toolchainHeading: string;
  toolchain: { gk: string; gv: string }[];
  contactHeading: string;
  contact: string[];
}

const en: Content = {
  htmlLang: 'en',
  title: 'hexcess os - reverse engineering & title runners',
  description:
    'hexcess // k1ngsl4y3r. Low-level systems, reverse engineering, binary recompilation, D3D12 and Vulkan. Closer to the metal.',
  boot: [
    '<b>[ OK ]</b> hexcess-os 2.0.0-night-city',
    '<b>[ OK ]</b> cpu: x86-64, all cores online',
    '<b>[ OK ]</b> mem: 64K corrupted by unsafe code (fine)',
    '<b>[ OK ]</b> gfx: d3d12 / vulkan backend attached',
    '<b>[ OK ]</b> re: ghidra bridge up',
    '<b>[ OK ]</b> net: github.com reachable',
    '<b>[ OK ]</b> wm: window manager online',
    'welcome, samurai. click or press any key.',
  ],
  apps: {
    terminal: { title: 'Terminal', label: 'terminal' },
    about: { title: 'about.txt', label: 'about' },
    focus: { title: 'focus.txt', label: 'focus' },
    toolchain: { title: 'toolchain.app', label: 'toolchain' },
    work: { title: 'work', label: 'work' },
    contact: { title: 'contact.sh', label: 'contact' },
    settings: { title: 'settings.app', label: 'settings' },
  },
  settings: {
    heading: 'settings',
    lang: 'language',
    rain: 'background glyph rain',
  },
  work: {
    desc: 'Experimental Xbox Series X|S (GDK) title runner for Windows x64: PE loader, XMem, d3d12_xs to PC D3D12, RDNA2 to DXIL. C++20 / CMake, GPL-3.0-or-later.',
    linkLabel: 'github.com/Blackwall-xs',
    discord: 'Blackwall Discord',
  },
  bootHint: "type 'help' to explore",
  prompt: '$',
  help: [
    'help            this list',
    'whoami          who is behind the handle',
    'cat focus.txt   current focus areas',
    'ls ~/work       public work',
    'status          what is happening now',
    'contact         where to find me',
    'lang en|pt      switch the language',
    'clear           wipe the screen',
  ],
  commands: [
    {
      cmd: 'whoami',
      desc: 'who is behind the handle',
      output: [
        'hexcess <span class="hi">//</span> k1ngsl4y3r',
        'low-level systems, reverse engineering <span class="hi">&amp;</span> title runners',
      ],
    },
    {
      cmd: 'cat focus.txt',
      desc: 'current focus areas',
      output: [
        'reverse engineering &amp; binary analysis',
        'static &amp; dynamic recompilation',
        'graphics pipelines: <span class="hi">d3d12 &amp; vulkan</span>',
        'homelab, infrastructure &amp; security research',
        'game systems &amp; server engineering',
      ],
    },
    {
      cmd: 'ls ~/work',
      desc: 'public work',
      output: ['<span class="hi">blackwall-xs/</span>  experimental xbox series x|s (gdk) title runner'],
    },
    {
      cmd: 'status',
      desc: 'what is happening now',
      output: [
        '<b>[STATUS]</b> in the lab: reversing, recompiling, building tooling',
        '<b>[REPOS]</b>  blackwall is public: <span class="hi">github.com/Blackwall-xs</span>',
        '<b>[MODE]</b>   everything is open source if you can read assembly',
      ],
    },
    {
      cmd: 'contact',
      desc: 'where to find me',
      output: [
        '<span class="hi">github.com/Blackwall-xs</span>   public work',
        '<span class="hi">discord.gg/eeuYhcP3av</span>   blackwall discord',
        '<span class="hi">github.com/hexcess</span>       everything else',
      ],
    },
  ],
  unknownCmd: (c) => `bash: ${c}: command not found`,
  unknownHint: "try 'help'",
  langUsage: 'usage: lang en|pt',
  langSet: (l) => `language set to ${l}`,
  sudo: 'nice try. this shell is not real.',
  whoamiHeading: 'whoami',
  whoami: [
    'I work close to the metal: tearing down shipped binaries to map undocumented behavior, lifting legacy machine code onto native targets, and wiring the <b>graphics and hook layers</b> that make it run.',
    'The rest of the time goes to game systems, homelab infrastructure, and defensive tooling.',
  ],
  quote: '"Wake up, samurai. We have a binary to reverse."',
  focusHeading: 'focus',
  focus: [
    { k: 'RE', d: 'disassembly and decompilation workflows, control-flow reconstruction, structure recovery, undocumented formats.' },
    { k: 'RECOMP', d: 'translating machine code across architectures through static recompilation and IR lifting.' },
    { k: 'SYSTEMS', d: 'deterministic, zero-overhead C++ and Rust: memory layout, calling conventions, hooks.' },
    { k: 'GRAPHICS', d: 'rendering layers and platform runners on D3D12 and Vulkan.' },
    { k: 'SECURITY', d: 'Proxmox homelab, containerized services, security tooling built as MCP servers for agent workflows.' },
  ],
  toolchainHeading: 'toolchain',
  toolchain: [
    { gk: 'languages', gv: 'C++ · Rust · Python · Java · TypeScript · Dart · PowerShell · Bash' },
    { gk: 'reversing & debugging', gv: 'Ghidra · CMake · LLVM · Linux · Git' },
    { gk: 'infrastructure & graphics', gv: 'Proxmox · Docker · Portainer · Vulkan · Direct3D 12' },
  ],
  contactHeading: 'contact',
  contact: [
    'Public work: <a href="https://github.com/Blackwall-xs">github.com/Blackwall-xs</a> - an experimental Xbox Series X|S (GDK) title runner for Windows x64.',
    'Blackwall Discord: <a href="https://discord.gg/eeuYhcP3av">discord.gg/eeuYhcP3av</a>.',
    'Everything else lives at <a href="https://github.com/hexcess">github.com/hexcess</a>.',
  ],
};

const pt: Content = {
  htmlLang: 'pt-PT',
  title: 'hexcess os - engenharia inversa e title runners',
  description:
    'hexcess // k1ngsl4y3r. Sistemas de baixo nível, engenharia inversa, recompilação de binários, D3D12 e Vulkan. Junto ao metal.',
  boot: [
    '<b>[ OK ]</b> hexcess-os 2.0.0-night-city',
    '<b>[ OK ]</b> cpu: x86-64, todos os núcleos online',
    '<b>[ OK ]</b> mem: 64K corrompida por código inseguro (normal)',
    '<b>[ OK ]</b> gfx: backend d3d12 / vulkan ligado',
    '<b>[ OK ]</b> re: ponte ghidra ativa',
    '<b>[ OK ]</b> net: github.com acessível',
    '<b>[ OK ]</b> wm: gestor de janelas online',
    'bem-vindo, samurai. clica ou prime qualquer tecla.',
  ],
  apps: {
    terminal: { title: 'Terminal', label: 'terminal' },
    about: { title: 'sobre.txt', label: 'sobre' },
    focus: { title: 'foco.txt', label: 'foco' },
    toolchain: { title: 'toolchain.app', label: 'toolchain' },
    work: { title: 'trabalho', label: 'trabalho' },
    contact: { title: 'contacto.sh', label: 'contacto' },
    settings: { title: 'definições.app', label: 'definições' },
  },
  settings: {
    heading: 'definições',
    lang: 'língua',
    rain: 'chuva de glifos de fundo',
  },
  work: {
    desc: 'Title runner experimental para Xbox Series X|S (GDK) em Windows x64: PE loader, XMem, d3d12_xs para D3D12 de PC, RDNA2 para DXIL. C++20 / CMake, GPL-3.0-or-later.',
    linkLabel: 'github.com/Blackwall-xs',
    discord: 'Discord do Blackwall',
  },
  bootHint: "escreve 'help' para explorar",
  prompt: '$',
  help: [
    'help            esta lista',
    'whoami          quem está atrás do handle',
    'cat focus.txt   áreas de foco atuais',
    'ls ~/work       trabalho público',
    'status          o que se passa agora',
    'contact         onde me encontrar',
    'lang en|pt      mudar a língua',
    'clear           limpar o ecrã',
  ],
  commands: [
    {
      cmd: 'whoami',
      desc: 'quem está atrás do handle',
      output: [
        'hexcess <span class="hi">//</span> k1ngsl4y3r',
        'sistemas de baixo nível, engenharia inversa <span class="hi">&amp;</span> title runners',
      ],
    },
    {
      cmd: 'cat focus.txt',
      desc: 'áreas de foco atuais',
      output: [
        'engenharia inversa &amp; análise de binários',
        'recompilação estática &amp; dinâmica',
        'pipelines gráficos: <span class="hi">d3d12 &amp; vulkan</span>',
        'homelab, infraestrutura &amp; investigação de segurança',
        'sistemas de jogos &amp; engenharia de servidores',
      ],
    },
    {
      cmd: 'ls ~/work',
      desc: 'trabalho público',
      output: ['<span class="hi">blackwall-xs/</span>  title runner experimental para xbox series x|s (gdk)'],
    },
    {
      cmd: 'status',
      desc: 'o que se passa agora',
      output: [
        '<b>[STATUS]</b> no laboratório: reversing, recompilação e construção de ferramentas',
        '<b>[REPOS]</b>  blackwall é público: <span class="hi">github.com/Blackwall-xs</span>',
        '<b>[MODE]</b>   tudo é open source se souberes ler assembly',
      ],
    },
    {
      cmd: 'contact',
      desc: 'onde me encontrar',
      output: [
        '<span class="hi">github.com/Blackwall-xs</span>   trabalho público',
        '<span class="hi">discord.gg/eeuYhcP3av</span>   discord do blackwall',
        '<span class="hi">github.com/hexcess</span>       todo o resto',
      ],
    },
  ],
  unknownCmd: (c) => `bash: ${c}: comando não encontrado`,
  unknownHint: "tenta 'help'",
  langUsage: 'uso: lang en|pt',
  langSet: (l) => `língua alterada para ${l}`,
  sudo: 'boa tentativa. esta shell não é real.',
  whoamiHeading: 'quem sou eu',
  whoami: [
    'Trabalho junto ao metal: desmontar binários lançados para mapear comportamento não documentado, levantar código máquina legado para alvos nativos e ligar as <b>camadas de gráficos e de hooks</b> que os põem a correr.',
    'O resto do tempo vai para sistemas de jogos, infraestrutura de homelab e ferramentas defensivas.',
  ],
  quote: '"Wake up, samurai. We have a binary to reverse."',
  focusHeading: 'foco',
  focus: [
    { k: 'RE', d: 'fluxos de desassemblagem e decompilação, reconstrução de fluxo de controlo, recuperação de estruturas e formatos não documentados.' },
    { k: 'RECOMP', d: 'traduzir código máquina entre arquiteturas através de recompilação estática e levantamento para representação intermédia.' },
    { k: 'SYSTEMS', d: 'C++ e Rust deterministas e sem overhead: layout de memória, convenções de chamada, hooks.' },
    { k: 'GRAPHICS', d: 'camadas de rendering e runners de plataforma em D3D12 e Vulkan.' },
    { k: 'SECURITY', d: 'homelab Proxmox, serviços em contentores e ferramentas de segurança construídas como servidores MCP para fluxos de agentes.' },
  ],
  toolchainHeading: 'toolchain',
  toolchain: [
    { gk: 'linguagens', gv: 'C++ · Rust · Python · Java · TypeScript · Dart · PowerShell · Bash' },
    { gk: 'engenharia inversa & debugging', gv: 'Ghidra · CMake · LLVM · Linux · Git' },
    { gk: 'infraestrutura & gráficos', gv: 'Proxmox · Docker · Portainer · Vulkan · Direct3D 12' },
  ],
  contactHeading: 'contacto',
  contact: [
    'Trabalho público: <a href="https://github.com/Blackwall-xs">github.com/Blackwall-xs</a> - um title runner experimental para Xbox Series X|S (GDK) em Windows x64.',
    'Discord do Blackwall: <a href="https://discord.gg/eeuYhcP3av">discord.gg/eeuYhcP3av</a>.',
    'Todo o resto vive em <a href="https://github.com/hexcess">github.com/hexcess</a>.',
  ],
};

export const ui: Record<Lang, Content> = { en, pt };
