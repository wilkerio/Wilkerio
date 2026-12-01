// Monta README.md (EN) e README.pt-BR.md (PT) a partir da MESMA estrutura.
// Uso: node scripts/build-readme.mjs   (imagens vem de art/, geradas por generate-section-art.mjs)
import { writeFileSync } from "node:fs";

const WA = "https://wa.me/5561992495005", MAIL = "mailto:contato@wilkerdigital.com.br";
const LI = "https://www.linkedin.com/in/wilkerjunio", SITE = "https://wilkerdigital.com.br";
const CV = "https://wilkerdigital.com.br/assets/curriculo-wilker-junio.pdf";
const WORKANA = "https://www.workana.com/freelancer/2544f3280e4cff66b6f68d4bec4a2b88";

const T = {
  en: {
    file: "README.md", dir: "en", other: ["./README.pt-BR.md", "🇧🇷 Ler em português"],
    banner: "banner.webp", bannerAlt: "Wilker Júnio, Full Stack Developer",
    h3: "Full Stack JavaScript Developer · TypeScript · React · Node.js · Supabase",
    pitch: "I turn <strong>business workflows</strong> into <strong>software people actually use</strong>:<br>CRMs, web systems, API integrations and AI automation.",
    bandAlt: "Open to work: full-time (employee or contractor), fully remote, Brazil and worldwide.",
    nav: [["about", "About"], ["build", "What I build"], ["stack", "Stack"], ["work", "Projects"], ["talk", "Contact"]],
    heads: { about: "About", build: "What I build", stack: "Stack", work: "Selected work", training: "Training", talk: "Let's talk" },
    stackLangsAlt: "Language distribution across public repositories", stacksAlt: "Languages and tools",
    stackAlt: "Front end: TypeScript · JavaScript · React · Vite · Tailwind CSS | Back end: Node.js · Python · Go (reading and maintenance) · REST APIs | Data: PostgreSQL · Supabase · SQLite | Infra: Docker · nginx · Linux · GitHub Actions | Security: authentication, row-level security, OWASP practices and LGPD",
    about: [
      "I'm a Full Stack developer based in **Brasília, Brazil**, building software since **2020**, and founder of **[Wilker Soluções Digitais](https://wilkerdigital.com.br)**. I design, build and ship web systems, CRMs, SaaS platforms and automations for companies across Brazil.",
      "I start from the customer's process, understand the rules and deliver something simpler to operate, maintain and scale: from the interface to APIs, the database and integrations.",
    ],
    build: [
      ["🏢", "Business systems", "Custom CRMs, dashboards, funnels, contracts, Pix and card billing, permissions"],
      ["⚙️", "Integrations & automation", "APIs, webhooks, WhatsApp, Instagram (official Meta API), payments and email"],
      ["🧠", "Applied AI", "Agents and assistants inside real workflows, with send limits and human handoff"],
      ["🌐", "Web", "Fast sites and applications running in production for real clients"],
    ],
    cards: [
      ["warhex", "Warhex.io", "https://github.com/wilkerio/Warhex.io", "Real-time multiplayer game.", "Go server over WebSocket, JavaScript client, authentication, load balancer, Discord bot and automated deployment.", "Real-time · Server architecture · Infra", "View on GitHub"],
      ["recorte", "Recorte", "https://github.com/wilkerio/meurecorter", "Barbershop management SaaS.", "Scheduling, clients, finances and a members club, with a public page per shop. React 19, TanStack Start and Supabase.", "SaaS · React · Supabase · Drizzle", "View on GitHub"],
      ["crm", "Wilker Digital CRM", "", "In production (private code).", "Lead capture, sales funnel, signed contracts, Pix and card billing with automatic payment reconciliation, Instagram automation and AI-powered WhatsApp.", "Node.js · SQLite · Evolution API · Docker", ""],
      ["fortis", "Credit platform (Fortis One)", "", "In production (private code).", "CRM and credit operations with a document portal and AI analysis, 161 backend functions and 227 database migrations.", "React · Supabase · Deno · RLS", ""],
    ],
    shots: ["CRM integrated with an online store (Yampi)", "AI-powered WhatsApp customer service (portfolio project)", "Management system for dumpster rental companies", "Management system for clinics"],
    shotsNote: "Portfolio samples, as shown on wilkerdigital.com.br.",
    training: "Six in-person certificates from **Escola SAGA** (3 months each, attendance above 85%): Digital Painting, Image Compositing, Visual Effects and Motion Graphics, and Audiovisual Editing (Photoshop, Premiere and After Effects).",
    talk: "I'm looking for a full-time **Full Stack Developer** position on a remote team. If you're hiring, reach out:",
    btn: ["WhatsApp", "Email", "LinkedIn", "Website", "Resume (PDF)"],
    list: [["💬", "WhatsApp", "+55 61 99249-5005", WA], ["✉️", "Email", "contato@wilkerdigital.com.br", MAIL], ["💼", "LinkedIn", "linkedin.com/in/wilkerjunio", LI], ["🌐", "Website", "wilkerdigital.com.br", SITE], ["🧾", "Workana", "freelancer profile", WORKANA], ["📄", "Resume", "Download (PDF)", CV]],
    foot: "Brasília, Brazil · Working with clients across the country",
  },
  pt: {
    file: "README.pt-BR.md", dir: "pt-BR", other: ["./README.md", "🇺🇸 Read in English"],
    banner: "banner-pt-BR.webp", bannerAlt: "Wilker Júnio, Desenvolvedor Full Stack",
    h3: "Desenvolvedor Full Stack JavaScript · TypeScript · React · Node.js · Supabase",
    pitch: "Transformo <strong>processos de negócio</strong> em <strong>software que as pessoas usam de verdade</strong>:<br>CRMs, sistemas web, integrações de API e automação com IA.",
    bandAlt: "Aberto a oportunidades: vaga fixa (CLT ou PJ), 100% remoto, Brasil e exterior.",
    nav: [["about", "Sobre"], ["build", "O que eu construo"], ["stack", "Stack"], ["work", "Projetos"], ["talk", "Contato"]],
    heads: { about: "Sobre", build: "O que eu construo", stack: "Stack", work: "Projetos em destaque", training: "Formação", talk: "Vamos conversar" },
    stackLangsAlt: "Linguagens nos repositórios públicos", stacksAlt: "Linguagens e ferramentas",
    stackAlt: "Front-end: TypeScript · JavaScript · React · Vite · Tailwind CSS | Back-end: Node.js · Python · Go (leitura e manutenção) · APIs REST | Dados: PostgreSQL · Supabase · SQLite | Infra: Docker · nginx · Linux · GitHub Actions | Segurança: autenticação, permissões (RLS), boas práticas da OWASP e LGPD",
    about: [
      "Sou desenvolvedor Full Stack em **Brasília/DF**, trabalhando com software desde **2020**, e fundador da **[Wilker Soluções Digitais](https://wilkerdigital.com.br)**. Projeto, construo e coloco no ar sistemas web, CRMs, plataformas SaaS e automações para empresas de todo o Brasil.",
      "Começo pelo processo do cliente, entendo as regras e entrego algo mais simples de operar, manter e escalar: da interface às APIs, ao banco de dados e às integrações.",
    ],
    build: [
      ["🏢", "Sistemas de negócio", "CRMs sob medida, painéis, funis, contratos, cobrança por Pix e cartão, permissões"],
      ["⚙️", "Integrações e automação", "APIs, webhooks, WhatsApp, Instagram (API oficial da Meta), pagamentos e e-mail"],
      ["🧠", "IA aplicada", "Agentes e assistentes dentro de fluxos reais, com limites de envio e passagem para humano"],
      ["🌐", "Web", "Sites e aplicações rápidas, em produção para clientes reais"],
    ],
    cards: [
      ["warhex", "Warhex.io", "https://github.com/wilkerio/Warhex.io", "Jogo multiplayer em tempo real.", "Servidor em Go com WebSocket, cliente em JavaScript, autenticação, balanceador, bot do Discord e deploy automatizado.", "Tempo real · Arquitetura de servidor · Infra", "Ver no GitHub"],
      ["recorte", "Recorte", "https://github.com/wilkerio/meurecorter", "Gestão para barbearias.", "Agenda, clientes, financeiro e clube de mensalistas, com página pública por barbearia. React 19, TanStack Start e Supabase.", "SaaS · React · Supabase · Drizzle", "Ver no GitHub"],
      ["crm", "CRM da Wilker Digital", "", "Em produção (código privado).", "Captação de leads, funil, contratos com assinatura, cobrança por Pix e cartão com baixa automática, automação do Instagram e WhatsApp com IA.", "Node.js · SQLite · Evolution API · Docker", ""],
      ["fortis", "Plataforma de crédito (Fortis One)", "", "Em produção (código privado).", "CRM e operações de crédito, com portal de documentos e análise por IA, 161 funções de backend e 227 migrações.", "React · Supabase · Deno · RLS", ""],
    ],
    shots: ["CRM integrado a loja virtual (Yampi)", "Atendimento via WhatsApp com IA (projeto de portfólio)", "Sistema de gestão para empresas de caçambas", "Sistema de gestão para clínicas"],
    shotsNote: "Amostras do portfólio, como no site wilkerdigital.com.br.",
    training: "Seis certificados presenciais da **Escola SAGA** (3 meses cada, frequência acima de 85%): Pintura Digital, Composição de Imagens, Efeitos Visuais e Motion Graphics e Edição Audiovisual (Photoshop, Premiere e After Effects).",
    talk: "Procuro uma posição fixa como **Desenvolvedor Full Stack** em um time remoto. Se você contrata, me chame:",
    btn: ["WhatsApp", "E-mail", "LinkedIn", "Site", "Currículo (PDF)"],
    list: [["💬", "WhatsApp", "(61) 99249-5005", WA], ["✉️", "E-mail", "contato@wilkerdigital.com.br", MAIL], ["💼", "LinkedIn", "linkedin.com/in/wilkerjunio", LI], ["🌐", "Site", "wilkerdigital.com.br", SITE], ["🧾", "Workana", "perfil de freelancer", WORKANA], ["📄", "Currículo", "Baixar (PDF)", CV]],
    foot: "Brasília, DF · Atendo todo o Brasil",
  },
};
const SHOT = ["crm-yampi", "whatsapp-ia", "sistema-cacambas", "sistema-clinicas"];
const BTN = [["whatsapp", WA], ["email", MAIL], ["linkedin", LI], ["site", SITE], ["cv", CV]];
const SP = "<br>\n\n"; // respiro vertical entre secoes

