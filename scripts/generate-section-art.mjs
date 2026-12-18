// Gera os SVGs das secoes do README (estaticos, visual da Wilker Digital: marinho, linhas finas,
// ciano como destaque e dourado so em detalhe). Todos tem fundo proprio, entao funcionam no tema
// claro e no escuro do GitHub.
// Uso: node scripts/generate-section-art.mjs   (saida em art/, art/en e art/pt-BR)
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";

const FONT = "'Segoe UI','Inter','Helvetica Neue',Arial,sans-serif";
const MONO = "'SFMono-Regular','Cascadia Code',Consolas,'Liberation Mono',monospace";
const CYAN = "#2ee6ff", BLUE = "#4c9aff", GOLD = "#f5b301";
const INK = "#eef3fc", MUTED = "#93a6c8", LINE = "#1f3a6b";
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const tw = (s, fs, k = 0.56) => Math.ceil(s.length * fs * k);
const svg = (w, h, body, title) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(title)}"><title>${esc(title)}</title>
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0c1b3d"/><stop offset="1" stop-color="#060d20"/></linearGradient>
<linearGradient id="ln" x1="0" x2="1"><stop offset="0" stop-color="${CYAN}" stop-opacity=".7"/><stop offset="1" stop-color="${CYAN}" stop-opacity="0"/></linearGradient>
<linearGradient id="hl" x1="0" x2="1"><stop offset="0" stop-color="${CYAN}" stop-opacity="0"/><stop offset=".5" stop-color="${CYAN}" stop-opacity=".55"/><stop offset="1" stop-color="${CYAN}" stop-opacity="0"/></linearGradient>
</defs>
${body}
</svg>
`;
const panel = (w, h, r = 14) => `<rect x=".5" y=".5" width="${w - 1}" height="${h - 1}" rx="${r}" fill="url(#bg)" stroke="${LINE}"/>`;
// largura aproximada do texto (Segoe UI semibold), letra por letra
const textW = (str, fs) => Math.ceil([...str].reduce((a, c) =>
  a + (/[ilj|.,'!]/.test(c) ? 0.27 : /[ftr\s]/.test(c) ? 0.36 : /[mw]/.test(c) ? 0.84 : /[WM]/.test(c) ? 0.95 : /[A-Z]/.test(c) ? 0.66 : /[-()]/.test(c) ? 0.36 : 0.56), 0) * fs);
// quebra de linha simples por numero de caracteres
function wrap(text, max) {
  const out = []; let cur = "";
  for (const w of text.split(" ")) {
    if ((cur + " " + w).trim().length > max) { out.push(cur.trim()); cur = w; } else cur += " " + w;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

function divider() {
  return svg(900, 12, `<rect x="0" y="5.5" width="900" height="1" fill="url(#hl)"/>`, "Separator");
}

// titulo de secao: "01  SOBRE ————"
function header(num, title) {
  const W = 900, H = 48, t = title.toUpperCase(), fs = 17;
  const end = 70 + tw(t, fs, 0.66) + 24;
  return svg(W, H, `${panel(W, H, 12)}
<text x="26" y="30" font-family="${MONO}" font-size="14" font-weight="700" fill="${GOLD}" letter-spacing="1">${num}</text>
<text x="62" y="31" font-family="${FONT}" font-size="${fs}" font-weight="700" fill="${INK}" letter-spacing="2.4">${esc(t)}</text>
<rect x="${end}" y="23.5" width="${W - 26 - end}" height="1" fill="url(#ln)"/>`, title);
}

// faixa de numeros (so dados reais)
function numbers(items, title) {
  const W = 900, H = 118, cw = W / items.length;
  let body = panel(W, H, 14);
  items.forEach(([v, l], i) => {
    const cx = cw * i + cw / 2;
    if (i) body += `<rect x="${cw * i}" y="26" width="1" height="${H - 52}" fill="${LINE}"/>`;
    body += `<text x="${cx}" y="58" text-anchor="middle" font-family="${FONT}" font-size="32" font-weight="800" fill="${INK}">${esc(v)}</text>`;
    body += `<rect x="${cx - 12}" y="70" width="24" height="2" rx="1" fill="${i === 0 ? GOLD : CYAN}" opacity=".9"/>`;
    body += `<text x="${cx}" y="94" text-anchor="middle" font-family="${FONT}" font-size="14" font-weight="500" fill="${MUTED}">${esc(l)}</text>`;
  });
  return svg(W, H, body, title);
}

// grade 2x2 de servicos
function services(items, title) {
  const W = 900, gap = 16, cw = (W - gap) / 2, ch = 142, H = ch * 2 + gap;
  let body = "";
  items.forEach(([t, d], i) => {
    const x = (i % 2) * (cw + gap), y = Math.floor(i / 2) * (ch + gap);
    body += `<g transform="translate(${x},${y})">${panel(cw, ch, 14)}
