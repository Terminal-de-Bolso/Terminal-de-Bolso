# Pacote de Melhorias — Terminal de Bolso

Este pacote contém os arquivos atualizados prontos para aplicar no repositório:
`https://github.com/Terminal-de-Bolso/Terminal-de-Bolso`

## O que foi melhorado

1. **SEO e prévia em redes sociais** (`_layouts/default.html`, `_config.yml`)
   - Meta tags `og:*`, `twitter:card`, `canonical` e dados estruturados JSON-LD (`BlogPosting` e `WebSite`).
   - `meta description` específica por página.
2. **Feed RSS/Atom** (`_config.yml`, `Gemfile`, `_layouts/default.html`)
   - Plugin `jekyll-feed` ativado para gerar `/Terminal-de-Bolso/feed.xml`.
3. **Busca e filtros no Arquivo** (`arquivo.html`, `assets/js/site.js`, `assets/css/style.css`)
   - Busca instantânea sem acento e filtro por categoria usando os próprios dados do Jekyll.
4. **Botão "Copiar" em todos os códigos dos posts** (`assets/js/site.js`, `assets/css/style.css`)
   - Funciona automaticamente em qualquer bloco ```bash / ```sh dos tutoriais.
5. **Tempo estimado de leitura + barra de progresso corrigida** (`_layouts/post.html`, `index.html`, `assets/js/site.js`).
6. **Cabeçalho e avatar consistentes** (`_layouts/default.html`, `_layouts/post.html`, `index.html`)
   - Ordem `Logo -> Menu -> Tema` com melhor quebra no celular.
   - Uso de `canal.jpg` no box do autor (com fallback automático `MV`).
7. **Resumos (`excerpt`) e correções nos 10 posts existentes** (`_posts/*.md`)
   - Removeu marcadores `(start_span)(end_span)` do alerta do WordPress.
   - Moveu `Resumo:` do post do YouTube para o front matter.
   - Adicionou `excerpt` em todos os posts (incluindo o de Android 25/11).
   - Ajustou expressões de pt-PT para pt-BR nos posts do Firefox 160 e ADB/F-Droid.
8. **Decap CMS aprimorado** (`admin/config.yml`)
   - Novos campos opcionais `excerpt` e `image` para os próximos posts.

## Como aplicar

### Opção A — Usando Git no terminal (recomendado)
```bash
# Extraia o conteúdo do ZIP dentro da pasta do repositório, substituindo os arquivos
unzip -o terminal-de-bolso-melhorias.zip -d ~/Terminal-de-Bolso
cd ~/Terminal-de-Bolso

git status
git diff --stat
git add .
git commit -m "Melhora SEO, feed RSS, busca no arquivo, cópia de código e resumos"
git push origin main
```

### Opção B — Direto pela interface do GitHub
- No repositório, clique em **Add file -> Upload files** e arraste os arquivos mantendo as pastas (`_layouts`, `assets`, `admin`, `_posts`).

## Dica para novos posts (URLs limpas)
Evite acentos e `ç` no nome do arquivo e nas categorias (ex.: `linux`, `seguranca`, `atualizacoes`) para não gerar URLs com `%C3%A7` ou `%C3%A1`. Os links antigos foram mantidos intactos no `_config.yml` para não quebrar páginas já indexadas no Google.
