# A Roleta do Oscar 🎬🏆

Projeto pessoal e sem fins lucrativos: gire a roleta e descubra qual filme vencedor do Oscar de Melhor Filme você vai assistir hoje.

100% front-end — React + Vite, sem back-end, sem banco de dados, sem login. Os filmes ficam em [`src/data/movies.json`](src/data/movies.json).

## Rodando localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:5173`.

## Build de produção

```bash
npm run build
```

Gera a pasta `dist/` pronta para deploy estático. Para conferir localmente antes de publicar:

```bash
npm run preview
```

## Deploy

Publique a pasta `dist/` (ou o repositório, com build automático) em qualquer host estático:

- **Vercel**: importe o repositório e use o preset "Vite" (build `npm run build`, output `dist`).
- **Netlify**: `npm run build` como build command, `dist` como publish directory.
- **GitHub Pages**: publique o conteúdo de `dist/` na branch `gh-pages` (ex: via `gh-pages` CLI ou GitHub Actions).

## Estrutura

```
src/
  data/movies.json     — dataset dos filmes (curado manualmente)
  components/
    Roulette.jsx        — roleta giratória
    MovieCard.jsx        — card de resultado (estilo ingresso)
    Filters.jsx           — filtros por década/gênero
  App.jsx                  — estado e composição da página
```