<text x="26" y="40" font-family="${MONO}" font-size="13" font-weight="700" fill="${GOLD}">${String(i + 1).padStart(2, "0")}</text>
<text x="58" y="41" font-family="${FONT}" font-size="19" font-weight="700" fill="${INK}">${esc(t)}</text>
${wrap(d, 52).slice(0, 3).map((ln, k) => `<text x="26" y="${76 + k * 22}" font-family="${FONT}" font-size="15" fill="${MUTED}">${esc(ln)}</text>`).join("\n")}
</g>`;
  });
  return svg(W, H, body, title);
}

// stack: rotulo a esquerda, chips finos a direita, com quebra automatica
function stack(rows, title) {
  const W = 900, labelW = 168, chipH = 32, gap = 8, rowPad = 16, fs = 15;
  let y = 24, out = "";
  rows.forEach(([label, items], r) => {
    let x = labelW, cy = y, lines = 1, chips = "";
    for (const it of items) {
      const w = tw(it, fs, 0.56) + 26;
      if (x + w > W - 24) { x = labelW; cy += chipH + gap; lines++; }
      chips += `<rect x="${x}" y="${cy}" width="${w}" height="${chipH}" rx="8" fill="#0f2249" stroke="${LINE}"/><text x="${x + w / 2}" y="${cy + 21}" text-anchor="middle" font-family="${FONT}" font-size="${fs}" font-weight="600" fill="${INK}">${esc(it)}</text>`;
      x += w + gap;
    }
    const rh = lines * chipH + (lines - 1) * gap;
    if (r) out += `<rect x="24" y="${y - rowPad / 2 - 0.5}" width="${W - 48}" height="1" fill="${LINE}" opacity=".6"/>`;
    out += `<text x="26" y="${y + chipH / 2 + 5}" font-family="${FONT}" font-size="13" font-weight="700" fill="${CYAN}" letter-spacing="1.6">${esc(label.toUpperCase())}</text>${chips}`;
    y += rh + rowPad;
  });
  const H = y - rowPad + 24;
  return svg(W, H, `${panel(W, H, 14)}${out}`, title);
}

// card de projeto completo: selo, nome, descricao, tecnologias e rodape
function card(name, tag, accent, desc, tags, foot) {
  const W = 292, H = 300, fs = Math.min(23, Math.floor(244 / (name.length * 0.58)));
  const lines = wrap(desc, 33).slice(0, 6);
  return svg(W, H, `${panel(W, H, 14)}
<rect x="24" y="0.5" width="40" height="3" rx="1.5" fill="${accent}"/>
<text x="24" y="38" font-family="${FONT}" font-size="11.5" font-weight="700" fill="${accent}" letter-spacing="1.6">${esc(tag.toUpperCase())}</text>
<text x="24" y="72" font-family="${FONT}" font-size="${fs}" font-weight="800" fill="${INK}">${esc(name)}</text>
${lines.map((ln, k) => `<text x="24" y="${104 + k * 21}" font-family="${FONT}" font-size="14" fill="${MUTED}">${esc(ln)}</text>`).join("\n")}
<rect x="24" y="${H - 66}" width="${W - 48}" height="1" fill="${LINE}"/>
${wrap(tags, 36).slice(0, 1).map((ln) => `<text x="24" y="${H - 40}" font-family="${FONT}" font-size="12.5" font-weight="600" fill="${INK}">${esc(ln)}</text>`).join("")}
<text x="24" y="${H - 18}" font-family="${FONT}" font-size="12.5" font-weight="600" fill="${foot.link ? CYAN : MUTED}">${esc(foot.text)}</text>`, `${name}: ${desc}`);
}

// selo de disponibilidade (pequeno, discreto)
function status(text, alt) {
  const fs = 14, w = tw(text, fs, 0.55) + 52, h = 34;
  return svg(w, h, `<rect x=".75" y=".75" width="${w - 1.5}" height="${h - 1.5}" rx="17" fill="#141006" stroke="${GOLD}" stroke-opacity=".55" stroke-width="1.5"/>
