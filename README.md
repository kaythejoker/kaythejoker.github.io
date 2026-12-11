# kaythejoker.github.io

Portfólio de Kayky Almeida, Engenheiro de IA. Em português (`/`) e inglês (`/en/`).

- [Astro](https://astro.build), sem framework de UI. O JavaScript que roda no navegador são três scripts pequenos: a demonstração do agente, a calculadora de custo de tokens e o tema claro/escuro.
- Todo o texto está em `src/data/content.ts` (pt e en) e `src/data/projects.ts`.
- Publicado no GitHub Pages pelo workflow `.github/workflows/deploy.yml` a cada push na `main`.

```bash
npm install
npm run dev     # http://localhost:4321
npm run build   # gera dist/
```
