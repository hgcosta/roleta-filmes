# CLAUDE.md

Este arquivo dá contexto ao Claude (ou Claude Code) sobre o projeto **"Roleta do Oscar"** — um app pessoal, sem fins lucrativos, para sortear um filme vencedor do Oscar para assistir.

---

## 1. Visão geral

Um site simples em **React**, sem back-end, sem banco de dados e sem login. O usuário abre a página, aperta um botão, uma roleta gira e sorteia um filme vencedor (ou indicado) do Oscar. O app mostra informações básicas do filme e, se possível, em quais serviços de streaming ele está disponível.

Projeto **pessoal e não comercial** — não precisa de analytics, monetização, termos de uso, LGPD/GDPR, autenticação, etc.

---

## 2. Restrições técnicas (obrigatórias)

- **Somente front-end.** Apenas React (Vite + React, sem framework full-stack tipo Next.js com API routes).
- **Sem banco de dados.** Os dados dos filmes ficam num arquivo estático local (`.json` ou `.js`) dentro do próprio código-fonte.
- **Sem login/autenticação.** Nenhuma conta, sessão ou cookie de usuário.
- **Sem back-end próprio.** Não criar servidor Node, Express, etc. Se for necessário buscar streaming em tempo real, isso deve ser feito só via link externo (ex: abrir busca no JustWatch), nunca via API que exija chave secreta/servidor proxy.
- **Deploy estático.** O resultado deve poder ser publicado em Vercel, Netlify, GitHub Pages ou similar, como site 100% estático.
- **Sem dependências pesadas desnecessárias.** Preferir bibliotecas leves (ex: `framer-motion` só se for realmente usada para animação da roleta).

---

## 3. Estrutura de dados dos filmes

Arquivo `src/data/movies.json` (ou `.ts`), com uma lista de objetos. Sugestão de schema:

```json
{
  "id": "1994-forrest-gump",
  "title": "Forrest Gump",
  "year": 1994,
  "category": "Melhor Filme",
  "winner": true,
  "genre": ["Drama", "Romance"],
  "poster": "url-ou-caminho-local-do-poster",
  "synopsis": "Sinopse curta em português.",
  "streaming": [
    { "provider": "Netflix", "url": "https://www.netflix.com/..." },
    { "provider": "Prime Video", "url": "https://www.primevideo.com/..." }
  ],
  "watchSearchUrl": "https://www.justwatch.com/br/filme/forrest-gump"
}
```

Notas:
- `streaming`: como não há back-end, essa lista é **curada manualmente** e pode ficar desatualizada — é aceitável para um projeto pessoal.
- `watchSearchUrl`: link de fallback (ex: busca no JustWatch) para o usuário conferir a disponibilidade atualizada com um clique, sem precisar de API paga.
- Cobrir pelo menos "Melhor Filme" (Best Picture); indicados/outras categorias são opcionais e podem ser adicionados depois.

---

## 4. Funcionalidades

**Essenciais (MVP):**
1. Roleta visual (SVG ou CSS) com os títulos dos filmes, que gira e para em um filme aleatório.
2. Botão "Girar roleta" / "Sortear filme".
3. Ao parar, exibir um card com: pôster, título, ano, categoria/vencedor, sinopse curta e onde assistir (lista de streamings + link de busca).
4. Opção de "girar de novo" descartando o resultado atual.

**Extras (se sobrar tempo):**
- Filtros antes de girar: por década, por gênero, ou "só vencedores" vs "vencedores + indicados".
- Lista lateral/checkbox para excluir filmes já assistidos (guardado só em `localStorage`, sem back-end).
- Animação de "roleta de cassino" com aceleração/desaceleração.
- Botão de compartilhar resultado (copiar texto).

**Fora de escopo (não implementar):**
- Login, perfis de usuário, avaliações, comentários.
- Qualquer banco de dados remoto (Firebase, Supabase, etc.) — se usar `localStorage`, é só cache local do navegador, não um "banco de dados" do projeto.
- Anúncios ou monetização.

---

## 5. Design/UX

- Visual simples, tema "cinema/Oscar": dourado + preto, tipografia elegante.
- Mobile-first, responsivo.
- Sem necessidade de múltiplas páginas — pode ser tudo em uma única tela (single page).

---

## 6. Estrutura de pastas sugerida

```
src/
  data/
    movies.json
  components/
    Roulette.jsx
    MovieCard.jsx
    Filters.jsx
  App.jsx
  main.jsx
public/
  posters/ (opcional, se não usar URLs externas)
```

---

## 7. Convenções de código

- React funcional com hooks (`useState`, `useEffect`).
- Componentes pequenos e reutilizáveis.
- Comentários em português, já que é um projeto pessoal.
- Sem TypeScript é aceitável (mas pode usar se preferir tipagem).

---

## 8. Fonte dos dados do Oscar

Ao popular `movies.json`, usar como referência a lista pública de vencedores de "Melhor Filme" do Oscar (Wikipedia / oscars.org). Os dados de streaming devem ser tratados como aproximados e o link de busca (JustWatch ou similar) serve como fonte de verdade atualizada.