<circle cx="20" cy="17" r="4.5" fill="${GOLD}"/>
<text x="34" y="22" font-family="${FONT}" font-size="${fs}" font-weight="600" fill="#f3dc9b">${esc(text)}</text>`, alt);
}

// botao de contato: todos iguais, sem cor de marca de terceiros
function button(label) {
  const fs = 14, tx = textW(label, fs), w = tx + 56, h = 34;
  return svg(w, h, `<rect x=".75" y=".75" width="${w - 1.5}" height="${h - 1.5}" rx="8" fill="url(#bg)" stroke="#2b4f8f" stroke-width="1.5"/>
<text x="18" y="22" font-family="${FONT}" font-size="${fs}" font-weight="600" fill="${INK}">${esc(label)}</text>
<path d="M${tx + 28} 21 l7 -7 m-5 0 h5 v5" fill="none" stroke="${CYAN}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`, label);
}

// print do portfolio com legenda dentro (todos com a mesma altura)
function shot(file, title) {
  const W = 740, ih = 405, H = ih + 20 + 52, b64 = readFileSync(file).toString("base64");
  return svg(W, H, `${panel(W, H, 18)}
<clipPath id="cp"><rect x="10" y="10" width="720" height="${ih}" rx="12"/></clipPath>
<image href="data:image/webp;base64,${b64}" x="10" y="10" width="720" height="${ih}" preserveAspectRatio="xMidYMin slice" clip-path="url(#cp)"/>
<rect x="26" y="${ih + 37}" width="14" height="2" rx="1" fill="${GOLD}"/>
<text x="50" y="${ih + 44}" font-family="${FONT}" font-size="19" font-weight="600" fill="${INK}">${esc(title)}</text>`, title);
}

