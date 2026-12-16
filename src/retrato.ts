// retrato.ts — núcleo do ARA 851: luz, pose e conceito de retrato artístico.

export interface Esquema {
  nome: string; angulo: number; altura: string; razao: string;
  preenchimento: string; clima: string; uso: string;
}

export const ESQUEMAS: Record<string, Esquema> = {
  rembrandt: { nome: "Rembrandt", angulo: 45, altura: "acima da linha dos olhos, inclinado para baixo", razao: "4:1", preenchimento: "rebatedor fraco ou nenhum", clima: "dramático, pictórico, triângulo de luz na bochecha sombra", uso: "retrato clássico, personagem, baixa luz" },
  butterfly: { nome: "Butterfly (Paramount)", angulo: 0, altura: "bem acima e em frente, inclinado para baixo", razao: "2:1", preenchimento: "rebatedor sob o queixo", clima: "glamour, simetria, sombra de borboleta sob o nariz", uso: "beleza, editorial limpo" },
  split: { nome: "Split", angulo: 90, altura: "na altura dos olhos, de lado", razao: "8:1", preenchimento: "nenhum (metade do rosto no escuro)", clima: "tensão, dualidade, grafismo", uso: "conceito forte, capa, personagem dividido" },
  loop: { nome: "Loop", angulo: 30, altura: "levemente acima dos olhos", razao: "3:1", preenchimento: "rebatedor ou segunda luz suave", clima: "natural e lisonjeiro, sombrinha do nariz", uso: "retrato corporativo e cotidiano" },
  contraluz: { nome: "Contraluz / rim", angulo: 135, altura: "atrás e acima, apontando para a câmera", razao: "1:2 (fundo mais claro)", preenchimento: "frente suave ou silhueta assumida", clima: "contorno luminoso, mistério, auréola no cabelo", uso: "silhueta, cena, pôr do sol em estúdio" },
};

export interface Pedido { conceito: string; esquema: string; enquadramento: string; fundo: string; }

export function esquemaDe(nome: string): Esquema {
  const e = ESQUEMAS[nome.toLowerCase()];
  if (!e) throw new Error(`esquema desconhecido: ${nome} (use ${Object.keys(ESQUEMAS).join(", ")})`);
  return e;
}

const POSES: Record<string, string[]> = {
  "close": ["queixo levemente para baixo e para a luz", "olhar por cima do ombro, ombros a 45°", "mão perto do rosto sem apoiar o peso nela"],
  "meio-corpo": ["ombros em diagonal, peso numa perna", "braços cruzados soltos ou mão no bolso", "sentado na borda do banquinho, cotovelos nos joelhos"],
  "corpo-inteiro": ["passo interrompido, olhar fora de quadro", "encostado no fundo infinito, uma perna flexionada", "giro de tecido/roupa para desenhar movimento"],
};

export function poses(enquadramento: string): string[] {
  return POSES[enquadramento.toLowerCase()] ?? POSES["meio-corpo"];
}

export function checklist(p: Pedido): string[] {
  const e = esquemaDe(p.esquema);
  return [
    `softbox principal a ${e.angulo}° do eixo da câmera, ${e.altura}`,
    `razão de luz alvo ${e.razao}; preenchimento: ${e.preenchimento}`,
    `fundo: ${p.fundo} — conferir vinheta e distância do modelo (≥1,5 m)`,
    "foco no olho mais próximo; abertura conforme o conceito",
    "balanço de branco travado; cartão cinza na primeira foto",
    "conversar com a pessoa: pose nasce de direção, não de ordem",
    "revisar no monitor com zoom: brilho na pele, fio solto, fundo sujo",
  ];
}

export function diagramaSVG(p: Pedido): string {
  const e = esquemaDe(p.esquema);
  const rad = (e.angulo * Math.PI) / 180;
  const lx = 200 + Math.round(150 * Math.sin(rad));
  const ly = 150 - Math.round(150 * Math.cos(rad));
  return `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="320" viewBox="0 0 400 320">
<rect width="400" height="320" fill="#17151c"/>
<rect x="40" y="18" width="320" height="26" fill="#e8e2d4"/>
<text x="200" y="36" text-anchor="middle" font-family="monospace" font-size="12" fill="#17151c">fundo infinito · ${p.fundo}</text>
<circle cx="200" cy="150" r="17" fill="#d9a066"/><text x="200" y="188" text-anchor="middle" font-family="monospace" font-size="12" fill="#e8e2d4">modelo</text>
<rect x="${lx - 26}" y="${ly - 12}" width="52" height="24" fill="#f5d67b" transform="rotate(${e.angulo} ${lx} ${ly})"/>
<line x1="${lx}" y1="${ly}" x2="200" y2="150" stroke="#f5d67b" stroke-dasharray="5 4"/>
<text x="${lx}" y="${ly - 20}" text-anchor="middle" font-family="monospace" font-size="12" fill="#f5d67b">softbox ${e.angulo}°</text>
<rect x="182" y="268" width="36" height="24" fill="#8f96a3"/><text x="200" y="310" text-anchor="middle" font-family="monospace" font-size="12" fill="#e8e2d4">câmera</text>
</svg>
`;
}

export function relatorio(p: Pedido): string {
  const e = esquemaDe(p.esquema);
  const linhas = [
    `Conceito: ${p.conceito}`,
    `Esquema: ${e.nome} — softbox a ${e.angulo}°, ${e.altura}; razão ${e.razao}.`,
    `Clima: ${e.clima}. Uso típico: ${e.uso}.`,
    `Enquadramento: ${p.enquadramento} · fundo: ${p.fundo}`,
    "", "Poses para dirigir:",
    ...poses(p.enquadramento).map((x, i) => `  ${i + 1}. ${x}`),
    "", "Checklist do estúdio:",
    ...checklist(p).map((x) => `  □ ${x}`),
    "", "Diagrama do setup: comando `diagrama` gera o SVG vista de cima.",
  ];
  return linhas.join("\n") + "\n";
}

export function pedidoDeJson(dados: unknown): Pedido {
  const d = dados as Partial<Pedido>;
  if (!d || typeof d !== "object") throw new Error("pedido precisa ser um objeto JSON");
  return {
    conceito: String(d.conceito ?? "retrato sem título"),
    esquema: String(d.esquema ?? "rembrandt"),
    enquadramento: String(d.enquadramento ?? "meio-corpo"),
    fundo: String(d.fundo ?? "cinza médio"),
  };
}
