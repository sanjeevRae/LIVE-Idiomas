# LIVE Idiomas — page map onto FMI clone structure

Text-only phase. Images stay as clone placeholders / later phase. Source content: `live-idiomas-content.md`.
Keep LIVE logo and blue/orange colours (colour/logo swap is a later visual pass; text mapping below is independent of it).
Meena's homepage spec is the authority for homepage section order.

## Global (every page)

| Clone element | LIVE content |
|---|---|
| Header logo | LIVE Idiomas logo (later image phase; text lockup until then) |
| Header nav | Home · Cursos · Sobre nós · Contato (their current nav) |
| Header right | PT \| EN toggle (new, per spec; EN = automatic translation plugin later) + CTA "Agende uma aula experimental" → WhatsApp https://wa.me/5561983113011 |
| Mega-menu (clone hover) | Under Cursos: LIVE Regular, LIVE Custom, LIVE Fluent, Português, LIVE Experience. Under Sobre nós: Sobre, Blog. Keep simple, 2 columns max, not FMI's 4-column defence menu |
| Search overlay | Keep clone search UI, placeholder text in Portuguese "Buscar cursos, artigos..." (functional search later or remove — decide with Meena) |
| Chatbot bubble | New per spec, bottom-right both views, above mobile sticky bar, restyled to LIVE blue/orange later |
| Mobile sticky bar | WhatsApp + "Aula experimental" (per earlier spec) |
| Footer CTA band | "Pronto para começar?" style headline from their copy + WhatsApp button + email |
| Footer columns | Cursos (4 courses + LIVE Experience) · Links úteis (Home, Cursos, Sobre nós, Contato, Blog) · Contato (WhatsApp 61 9 8311.3011, contato@liveidiomas.com.br, address) · Acompanhe (Instagram @liveidiomas). Fix their duplicate footer blocks and the 404 /sobre-nos/ link, update copyright year |
| Address decision needed | Footer shows São José dos Pinhais PR address, story says founded Brasília, WhatsApp DDD 61, school 100% online. Confirm with client before publishing any address |

## Homepage `/` (clone `app/page.tsx`)

Clone sections today: hero → materials accordion panel → Industry dark panel → Innovation panel → footer CTA.
Map to Meena's spec order:

| # | Spec section | Clone section reused | LIVE text (source) |
|---|---|---|---|
| 1 | Header + PT/EN toggle | Clone header/mega-menu | Nav above |
| 2 | Hero, headline + 2 buttons | Clone full-viewport hero | H1 "Use o inglês para ampliar sua presença no mundo" + sub "Na LIVE Idiomas, você desenvolve inglês para agir, se conectar e conquistar oportunidades, não apenas para estudar." Buttons: "Agende uma aula experimental" (WhatsApp) / "Ver cursos" (anchor to courses). Note: trial class is not offered on current site — wording is Meena's spec, confirm offer with client |
| 3 | Trust bar | New hairline stats row in clone style (About stats band pattern) | Desde 2016 (Brasília) · Português para embaixadas desde 2018 (Mianmar, Vietnã, Filipinas, Camboja) · Aulas online ao vivo · Turmas reduzidas. No invented numbers |
| 4 | "Qual é o seu objetivo?" one card per course | Clone materials accordion (left list / right detail) OR numbered rows; objective-first labels | 01 Quero consistência em grupo → LIVE Regular (online ao vivo, Google Meet, 1x2h ou 2x1h/semana). 02 Quero aulas só para mim → LIVE Custom (particulares, objetivos específicos). 03 Quero destravar a conversação → LIVE Fluent (conversas guiadas, confiança com nativos). 04 I need Portuguese for life in Brazil → Português para Estrangeiros (private 1:1, immersion). Card text from homepage course blocks; detail panel = 3 benefit lines from each course page |
| 5 | How it works, 3 steps | Clone Innovation 3 text blocks | Step text must be built only from site claims: 1 Conversação desde a primeira aula (imersão controlada) 2 Aulas ao vivo com acompanhamento personalizado 3 Consistência até o próximo nível de fluência. No placement-test step (NOT FOUND on site) unless client confirms |
| 6 | Teachers | Clone About locations text cards pattern | Only Mich and Thaís are named (in testimonials). Show as text cards "Professora Mich" / "Professora Thaís" with placeholder photo/bio marked, or hold section until client sends teacher profiles. Do not invent bios |
| 7 | Real testimonials | Clone timeline/row pattern or quiet cards | 12 real testimonials from homepage, shortened only if marked. Lead with Francisco Alisson (congress poster, Midway), Sara (Mich), Simone (one-line), Isabelle (Thaís). Name + Aluno/Aluna as on site, fix "Lucas / Aluna" label |
| 8 | LIVE Experience banner (recommended addition, strong free offer) | Clone dark Industry panel, one dark section | "LIVE Experience — o grupo gratuito de inglês" + benefits list + "Entrar no LIVE Experience" → chat.whatsapp.com invite. This uses the clone's one dark panel well |
| 9 | Short FAQ + WhatsApp | Clone accordion rows | Their 5 FAQ Q&A, answers shortened from repeated blocks. WhatsApp button under FAQ |
| 10 | Blog teaser (optional, they have it on homepage) | Clone Insights cards | Latest 3 posts with dates: Papel do Professor (8 Nov 2024), Português para Estrangeiros PT + EN (27 Nov 2025) |
| 11 | Footer CTA + footer | Clone footer | Global footer above |