const L = {
  "en": {
    h: ["About", "What I do", "Selected work", "Contact"],
    numbers: [["Since 2020", "building software"], ["61", "projects delivered on Workana"], ["4.67 / 5", "average client rating"], ["Remote", "Brasília · Brazil and abroad"]],
    numbersTitle: "Building software since 2020 · 61 projects delivered on Workana · 4.67/5 average client rating · Remote, based in Brasília",
    services: [["Business systems", "Custom CRMs, dashboards, sales funnels, contracts, Pix and card billing, roles and permissions."], ["Integrations & automation", "REST APIs, webhooks, WhatsApp, Instagram (official Meta API), payment gateways and email."], ["Applied AI", "Agents and assistants inside real workflows, with sending limits, review and human handoff."], ["Web", "Fast websites and web apps, deployed and running in production for real clients."]],
    servicesTitle: "Business systems · Integrations and automation · Applied AI · Web",
    stack: [["Front end", ["TypeScript", "JavaScript", "React", "Vite", "Tailwind CSS"]], ["Back end", ["Node.js", "Python", "Go (reading and maintenance)", "REST APIs"]], ["Data", ["PostgreSQL", "Supabase", "SQLite"]], ["Infra", ["Docker", "nginx", "Linux", "GitHub Actions"]], ["Security", ["Authentication", "Row-level security", "OWASP practices", "LGPD"]]],
    stackTitle: "Stack: Front end, Back end, Data, Infra and Security",
    cards: [["Warhex.io", "Open source", CYAN, "Real-time multiplayer game: Go server over WebSocket, JavaScript client, authentication, load balancer, Discord bot and automated deploy.", "Go · WebSocket · JavaScript · Docker", { text: "View repository →", link: 1 }], ["Recorte", "Open source", BLUE, "Barbershop management SaaS: scheduling, clients, finances and a members club, with a public page for each shop.", "React 19 · TanStack · Supabase", { text: "View repository →", link: 1 }], ["Wilker Digital CRM", "In production", GOLD, "The CRM that runs my company: lead capture, sales funnel, contracts, Pix and card billing with automatic reconciliation, Instagram and WhatsApp automation.", "Node.js · SQLite · Docker", { text: "Private code", link: 0 }]],
    shots: ["CRM integrated with an online store (Yampi)", "AI-powered WhatsApp customer service", "Dumpster rental management system", "Clinic management system"],
    status: ["Open to a full-time remote role", "Open to work: full-time (employee or contractor), fully remote, Brazil and worldwide."],
    btn: ["WhatsApp", "Email", "LinkedIn", "Website", "Resume"],
  },
  "pt-BR": {
    h: ["Sobre", "O que eu faço", "Projetos", "Contato"],
    numbers: [["Desde 2020", "desenvolvendo software"], ["61", "projetos entregues na Workana"], ["4,67 / 5", "nota média dos clientes"], ["Remoto", "Brasília/DF · todo o Brasil"]],
    numbersTitle: "Desenvolvendo software desde 2020 · 61 projetos entregues na Workana · nota média 4,67 de 5 · remoto, em Brasília/DF",
    services: [["Sistemas de negócio", "CRMs sob medida, painéis, funis de venda, contratos, cobrança por Pix e cartão, permissões."], ["Integrações e automação", "APIs REST, webhooks, WhatsApp, Instagram (API oficial da Meta), meios de pagamento e e-mail."], ["IA aplicada", "Agentes e assistentes dentro de processos reais, com limites de envio, revisão e passagem para humano."], ["Web", "Sites e aplicações rápidas, publicados e rodando em produção para clientes reais."]],
    servicesTitle: "Sistemas de negócio · Integrações e automação · IA aplicada · Web",
    stack: [["Front-end", ["TypeScript", "JavaScript", "React", "Vite", "Tailwind CSS"]], ["Back-end", ["Node.js", "Python", "Go (leitura e manutenção)", "APIs REST"]], ["Dados", ["PostgreSQL", "Supabase", "SQLite"]], ["Infra", ["Docker", "nginx", "Linux", "GitHub Actions"]], ["Segurança", ["Autenticação", "Permissões (RLS)", "Boas práticas OWASP", "LGPD"]]],
    stackTitle: "Stack: Front-end, Back-end, Dados, Infra e Segurança",
    cards: [["Warhex.io", "Código aberto", CYAN, "Jogo multiplayer em tempo real: servidor em Go com WebSocket, cliente em JavaScript, autenticação, balanceador, bot do Discord e deploy automático.", "Go · WebSocket · JavaScript · Docker", { text: "Ver repositório →", link: 1 }], ["Recorte", "Código aberto", BLUE, "SaaS de gestão para barbearias: agenda, clientes, financeiro e clube de mensalistas, com página pública para cada barbearia.", "React 19 · TanStack · Supabase", { text: "Ver repositório →", link: 1 }], ["CRM Wilker Digital", "Em produção", GOLD, "O CRM que roda a minha empresa: captação de leads, funil, contratos, cobrança por Pix e cartão com baixa automática, automação do Instagram e WhatsApp.", "Node.js · SQLite · Docker", { text: "Código privado", link: 0 }]],
    shots: ["CRM integrado a loja virtual (Yampi)", "Atendimento no WhatsApp com IA", "Gestão para empresas de caçambas", "Gestão para clínicas"],
    status: ["Disponível para vaga remota · CLT ou PJ", "Aberto a oportunidades: vaga fixa (CLT ou PJ), 100% remoto, Brasil e exterior."],
    btn: ["WhatsApp", "E-mail", "LinkedIn", "Site", "Currículo"],
  },
};

mkdirSync("art", { recursive: true });
writeFileSync("art/divider.svg", divider());
for (const [lang, t] of Object.entries(L)) {
  const dir = `art/${lang}`; mkdirSync(dir, { recursive: true });
  ["about", "build", "work", "talk"].forEach((k, i) => writeFileSync(`${dir}/h-${k}.svg`, header(String(i + 1).padStart(2, "0"), t.h[i])));
  writeFileSync(`${dir}/numbers.svg`, numbers(t.numbers, t.numbersTitle));
  writeFileSync(`${dir}/services.svg`, services(t.services, t.servicesTitle));
  writeFileSync(`${dir}/stack-chips.svg`, stack(t.stack, t.stackTitle));
  ["warhex", "recorte", "crm"].forEach((k, i) => writeFileSync(`${dir}/card-${k}.svg`, card(...t.cards[i])));
  ["whatsapp", "email", "linkedin", "site", "cv"].forEach((k, i) => writeFileSync(`${dir}/btn-${k}.svg`, button(t.btn[i])));
  ["crm-yampi", "whatsapp-ia", "sistema-cacambas", "sistema-clinicas"].forEach((n, i) => writeFileSync(`${dir}/shot-${n}.svg`, shot(`art/src/${n}.webp`, t.shots[i])));
}
console.log("ok");
