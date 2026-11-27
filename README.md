# Areeba Aijaz — Portfolio

Next.js 15 · Tailwind CSS 4 · Framer Motion · AI chat assistant.

## Run locally

```bash
npm install
cp .env.example .env.local   # optional: add OPENAI_API_KEY for the AI chatbot
npm run dev
```

Open http://localhost:3000.

## Edit content

Everything (story, services, projects, stack, links) lives in `lib/data.ts`.
Your photo goes in `public/portrait.jpg`.

## Chatbot

`app/api/chat/route.ts` answers from the facts in `lib/data.ts`.
- With `OPENAI_API_KEY` set → uses OpenAI (`gpt-4o-mini` by default).
- Without a key → built-in keyword answers, so it never breaks.

## Deploy

Push to GitHub → import on Vercel → add `OPENAI_API_KEY` in Project Settings → Environment Variables.