Methodology five pillars (interação real, relevância, segurança emocional, consciência linguística, consistência)
fit as a quiet numbered row inside section 5 or as the accordion detail benefits. Do not repeat
Metodologia/Personalização/Diferenciado/Excelência as four sections — that duplication is the current site's main weakness.

## Inner pages

| LIVE page | New route (keep their slugs) | Clone template | Content notes |
|---|---|---|---|
| Cursos listing | `/cursos` | Material Technologies numbered listing 01–04 (+ LIVE Experience as 05) | Course cards text from /cursos/, plus their "aulas LIVE" 4-paragraph methodology text as intro, FAQ at bottom |
| LIVE Regular | `/live-regular` | Material detail (gradient hero, intro, details grid, applications, advantages split, CTA) | 3 paragraphs from page; details grid: formato grupo online ao vivo, Google Meet, 1x2h ou 2x1h/semana; price/schedule = NOT FOUND, leave out or "consultar no WhatsApp" |
| LIVE Custom | `/live-custom` | Material detail | 3 paragraphs; details: particulares 1:1, imersão completa, conteúdo adaptado |
| LIVE Fluent | `/live-fluent` | Material detail | 3 paragraphs; details: conversas guiadas, temas do aluno, professor experiente. Note prerequisite: já possui conhecimento no idioma |
| Português | `/live-portugues` | Material detail, English copy | 4 English paragraphs from page. This page stays English even in PT mode; PT/EN toggle note |
| LIVE Experience | `/live-experience` | Industry/landing panel template | Headline, sub, 6 benefits, WhatsApp group CTA. Keep as standalone landing, minimal header/footer like current |
| Sobre | `/sobre` | About template (stats band, timeline, locations→teachers/values) | Founded 2016 Brasília, 2018 embassies, methodology. Timeline only has 2 real dates (2016, 2018) — do not invent more. Stats band = trust bar items. Testimonials can live here too or homepage only |
| Contato | `/contato` | Contact template | 100% online note, WhatsApp primary, email, Instagram, address (pending confirmation). Clone form layout only if Meena wants a form; current site has no form |
| Blog listing | `/blog` (new, they lack one) | Insights listing + filter | 5 posts, author Alexandre. Filter by category only if categories confirmed; otherwise simple list |
| Blog posts x5 | Keep existing slugs | Insight article template | Full text in content file. PT/EN Portuguese-course posts are a pair, cross-link them |
| Author archive | `/author/alexandre` → redirect to /blog or keep | Insights listing | Acts as blog listing today |
| /home/ duplicate | Redirect to `/` | — | Fix duplication |
| /sobre-nos/ 404 | Redirect to `/sobre` | — | Fix broken footer link |
| Legal pages | NOT FOUND on current site | Terms/Privacy clone templates exist | Need client text before publishing; do not invent legal copy |

## Clone pages with no LIVE equivalent (remove or repurpose)

- `/industry-applications/*`, `/testing-services/*`, `/center-of-excellence`, `/zsandbox-page`,
  `/about/careers`: no LIVE content. Remove routes in text phase, or repurpose Industry dark
  panel pattern only on homepage (LIVE Experience). Do not leave FMI text anywhere.
- `/insights` + `/insight/*`: repurpose as Blog (above), rename routes to /blog + post slugs.
- `/material-technologies/*`: repurpose as Cursos + course details (above), rename routes to their slugs.

## Decisions needed from Meena / client before text swap

1. Trial class offer: spec button says "Agende uma aula experimental" but site never offers one. Confirm it exists.
2. Address to show: São José dos Pinhais PR vs Brasília vs none (100% online).
3. Teacher profiles: send names, photos, bios, or hold teachers section.
4. Prices/schedules/levels/class size: publish or keep WhatsApp-only.
5. Blog route name /blog and whether to keep author page.
6. Search overlay: keep, make functional, or remove.