function build(t) {
  const L = t.dir, h = (k, id) => `<a id="${id}"></a>\n\n## <img src="./art/${L}/h-${k}.svg" width="900" alt="${t.heads[k]}" />\n`;
  const buttons = (ht) => `<div align="center">\n${BTN.map(([k, u], n) => `<a href="${u}"><img src="./art/${L}/btn-${k}.svg" height="${ht}" alt="${t.btn[n]}" /></a>`).join("\n&nbsp;\n")}\n</div>\n`;
  const nav = t.nav.map(([id, label]) => `<a href="#${id}"><strong>${label}</strong></a>`).join("\n&nbsp;&nbsp;·&nbsp;&nbsp;\n");
  const card = ([k, name, url, sub, desc, tags, link]) => {
    const img = `<img src="./art/${L}/card-${k}.svg" width="440" alt="${name}" />`;
    return `<td width="50%" valign="top">\n\n${url ? `<a href="${url}">${img}</a>` : img}\n\n**${sub}**\n\n${desc}\n\n<sub>${tags}</sub>${url ? `<br><sub><a href="${url}">${link} →</a></sub>` : ""}\n\n</td>`;
  };
  const shot = (n) => `<td width="50%" align="center" valign="top"><img src="./art/shot-${SHOT[n]}.svg" width="440" alt="${t.shots[n]}" /><br><sub>${t.shots[n]}</sub></td>`;
  const bld = ([ic, title, desc]) => `<td width="50%" valign="top">\n\n**${ic} ${title}**\n\n${desc}\n\n</td>`;
  return `<div align="center">

<img src="./${t.banner}" width="900" alt="${t.bannerAlt}" />

<br>

<h3>${t.h3}</h3>

<p><a href="${t.other[0]}">${t.other[1]}</a></p>

<p>
${t.pitch}
</p>

<img src="./art/${L}/open-to-work.svg" width="900" alt="${t.bandAlt}" />

<br>

${buttons(54)}
<br>

${nav}

<br><br>

<img src="./stack.svg" width="756" alt="${t.stacksAlt}" />

</div>

<div align="center"><img src="./art/divider.svg" width="900" alt="Separator" /></div>

${SP}${h("about", "about")}
<table>
<tr>
<td>

${t.about.join("\n\n")}

</td>
</tr>
</table>

${SP}${h("build", "build")}
<table>
<tr>
${bld(t.build[0])}
${bld(t.build[1])}
</tr>
<tr>
${bld(t.build[2])}
${bld(t.build[3])}
</tr>
</table>

${SP}${h("stack", "stack")}
<div align="center"><img src="./art/${L}/stack-chips.svg" width="900" alt="${t.stackAlt}" /></div>

<div align="center">
<img src="./languages-${L}.svg" width="700" alt="${t.stackLangsAlt}" />
</div>

${SP}${h("work", "work")}
<table>
<tr>
${card(t.cards[0])}
${card(t.cards[1])}
</tr>
<tr>
${card(t.cards[2])}
${card(t.cards[3])}
</tr>
</table>

<table>
<tr>
${shot(0)}
${shot(1)}
</tr>
<tr>
${shot(2)}
${shot(3)}
</tr>
</table>

<div align="center"><sub>${t.shotsNote}</sub></div>

${SP}${h("training", "training")}
<table>
<tr>
<td>

${t.training}

</td>
</tr>
</table>

${SP}${h("talk", "talk")}
<table>
<tr>
<td>

${t.talk}

${buttons(54)}
${t.list.map(([ic, l, v, u]) => `- ${ic} ${l}: [${v}](${u})`).join("\n")}

</td>
</tr>
</table>

<div align="center">
<sub>${t.foot}</sub>
</div>
`;
}
for (const t of Object.values(T)) writeFileSync(t.file, build(t));
console.log("ok");
