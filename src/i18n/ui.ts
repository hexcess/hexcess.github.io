export const languages = {
  en: 'English',
  pt: 'Português',
};

export type Locale = keyof typeof languages;

export interface TerminalLine {
  cls: string;
  html: string;
}

export interface Content {
  title: string;
  description: string;
  terminal: TerminalLine[];
  whoami: string[];
  focusHeading: string;
  focus: { k: string; d: string }[];
  toolchainHeading: string;
  toolchain: { gk: string; gv: string }[];
  contactHeading: string;
  contact: string[];
  footerQuote: string;
  footerNote: string;
}

const en: Content = {
  title: 'hexcess - reverse engineering & title runners',
  description:
    'hexcess // k1ngsl4y3r. Low-level systems, reverse engineering, binary recompilation, D3D12 and Vulkan. Closer to the metal.',
  terminal: [
    { cls: 'cmd', html: '<span class="p">$</span> whoami' },
    { cls: 'out', html: 'hexcess <span class="hi">//</span> k1ngsl4y3r' },
    { cls: 'out', html: 'low-level systems, reverse engineering <span class="hi">&amp;</span> title runners' },
    { cls: 'cmd', html: '<span class="p">$</span> cat focus.txt' },
    { cls: 'out', html: 'reverse engineering &amp; binary analysis' },
    { cls: 'out', html: 'static &amp; dynamic recompilation' },
    { cls: 'out', html: 'graphics pipelines: <span class="hi">d3d12 &amp; vulkan</span>' },
    { cls: 'out', html: 'homelab, infrastructure &amp; security research' },
    { cls: 'out', html: 'game systems &amp; server engineering' },
    { cls: 'cmd', html: '<span class="p">$</span> ls ~/work' },
    { cls: 'out', html: '<span class="hi">blackwall-xs/</span>  experimental xbox series x|s (gdk) title runner' },
    { cls: 'cmd', html: '<span class="p">$</span> status' },
    { cls: 'out', html: '<b>[STATUS]</b> in the lab: reversing, recompiling, building tooling' },
    { cls: 'out', html: '<b>[REPOS]</b>  blackwall is public: <span class="hi">github.com/Blackwall-xs</span>' },
    { cls: 'out', html: '<b>[MODE]</b>   everything is open source if you can read assembly' },
  ],
  whoami: [
    'I work close to the metal: tearing down shipped binaries to map undocumented behavior, lifting legacy machine code onto native targets, and wiring the <b>graphics and hook layers</b> that make it run.',
    'The rest of the time goes to game systems, homelab infrastructure, and defensive tooling.',
  ],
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
    'Everything else lives at <a href="https://github.com/hexcess">github.com/hexcess</a>.',
  ],
  footerQuote: '"Wake up, samurai. We have a binary to reverse."',
  footerNote: 'hexcess.github.io',
};

const pt: Content = {
  title: 'hexcess - engenharia inversa e title runners',
  description:
    'hexcess // k1ngsl4y3r. Sistemas de baixo nível, engenharia inversa, recompilação de binários, D3D12 e Vulkan. Junto ao metal.',
  terminal: [
    { cls: 'cmd', html: '<span class="p">$</span> whoami' },
    { cls: 'out', html: 'hexcess <span class="hi">//</span> k1ngsl4y3r' },
    { cls: 'out', html: 'sistemas de baixo nível, engenharia inversa <span class="hi">&amp;</span> title runners' },
    { cls: 'cmd', html: '<span class="p">$</span> cat focus.txt' },
    { cls: 'out', html: 'engenharia inversa &amp; análise de binários' },
    { cls: 'out', html: 'recompilação estática &amp; dinâmica' },
    { cls: 'out', html: 'pipelines gráficos: <span class="hi">d3d12 &amp; vulkan</span>' },
    { cls: 'out', html: 'homelab, infraestrutura &amp; investigação de segurança' },
    { cls: 'out', html: 'sistemas de jogos &amp; engenharia de servidores' },
    { cls: 'cmd', html: '<span class="p">$</span> ls ~/work' },
    { cls: 'out', html: '<span class="hi">blackwall-xs/</span>  title runner experimental para xbox series x|s (gdk)' },
    { cls: 'cmd', html: '<span class="p">$</span> status' },
    { cls: 'out', html: '<b>[STATUS]</b> no laboratório: reversing, recompilação e construção de ferramentas' },
    { cls: 'out', html: '<b>[REPOS]</b>  blackwall é público: <span class="hi">github.com/Blackwall-xs</span>' },
    { cls: 'out', html: '<b>[MODE]</b>   tudo é open source se souberes ler assembly' },
  ],
  whoami: [
    'Trabalho junto ao metal: desmontar binários lançados para mapear comportamento não documentado, levantar código máquina legado para alvos nativos e ligar as <b>camadas de gráficos e de hooks</b> que os põem a correr.',
    'O resto do tempo vai para sistemas de jogos, infraestrutura de homelab e ferramentas defensivas.',
  ],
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
    'Todo o resto vive em <a href="https://github.com/hexcess">github.com/hexcess</a>.',
  ],
  footerQuote: '"Wake up, samurai. We have a binary to reverse."',
  footerNote: 'hexcess.github.io',
};

export const ui: Record<Locale, Content> = { en, pt };
