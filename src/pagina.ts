// Estúdio fotográfico: fundo infinito curvo, softbox aceso, banquinho.
export const PAGINA = `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 851 · Retrato Artístico</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:Georgia,serif;background:#100e14;color:#e8e2d4}
header{padding:18px 28px 4px}h1{margin:0;font-size:30px}h1 b{color:#f5d67b}
.sub{color:#a79f8d;font-style:italic;margin:4px 0 0}
.estudio{display:grid;grid-template-columns:1.4fr 1fr;gap:22px;padding:20px 28px 30px}
@media(max-width:900px){.estudio{grid-template-columns:1fr}}
.cena{position:relative;min-height:480px;background:#1b1822;overflow:hidden;border:1px solid #353040}
.fundo{position:absolute;left:16%;right:8%;top:6%;bottom:12%;background:linear-gradient(#efe9da,#cfc7b4 62%,#b7ae98);border-radius:0 0 90px 90px/0 0 60px 60px}
.softbox{position:absolute;left:3%;top:14%;width:120px;height:170px;background:#fff6d8;transform:perspective(300px) rotateY(38deg) rotateZ(-6deg);box-shadow:0 0 90px 34px rgba(245,214,123,.55);border:8px solid #26222e}
.softbox:after{content:"";position:absolute;left:48%;top:100%;width:7px;height:190px;background:#3a3547}
.modelo{position:absolute;left:52%;bottom:20%;width:92px;height:210px}
.cabeca{width:54px;height:64px;border-radius:50%;background:#d9a066;margin:0 auto}
.corpo{width:92px;height:150px;background:#4a3550;border-radius:44px 44px 8px 8px;margin-top:-6px}
.triangulo{position:absolute;left:56%;bottom:calc(20% + 168px);width:0;height:0;border-left:9px solid transparent;border-right:9px solid transparent;border-top:15px solid #ffe9a8}
.banquinho{position:absolute;left:53.5%;bottom:11%;width:86px;height:14px;background:#6d4c2f;border-radius:4px}
.banquinho:after{content:"";position:absolute;left:8px;right:8px;top:14px;height:44px;background:linear-gradient(90deg,#54381f 0 8px,transparent 8px calc(100% - 8px),#54381f calc(100% - 8px))}
.chao{position:absolute;left:0;right:0;bottom:0;height:11%;background:#241f2e}
.legenda{position:absolute;left:14px;bottom:10px;font-family:monospace;font-size:12px;color:#a79f8d;z-index:2}
.painel{background:#1b1822;border:1px solid #353040;padding:18px}
label{display:block;font-size:13px;color:#a79f8d;margin:10px 0 4px}
select,input{width:100%;background:#100e14;color:#e8e2d4;border:1px solid #353040;padding:9px;font-family:Georgia,serif}
button{background:#f5d67b;color:#17151c;border:0;padding:11px 18px;font-family:Georgia,serif;font-size:15px;cursor:pointer;margin-top:14px}
pre{white-space:pre-wrap;background:#100e14;padding:12px;font-size:12.5px;line-height:1.5;max-height:330px;overflow:auto}
.rodape{padding:0 28px 24px;color:#8f8875;font-size:13px}
</style></head><body>
<header><h1>ARA <b>851</b> · Retrato Artístico</h1>
<p class="sub">Um softbox, um fundo infinito e uma ideia — o resto é direção.</p></header>
<main class="estudio">
<section class="cena" aria-label="estúdio fotográfico"><div class="fundo"></div><div class="softbox"></div>
<div class="modelo"><div class="cabeca"></div><div class="corpo"></div></div><div class="triangulo"></div>
<div class="banquinho"></div><div class="chao"></div>
<p class="legenda">softbox a 45° · fundo infinito · banquinho · triângulo de Rembrandt</p></section>
<section class="painel"><h2>Montar a sessão</h2>
<label for="conceito">Conceito</label><input id="conceito" value="A violinista depois do concerto">
<label for="esquema">Esquema de luz</label>
<select id="esquema"><option>rembrandt</option><option>butterfly</option><option>split</option><option>loop</option><option>contraluz</option></select>
<label for="enq">Enquadramento</label>
<select id="enq"><option>meio-corpo</option><option>close</option><option>corpo-inteiro</option></select>
<label for="fundo">Fundo</label><input id="fundo" value="preto fosco">
<button id="montar">Acender o softbox</button>
<pre id="saida">Carregando a demo…</pre></section>
</main>
<p class="rodape">Local e privado: roda só em 127.0.0.1:8510, sem nuvem. Esquemas são ponto de partida — luz se acerta olhando a pessoa, não a tabela.</p>
<script>
async function demo(){const j=await (await fetch('/api/demo')).json();
document.getElementById('saida').textContent=j.relatorio;}
document.getElementById('montar').onclick=async()=>{
const corpo={conceito:document.getElementById('conceito').value,esquema:document.getElementById('esquema').value,
enquadramento:document.getElementById('enq').value,fundo:document.getElementById('fundo').value};
const r=await fetch('/api/retrato',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(corpo)});
const j=await r.json();document.getElementById('saida').textContent=j.relatorio||j.erro;};
demo();
</script></body></html>`;
