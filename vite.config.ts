import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import type { Plugin } from 'vite'
import { readFileSync } from 'node:fs'

type SitemapProduct = { slug: string; updatedAt?: string }

// Lista local (src/data/products.ts), usada quando o Supabase não responde.
const readLocalSlugs = (): SitemapProduct[] => {
  try {
    const source = readFileSync(new URL('./src/data/products.ts', import.meta.url), 'utf8')
    return [...source.matchAll(/slug:\s*["']([^"']+)["']/g)].map((match) => ({ slug: match[1] }))
  } catch {
    return []
  }
}

// Páginas fixas do site (as de produto entram automaticamente).
const STATIC_ROUTES = ['/', '/produtos', '/servicos', '/sobre', '/contato', '/politicas']

// Endereço público do site, usado no card do WhatsApp, no sitemap e no robots.txt.
// Ordem: VITE_SITE_URL (.env) → domínio da Vercel → domínio da Netlify → localhost.
const resolveSiteUrl = (env: Record<string, string>): string => {
  const url =
    env.VITE_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
    process.env.URL ||
    'http://localhost:5173'
  return url.replace(/\/+$/, '')
}

// Lista os produtos ativos direto do Supabase; sem banco configurado, usa a lista local.
const fetchProductSlugs = async (env: Record<string, string>): Promise<SitemapProduct[]> => {
  const url = env.VITE_SUPABASE_URL
  const key = env.VITE_SUPABASE_ANON_KEY

  if (!url || !key) {
    return readLocalSlugs()
  }

  try {
    const response = await fetch(`${url}/rest/v1/products?select=slug,updated_at&is_active=eq.true`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
    })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    const rows = (await response.json()) as { slug: string; updated_at: string }[]
    return rows.map(({ slug, updated_at }) => ({ slug, updatedAt: updated_at.slice(0, 10) }))
  } catch (error) {
    console.warn('[seo] Não foi possível ler os produtos do Supabase para o sitemap:', error)
    return readLocalSlugs()
  }
}

const seoPlugin = (siteUrl: string, env: Record<string, string>): Plugin => ({
  name: 'cncdrive-seo',

  // Troca __SITE_URL__ no index.html pelo endereço real.
  transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', siteUrl),

  // Na publicação, gera robots.txt e sitemap.xml dentro de dist/.
  async generateBundle() {
    this.emitFile({
      type: 'asset',
      fileName: 'robots.txt',
      source: `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /carrinho\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
    })

    const productRoutes = await fetchProductSlugs(env)
    const entries: { loc: string; lastmod?: string }[] = [
      ...STATIC_ROUTES.map((path) => ({ loc: `${siteUrl}${path === '/' ? '/' : path}` })),
      ...productRoutes.map(({ slug, updatedAt }) => ({ loc: `${siteUrl}/produtos/${slug}`, lastmod: updatedAt })),
    ]

    const xml = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...entries.map(({ loc, lastmod }) =>
        `  <url><loc>${loc}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`
      ),
      '</urlset>',
      '',
    ].join('\n')

    this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: xml })
  },
})

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const siteUrl = resolveSiteUrl(env)

  return {
    plugins: [react(), seoPlugin(siteUrl, env)],
    build: {
      rolldownOptions: {
        output: {
          // Separa as bibliotecas em arquivos próprios: o navegador guarda em cache
          // e, a cada atualização do site, só baixa de novo o código da loja.
          codeSplitting: {
            groups: [
              { name: "react", test: /node_modules[\\/](react|react-dom|react-router|scheduler)[\\/]/ },
              { name: "supabase", test: /node_modules[\\/]@supabase[\\/]/ },
              { name: "ui", test: /node_modules[\\/](styled-components|lucide-react|@emotion|stylis)[\\/]/ },
            ],
          },
        },
      },
    },
  }
})
