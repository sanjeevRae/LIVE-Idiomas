# LIVE Idiomas — website redesign

Next.js redesign for LIVE Idiomas (Brazilian online language school: English for
Brazilians, Portuguese for foreigners), built on a design-system base studied
from a reference site. Content collected from liveidiomas.com.br lives in
`content/live-idiomas-content.md`; page mapping in `content/page-map.md`.

Text phase done: all pages carry LIVE content. Images are temporary
placeholders and will be replaced in the image phase (real logo file, hero
photo/video, teacher photos).

## Run

```bash
npm install
npm run build
npm run start   # http://localhost:3210
# or: npm run dev
```

## Routes

- `/` homepage · `/cursos` · `/live-regular` · `/live-custom` · `/live-fluent`
- `/live-portugues` · `/live-experience` · `/sobre` · `/contato`
- `/blog` + 5 articles under `/blog/[slug]`
- Redirects: /home, /sobre-nos, /about, /contact, /insights,
  /material-technologies, /author/alexandre

## Notes

- PT/EN toggle is design only for now; English via translation plugin later.
- Chatbot bubble links to WhatsApp until the chatbot is connected.
- `reference/` and `verification/` are local captures, excluded from git.
