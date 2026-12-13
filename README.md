# Monica Liu, Personal Website

Minimalist personal website and blog at **[monicaliu.dev](https://monicaliu.dev)**, built with React, TypeScript, Vite, and Tailwind CSS and automatically deployed via GitHub Pages on push to `main`.

## Writing a New Blog Post

Create a Markdown file in `src/posts/` (for example `src/posts/my-first-post.md`) with frontmatter:

```markdown
---
title: My First Post on AI Inference
date: 2026-12-15
summary: Short excerpt shown on /blog.
published: true
---

Your essay goes here in standard Markdown.
```

Commit and push to `main`, and it will automatically appear at `https://monicaliu.dev/blog/my-first-post` and in the Writing section on the home page. (See `src/posts/_template.md` for a template; files prefixed with `_` or with `published: false` stay unpublished.)

## Local Development

```bash
npm install
npm run dev      # local dev server
npm run build    # typecheck + static production build to dist/
```
