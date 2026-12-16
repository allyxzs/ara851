import { ESQUEMAS } from "./retrato.ts";

// Gráfico determinístico: razão de luz de cada esquema (log2 das paradas).
export function gerarGrafico(): string {
  const paradas: Record<string, number> = { butterfly: 1, loop: 1.6, rembrandt: 2, split: 3, contraluz: -1 };
  const linhas = [`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="360" viewBox="0 0 720 360">`,
    `<rect width="720" height="360" fill="#17151c"/>`,
    `<text x="36" y="40" font-family="monospace" font-size="18" fill="#e8e2d4">ARA 851 · razão de luz por esquema (paradas)</text>`];
  Object.values(ESQUEMAS).forEach((e, i) => {
    const chave = Object.keys(ESQUEMAS)[i];
    const p = paradas[chave];
    const y = 70 + i * 52;
    const w = Math.round(Math.abs(p) * 130);
    const x = p >= 0 ? 300 : 300 - w;
    linhas.push(`<text x="36" y="${y + 16}" font-family="monospace" font-size="14" fill="#e8e2d4">${e.nome}</text>`);
    linhas.push(`<rect x="${x}" y="${y}" width="${w}" height="24" fill="#f5d67b"/>`);
    linhas.push(`<text x="612" y="${y + 16}" font-family="monospace" font-size="14" fill="#e8e2d4">${e.razao}</text>`);
  });
  linhas.push(`<line x1="300" y1="60" x2="300" y2="330" stroke="#8f96a3"/>`);
  linhas.push(`<text x="36" y="348" font-family="monospace" font-size="12" fill="#8f96a3">à esquerda do eixo: fundo mais claro que o rosto (contraluz)</text>`, `</svg>`);
  return linhas.join("\n") + "\n";
}
