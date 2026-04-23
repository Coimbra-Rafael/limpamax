# Landing Page Skill — LimpaMax / Next.js + Tailwind v4

You are working on a **Next.js 16 + Tailwind CSS v4** landing page project.

## Stack obrigatório
- **Next.js 16** com App Router (`app/` directory)
- **Tailwind CSS v4** — configuração via `@theme` em `globals.css`, sem `tailwind.config.ts`
- **TypeScript** estrito
- **React 19** — use Server Components por padrão; `"use client"` apenas quando necessário (interatividade/hooks)

## Regras de CSS / Tailwind v4
- Cores customizadas: definir em `app/globals.css` no bloco `@theme { --color-* }` → gera utilitários `bg-*`, `text-*`, `border-*`
- **Nunca usar opacity modifiers (`/XX`) em cores customizadas com valor hex** — use `rgba()` via `style={}` ou `bg-[rgba(...)]`
- Backgrounds críticos (especialmente seções escuras): usar `style={{ background: "#hex" }}` para garantir renderização
- Gradientes e `radial-gradient`: usar `style={}` ou classe arbitrária Tailwind `bg-[...]`
- `@theme inline` é para referenciar variáveis CSS existentes; `@theme` é para definir novos tokens

## Estrutura de componentes
```
app/
  globals.css   ← @theme com cores, font-family no body
  layout.tsx    ← metadata, lang="pt-BR", sem Geist
  page.tsx      ← composição de todos os componentes
components/
  Nav.tsx       ← "use client" (useState para mobile menu)
  Hero.tsx      ← Server Component
  Services.tsx  ← Server Component
  HowItWorks.tsx
  WhyUs.tsx
  Testimonials.tsx
  Cta.tsx
  Footer.tsx
  WhatsAppFloat.tsx
```

## Padrão de seção
Toda seção deve seguir este padrão:
```tsx
<section id="ancora" className="py-24 px-[5%] bg-[#cor]">
  <div className="mx-auto max-w-[1100px]">
    {/* Header centralizado */}
    <div className="mb-14 text-center">
      <span className="text-sm font-bold uppercase tracking-[1.5px] text-[#1a6fc4]">Tag</span>
      <h2 className="mt-2 mb-4 text-center text-[clamp(1.8rem,3.5vw,2.6rem)] font-black text-[#0f1c2e]">Título</h2>
      <p className="mx-auto max-w-[560px] text-center text-[1.05rem] text-slate-500">Subtítulo</p>
    </div>
    {/* Conteúdo */}
  </div>
</section>
```

## Paleta de cores
| Token          | Hex       | Uso                        |
|----------------|-----------|----------------------------|
| `#1a6fc4`      | azul      | primary, links, destaques  |
| `#1458a0`      | azul dark | hover do primary           |
| `#29c4a9`      | verde     | accent, checkmarks, badges |
| `#0f1c2e`      | navy dark | backgrounds escuros, textos|
| `#f4f7fb`      | cinza     | backgrounds alternados     |
| `#334155`      | slate     | texto padrão               |

## Nav
- Altura fixa `h-[72px]`
- `fixed top-0 left-0 right-0 z-50`
- `bg-white/95 backdrop-blur-md border-b border-slate-200`
- Logo: `text-[#1a6fc4]` com span `text-[#29c4a9]`
- Mobile: hamburguer animado com `useState`, drawer abaixo do nav

## Responsividade
- Mobile-first
- Nav links: `hidden md:flex`
- Grids: `grid-cols-1 → md:grid-cols-2 → lg:grid-cols-3` (ou 4)
- Hero stats: `flex-wrap`
- Footer: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]`

## Após cada alteração
**OBRIGATÓRIO:** Rodar `npm run build` no diretório `C:/Workspace/Lp/limpamax` e corrigir qualquer erro antes de reportar como concluído.

```bash
cd C:/Workspace/Lp/limpamax && npm run build 2>&1 | tail -30
```

Se houver erros TypeScript ou de build, corrigir imediatamente e rodar o build novamente até passar limpo.

## Padrão de qualidade
- Zero erros TypeScript (`npx tsc --noEmit`)
- Zero erros de build (`npm run build`)
- Sem `any` explícito
- Sem `console.log` esquecido
- Hover states em todos os elementos interativos
- Transições suaves `transition-*` em botões e cards
- `aria-label` em botões sem texto visível
