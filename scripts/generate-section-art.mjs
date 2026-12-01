// Gera os SVGs animados (SMIL, sem JS) das secoes do README: divisor, cabecalhos,
// chips da stack, cabecalhos dos cards de projeto, faixa de vaga e botoes de contato.
// Uso: node scripts/generate-section-art.mjs   (saida em art/en e art/pt-BR)
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";

const FONT = "'Segoe UI','Inter','Helvetica Neue',Arial,sans-serif";
const CYAN = "#2ee6ff", BLUE = "#1677ff", GOLD = "#f5b301";
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const tw = (s, fs, k = 0.56) => Math.ceil(s.length * fs * k);
const svg = (w, h, body, title) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(title)}"><title>${esc(title)}</title>
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0e2a5c"/><stop offset="1" stop-color="#050b1f"/></linearGradient>
<linearGradient id="ln" x1="0" x2="1"><stop offset="0" stop-color="${BLUE}" stop-opacity="0"/><stop offset=".25" stop-color="${BLUE}"/><stop offset=".75" stop-color="${CYAN}"/><stop offset="1" stop-color="${CYAN}" stop-opacity="0"/></linearGradient>
<linearGradient id="sw" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#9fe9ff" stop-opacity=".16"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<filter id="gl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter>
</defs>
${body}
</svg>
`;
// entrada unica: invisivel ate "d" segundos, depois aparece (sem piscar antes de comecar)
const enter = (d, dur = 0.5) => `<animate attributeName="opacity" values="0;0;1" keyTimes="0;${(d / (d + dur)).toFixed(3)};1" dur="${(d + dur).toFixed(2)}s" fill="freeze"/>`;

function divider() {
  return svg(900, 20, `<rect x="0" y="9" width="900" height="2" fill="url(#ln)"/>
<circle r="5" cy="10" fill="${CYAN}" filter="url(#gl)"><animate attributeName="cx" values="60;840;60" dur="9s" repeatCount="indefinite" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1" keyTimes="0;.5;1"/></circle>
<circle r="2" cy="10" fill="#fff"><animate attributeName="cx" values="60;840;60" dur="9s" repeatCount="indefinite" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1" keyTimes="0;.5;1"/></circle>`, "Separator");
}

function header(title) {
  const fs = 30;
  return svg(900, 64, `<rect x="1" y="1" width="898" height="62" rx="14" fill="url(#bg)" stroke="${CYAN}" stroke-opacity=".28" stroke-width="2"/>
<rect x="22" y="16" width="6" height="32" rx="3" fill="${GOLD}"/>
<text x="46" y="42" font-family="${FONT}" font-size="${fs}" font-weight="800" fill="#ffffff">${esc(title)}</text>
<circle cx="868" cy="32" r="5" fill="${CYAN}"><animate attributeName="opacity" values=".35;1;.35" dur="3.2s" repeatCount="indefinite"/></circle>
<rect x="-300" y="1" width="300" height="62" fill="url(#sw)"><animate attributeName="x" values="-300;900;900" keyTimes="0;.45;1" dur="8s" repeatCount="indefinite"/></rect>`, title);
}

// chips da stack com quebra de linha automatica
function stack(rows, title) {
  const W = 900, labelW = 170, chipH = 38, gap = 10, rowPad = 22, fs = 20;
  let y = 14, out = "", n = 0;
  const heights = [];
  for (const [label, items] of rows) {
    let x = labelW, cy = y, lines = 1;
    let chips = "";
    for (const it of items) {
      const w = tw(it, fs, 0.55) + 30;
      if (x + w > W - 12) { x = labelW; cy += chipH + gap; lines++; }
      const d = 0.08 * n++;
      chips += `<g opacity="0">${enter(d)}<rect x="${x}" y="${cy}" width="${w}" height="${chipH}" rx="${chipH / 2}" fill="#0b1a3d" stroke="${CYAN}" stroke-opacity=".45" stroke-width="1.5"/><text x="${x + w / 2}" y="${cy + 25}" text-anchor="middle" font-family="${FONT}" font-size="${fs}" font-weight="600" fill="#e8eefb">${esc(it)}</text></g>`;
      x += w + gap;
    }
    const rh = lines * chipH + (lines - 1) * gap;
    out += `<g><rect x="14" y="${y + rh / 2 - 9}" width="5" height="18" rx="2.5" fill="${GOLD}"><animate attributeName="opacity" values=".55;1;.55" dur="3.6s" begin="${(0.4 * heights.length).toFixed(1)}s" repeatCount="indefinite"/></rect><text x="30" y="${y + rh / 2 + 7}" font-family="${FONT}" font-size="21" font-weight="800" fill="${CYAN}">${esc(label)}</text></g>${chips}`;
    heights.push(rh);
    y += rh + rowPad;
  }
  const H = y - rowPad + 14;
  return svg(W, H, `<rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="16" fill="url(#bg)" stroke="${CYAN}" stroke-opacity=".22" stroke-width="2"/>${out}`, title);
}

