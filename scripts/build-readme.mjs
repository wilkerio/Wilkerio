// Monta README.md (EN) e README.pt-BR.md (PT) a partir da MESMA estrutura.
// Uso: node scripts/build-readme.mjs   (imagens vem de art/, geradas por generate-section-art.mjs)
import { writeFileSync } from "node:fs";

const WA = "https://wa.me/5561992495005", MAIL = "mailto:contato@wilkerdigital.com.br";
const LI = "https://www.linkedin.com/in/wilkerjunio", SITE = "https://wilkerdigital.com.br";
const CV = "https://wilkerdigital.com.br/assets/curriculo-wilker-junio.pdf";
const WORKANA = "https://www.workana.com/freelancer/2544f3280e4cff66b6f68d4bec4a2b88";
const REPOS = { warhex: "https://github.com/wilkerio/Warhex.io", recorte: "https://github.com/wilkerio/meurecorter", crm: SITE };

const T = {
  en: {
    file: "README.md", dir: "en", other: ["./README.pt-BR.md", "Versão em português"],
    banner: "banner.webp", bannerAlt: "Wilker Júnio, Full Stack Developer",
    pitch: "I turn business processes into software people actually use:<br>CRMs, web systems, API integrations and AI automation.",
    h: ["About", "What I do", "Selected work", "Contact"],
    about: "Full Stack developer in **Brasília, Brazil**, building software since **2020** and founder of **[Wilker Soluções Digitais](https://wilkerdigital.com.br)**. I start from the client's process, not the tool: map the rules, cut what doesn't add value and ship something simple to operate and grow, from the interface to the API, database, integrations and the server it runs on.",
    training: "Training: six in-person certificates from Escola SAGA in digital painting, image compositing, VFX/motion graphics and video editing, which is where the interface eye in my work comes from.",
    servicesAlt: "Business systems, integrations and automation, applied AI and web",
    stackAlt: "Front end: TypeScript, JavaScript, React, Vite, Tailwind CSS. Back end: Node.js, Python, Go, REST APIs. Data: PostgreSQL, Supabase, SQLite. Infra: Docker, nginx, Linux, GitHub Actions. Security: authentication, row-level security, OWASP practices, LGPD.",
    shotsNote: "Client and portfolio projects. More at <a href=\"https://wilkerdigital.com.br\">wilkerdigital.com.br</a>.",
    talk: "Open to a full-time **Full Stack Developer** role on a remote team (employee or contractor). I also take on projects through Wilker Soluções Digitais.",
    btn: ["WhatsApp", "Email", "LinkedIn", "Website", "Resume"],
    workana: "Client reviews on Workana →",
    foot: "Wilker Soluções Digitais · Brasília, Brazil",
    numbersAlt: "Since 2020 building software · 61 projects delivered on Workana · 4.67/5 average rating · Remote",
  },
  pt: {
    file: "README.pt-BR.md", dir: "pt-BR", other: ["./README.md", "English version"],
    banner: "banner-pt-BR.webp", bannerAlt: "Wilker Júnio, Desenvolvedor Full Stack",
    pitch: "Transformo processos de negócio em software que as pessoas usam de verdade:<br>CRMs, sistemas web, integrações de API e automação com IA.",
    h: ["Sobre", "O que eu faço", "Projetos", "Contato"],
    about: "Desenvolvedor Full Stack em **Brasília/DF**, trabalhando com software desde **2020** e fundador da **[Wilker Soluções Digitais](https://wilkerdigital.com.br)**. Começo pelo processo do cliente, não pela ferramenta: entendo as regras, corto o que não agrega e entrego algo simples de operar e crescer, da interface à API, ao banco de dados, às integrações e ao servidor onde tudo roda.",
    training: "Formação: seis certificados presenciais da Escola SAGA em pintura digital, composição de imagens, efeitos visuais/motion e edição de vídeo, de onde vem o olhar de interface no meu trabalho.",
    servicesAlt: "Sistemas de negócio, integrações e automação, IA aplicada e web",
    stackAlt: "Front-end: TypeScript, JavaScript, React, Vite, Tailwind CSS. Back-end: Node.js, Python, Go, APIs REST. Dados: PostgreSQL, Supabase, SQLite. Infra: Docker, nginx, Linux, GitHub Actions. Segurança: autenticação, permissões (RLS), boas práticas OWASP, LGPD.",
    shotsNote: "Projetos de clientes e de portfólio. Mais em <a href=\"https://wilkerdigital.com.br\">wilkerdigital.com.br</a>.",
    talk: "Aberto a uma vaga fixa como **Desenvolvedor Full Stack** em time remoto (CLT ou PJ). Também atendo projetos pela Wilker Soluções Digitais.",
    btn: ["WhatsApp", "E-mail", "LinkedIn", "Site", "Currículo"],
    workana: "Avaliações dos clientes na Workana →",
    foot: "Wilker Soluções Digitais · Brasília/DF",
    numbersAlt: "Desde 2020 desenvolvendo software · 61 projetos entregues na Workana · nota média 4,67 de 5 · remoto",
  },
};
const SHOT = ["crm-yampi", "whatsapp-ia", "sistema-cacambas", "sistema-clinicas"];
const BTN = [["whatsapp", WA], ["email", MAIL], ["linkedin", LI], ["site", SITE], ["cv", CV]];

function build(t) {
  const L = t.dir;
  const h = (k, i) => `<a id="${k}"></a>\n<p><img src="./art/${L}/h-${k}.svg" width="900" alt="${t.h[i]}" /></p>`;
  const buttons = `<p>\n${BTN.map(([k, u], n) => `<a href="${u}"><img src="./art/${L}/btn-${k}.svg" height="34" alt="${t.btn[n]}" /></a>`).join("\n")}\n</p>`;
  const card = (k) => `<a href="${REPOS[k]}"><img src="./art/${L}/card-${k}.svg" width="32%" alt="${k}" /></a>`;
  const shot = (n) => `<img src="./art/${L}/shot-${SHOT[n]}.svg" width="49%" alt="" />`;
  return `<div align="center">

<img src="./${t.banner}" width="900" alt="${t.bannerAlt}" />

<p>${t.pitch}</p>

${buttons}

<p><img src="./art/${L}/numbers.svg" width="900" alt="${t.numbersAlt}" /></p>

<sub><a href="${t.other[0]}">${t.other[1]}</a></sub>

</div>

<br>

${h("about", 0)}

${t.about}

<sub>${t.training}</sub>

<br>

${h("build", 1)}

<p align="center"><img src="./art/${L}/services.svg" width="900" alt="${t.servicesAlt}" /></p>
<p align="center"><img src="./art/${L}/stack-chips.svg" width="900" alt="${t.stackAlt}" /></p>

<br>

${h("work", 2)}

<p align="center">
${["warhex", "recorte", "crm"].map(card).join("\n")}
</p>
<p align="center">
${shot(0)}
${shot(1)}
<br>
${shot(2)}
${shot(3)}
</p>
<p align="center"><sub>${t.shotsNote}</sub></p>

<br>

${h("talk", 3)}

${t.talk}

<div align="center">

${buttons}

<sub><a href="${WORKANA}">${t.workana}</a></sub>

<br><br>

<img src="./art/divider.svg" width="900" alt="" />

<sub>${t.foot}</sub>

</div>
`;
}
for (const t of Object.values(T)) writeFileSync(t.file, build(t));
console.log("ok");
