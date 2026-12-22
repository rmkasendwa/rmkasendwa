<div align="center">

# 👋 Hi, I'm Ronald M. Kasendwa

### Product Engineer

Building products, not just software.

[🌐 Website](https://rmkasendwa.com/) • [💼 LinkedIn](https://www.linkedin.com/in/rmkasendwa/) • [🐙 GitHub](https://github.com/rmkasendwa)

<br />

<p>
I turn ideas into products through software engineering, cloud infrastructure,
developer experience, and AI.
</p>

<p>
From frontend experiences and backend systems to cloud architecture and deployment,
I enjoy building products that are fast, scalable, and enjoyable to use.
</p>

</div>

---

## 🚀 What I Do

- Build web and mobile applications
- Design scalable backend systems and APIs
- Create cloud-native infrastructure
- Improve developer experience through tooling and automation
- Turn ideas into production-ready products

---

<div align="center">

### Principles

Simplicity • Maintainability • Automation • Continuous Improvement

</div>

## Portfolio development

Use Node.js 22.9 or newer. Install the locked dependencies with `npm ci`, then run
`npm run dev`. Use `npm run build` followed by `npm start` for production testing.

### Environment setup

The site runs without credentials. To change the port or enable integrations, run
`cp -n .env.example .env` from the repository root. This preserves an existing `.env`.
If you already have one, copy any missing entries from [the example](.env.example).
Restart the server after editing the file.

- `PORT` defaults to `3000` for local development and Docker Compose.
- Contact delivery requires `RESEND_API_KEY`, a sender address in `CONTACT_FROM_EMAIL`
  and the recipient inbox in `CONTACT_TO_EMAIL`. Without all three, the contact endpoint
  returns HTTP 503 for valid submissions.
- `GITHUB_ACTIVITY_TOKEN` enables the GitHub activity section. Leave it blank to hide
  the section and skip the request.

Keep real credentials in the ignored `.env` file or your hosting provider’s server
environment. Only commit placeholders to `.env.example`.

### Validation commands

| Command                               | Purpose                                                       |
| ------------------------------------- | ------------------------------------------------------------- |
| `npm run format`                      | Apply Prettier to tracked source formats                      |
| `npm run format:check`                | Check formatting without writing files                        |
| `npm run typecheck` or `npm run lint` | Check TypeScript without emitting output                      |
| `npm run i18n:check`                  | Compare all locale keys, values and placeholders with English |
| `npm test`                            | Run the catalog checks and language behavior tests            |
| `npm run build`                       | Produce the Next.js production build                          |

After building, run `npm run test:browser` with Google Chrome installed and port 4217
available. Playwright starts and stops the local production server. The tests cover
server language negotiation, stored preferences, device language changes and the
mobile drawer. They stub the optional GitHub activity response and require no tokens.

Pull requests and pushes to main run formatting, type checks, unit tests, the
production build and the Chrome tests.

### Where to make changes

- Compose the homepage in `app/reference-home.tsx`. Section views live in
  `components/sections`, shared navigation in `components`, hooks in `hooks`
  and editorial data in `content`. Existing AI, product and activity views live in `app`.
- Keep the import sequence in `app/reference.css` intact when editing `app/styles`.
  Later files include responsive and theme overrides that depend on earlier rules.
- Add UI copy to the relevant TypeScript module in `i18n/messages/en` and mirror
  the keys and placeholders in every locale. Use `useTranslation()` in client views
  or `translator((await requestLanguage()).initialLocale)` on the server.
  Use `t('projects.image', { name })` for interpolation. Keep JSX markup in the view.
- For a new language, register its code in `i18n/config.ts`, add a matching catalog
  in `i18n/messages`, register it in `i18n/translate.ts` and add its display name and flag.
- The server reads the `portfolio-language` cookie before Accept-Language. The client
  restores a legacy localStorage choice when the cookie is absent. Automatic mode
  clears both stores and follows the browser's ordered languages. English is the fallback.