function card(name, tag, accent) {
  const W = 440, H = 96;
  return svg(W, H, `<rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="16" fill="url(#bg)"/>
<rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="16" fill="none" stroke="${accent}" stroke-width="2.5" stroke-dasharray="60 340" stroke-linecap="round"><animate attributeName="stroke-dashoffset" values="0;-1200" dur="9s" repeatCount="indefinite"/></rect>
<rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="16" fill="none" stroke="${accent}" stroke-opacity=".3" stroke-width="1.5"/>
<rect x="20" y="22" width="5" height="52" rx="2.5" fill="${GOLD}"/>
<text x="40" y="54" font-family="${FONT}" font-size="${Math.min(31, Math.floor(390 / (name.length * 0.6)))}" font-weight="800" fill="#ffffff">${esc(name)}</text>
<text x="40" y="78" font-family="${FONT}" font-size="17" font-weight="600" fill="${accent}">${esc(tag)}</text>`, `${name}, ${tag}`);
}

function band(l1, l2, alt) {
  const W = 900, H = 96;
  return svg(W, H, `<rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="48" fill="#1a1405" stroke="${GOLD}" stroke-width="2.5"/>
<circle cx="52" cy="48" r="18" fill="${GOLD}" opacity=".25"><animate attributeName="r" values="12;24;12" dur="3s" repeatCount="indefinite"/><animate attributeName="opacity" values=".4;0;.4" dur="3s" repeatCount="indefinite"/></circle>
<circle cx="52" cy="48" r="9" fill="${GOLD}"/>
<text x="86" y="45" font-family="${FONT}" font-size="31" font-weight="800" fill="#ffd35a">${esc(l1)}</text>
<text x="86" y="73" font-family="${FONT}" font-size="20" font-weight="500" fill="#e8dcb4">${esc(l2)}</text>`, alt);
}

function button(label, accent, textColor = "#ffffff") {
  const fs = 21, w = Math.max(176, tw(label, fs, 0.6) + 64), h = 54;
  return svg(w, h, `<rect x="1.5" y="1.5" width="${w - 3}" height="${h - 3}" rx="27" fill="url(#bg)" stroke="${accent}" stroke-width="2.5"/>
<circle cx="26" cy="27" r="6" fill="${accent}"><animate attributeName="opacity" values=".4;1;.4" dur="3s" repeatCount="indefinite"/></circle>
<text x="44" y="34" font-family="${FONT}" font-size="${fs}" font-weight="700" fill="${textColor}">${esc(label)}</text>`, label);
}


// moldura com brilho ciano para prints reais do portfolio (imagem embutida em base64)
function shot(file, ih, title) {
  const W = 740, H = ih + 20, b64 = readFileSync(file).toString("base64");
  return svg(W, H, `<rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="20" fill="#050b1f"/>
<clipPath id="cp"><rect x="10" y="10" width="720" height="${ih}" rx="14"/></clipPath>
<image href="data:image/webp;base64,${b64}" x="10" y="10" width="720" height="${ih}" clip-path="url(#cp)"/>
<rect x="-260" y="10" width="260" height="${ih}" fill="url(#sw)" clip-path="url(#cp)"><animate attributeName="x" values="-260;740;740" keyTimes="0;.4;1" dur="10s" repeatCount="indefinite"/></rect>
<rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="20" fill="none" stroke="${CYAN}" stroke-opacity=".35" stroke-width="2"/>
<rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="20" fill="none" stroke="${CYAN}" stroke-width="3" stroke-dasharray="120 ${2 * (W + H)}" stroke-linecap="round" filter="url(#gl)"><animate attributeName="stroke-dashoffset" values="0;${-(2 * (W + H) + 120)}" dur="12s" repeatCount="indefinite"/></rect>`, title);
}
const L = {
  "en": {
    h: ["About", "What I build", "Stack", "Selected work", "Training", "Let's talk"],
    stack: [["Front end", ["TypeScript", "JavaScript", "React", "Vite", "Tailwind CSS"]], ["Back end", ["Node.js", "Python", "Go (reading and maintenance)", "REST APIs"]], ["Data", ["PostgreSQL", "Supabase", "SQLite"]], ["Infra", ["Docker", "nginx", "Linux", "GitHub Actions"]], ["Security", ["authentication", "row-level security", "OWASP practices", "LGPD"]]],
    stackTitle: "Stack: Front end, Back end, Data, Infra and Security",
    cards: [["Warhex.io", "Public repository", CYAN], ["Recorte", "Public repository", BLUE], ["Wilker Digital CRM", "In production · private code", GOLD], ["Credit platform (Fortis One)", "In production · private code", CYAN]],
    band: ["Open to a full-time remote role", "Employee or contractor · Fully remote · Brazil and worldwide", "Open to work: full-time (employee or contractor), fully remote, Brazil and worldwide."],
    btn: ["WhatsApp", "Email", "LinkedIn", "Website", "Resume (PDF)"],
  },
  "pt-BR": {
    h: ["Sobre", "O que eu construo", "Stack", "Projetos em destaque", "Formação", "Vamos conversar"],
    stack: [["Front-end", ["TypeScript", "JavaScript", "React", "Vite", "Tailwind CSS"]], ["Back-end", ["Node.js", "Python", "Go (leitura e manutenção)", "APIs REST"]], ["Dados", ["PostgreSQL", "Supabase", "SQLite"]], ["Infra", ["Docker", "nginx", "Linux", "GitHub Actions"]], ["Segurança", ["autenticação", "permissões (RLS)", "boas práticas da OWASP", "LGPD"]]],
    stackTitle: "Stack: Front-end, Back-end, Dados, Infra e Segurança",
    cards: [["Warhex.io", "Repositório público", CYAN], ["Recorte", "Repositório público", BLUE], ["CRM da Wilker Digital", "Em produção · código privado", GOLD], ["Plataforma de crédito (Fortis One)", "Em produção · código privado", CYAN]],
    band: ["Aberto a vaga fixa remota", "CLT ou PJ · 100% remoto · Brasil e exterior", "Aberto a oportunidades: vaga fixa (CLT ou PJ), 100% remoto, Brasil e exterior."],
    btn: ["WhatsApp", "E-mail", "LinkedIn", "Site", "Currículo (PDF)"],
  },
};

mkdirSync("art", { recursive: true });
writeFileSync("art/divider.svg", divider());
const BTNC = ["#25d366", "#ea4335", "#4c9aff", CYAN, GOLD];
for (const [lang, t] of Object.entries(L)) {
  const dir = `art/${lang}`; mkdirSync(dir, { recursive: true });
  ["about", "build", "stack", "work", "training", "talk"].forEach((k, i) => writeFileSync(`${dir}/h-${k}.svg`, header(t.h[i])));
  writeFileSync(`${dir}/stack-chips.svg`, stack(t.stack, t.stackTitle));
  ["warhex", "recorte", "crm", "fortis"].forEach((k, i) => writeFileSync(`${dir}/card-${k}.svg`, card(...t.cards[i])));
  writeFileSync(`${dir}/open-to-work.svg`, band(t.band[0], t.band[1], t.band[2]));
  ["whatsapp", "email", "linkedin", "site", "cv"].forEach((k, i) => writeFileSync(`${dir}/btn-${k}.svg`, button(t.btn[i], BTNC[i])));
}
const SHOTS = [["crm-yampi", 405, "CRM integrado a loja virtual (Yampi)"], ["whatsapp-ia", 540, "Atendimento via WhatsApp com IA (projeto de portfólio)"], ["sistema-cacambas", 405, "Sistema de gestão para empresas de caçambas"], ["sistema-clinicas", 405, "Sistema de gestão para clínicas"]];
for (const [n, h, t] of SHOTS) writeFileSync(`art/shot-${n}.svg`, shot(`art/src/${n}.webp`, h, t));
console.log("ok");
