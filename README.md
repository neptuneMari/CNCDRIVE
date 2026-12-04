# CNCDRIVE — loja de peças e serviços para máquinas CNC

Site de vendas da CNCDRIVE (Saltinho/SP): catálogo de peças CNC com filtros,
carrinho com finalização pelo WhatsApp, páginas de serviços e da empresa, e um
painel `/admin` para a equipe cadastrar os produtos.

Feito com **React 19 + TypeScript + Vite + Styled Components + React Router**,
com os produtos guardados no **Supabase**.

## Como rodar

```bash
npm install
cp .env.example .env.local   # e preencha com os dados do Supabase
npm run dev      # ambiente de desenvolvimento
npm run build    # gera a versão de produção em /dist
npm run lint     # verifica o código
npm test         # roda os testes (Vitest)
```

Sem o `.env.local` o site continua funcionando com os produtos de exemplo de
`src/data/products.ts`, mas o painel `/admin` fica desativado.

> O `.env.local` nunca vai para o GitHub. Nele só entra a chave **pública**
> (anon/publishable) do Supabase — nunca a `service_role`/secret.

## Documentação

| Arquivo        | Para quê                                                    |
| -------------- | ----------------------------------------------------------- |
| `SUPABASE.md`  | Criar o banco, rodar os scripts SQL e ativar o painel admin |
| `PUBLICAR.md`  | Checklist e passo a passo para colocar o site no ar         |
| `supabase/`    | Scripts SQL (`schema.sql` e as atualizações)                |

## Páginas

| Rota                    | Página                                                   |
| ----------------------- | -------------------------------------------------------- |
| `/`                     | Início: últimas peças, marcas, categorias, serviços      |
| `/produtos`             | Catálogo com busca, filtros (na URL), ordenação e lista  |
| `/produtos/:slug`       | Detalhe do produto                                       |
| `/carrinho`             | Carrinho e finalização pelo WhatsApp                     |
| `/servicos`             | Serviços, retrofit, marcas e equipamentos atendidos      |
| `/sobre`                | História da empresa, situações atendidas, valores        |
| `/contato`              | Formulário que abre o WhatsApp                           |
| `/politicas`            | Garantia, trocas, envio, pagamento e privacidade         |
| `/admin`                | Painel da equipe: produtos e avisos (precisa de login)   |
| qualquer outra          | Página 404                                               |

Os filtros do catálogo ficam na URL, então dá para mandar um link já filtrado:
`/produtos?marca=Fanuc&categoria=Drives&so=em-estoque&ordem=menor-preco`.

## Estrutura

```
src/
├── App.tsx                 # Provedores + rotas (o /admin carrega sob demanda)
├── main.tsx                # Ponto de entrada
├── config/company.ts       # Nome, CNPJ, telefone, endereço, horário, redes sociais
├── lib/supabase.ts         # Cliente do Supabase (lê o .env.local)
├── services/               # Acesso ao banco: produtos e avisos
├── contexts/               # Estado global: produtos, carrinho, login, localizador de peças
├── hooks/                  # useProducts, useCart, useProductFilters, useAuth...
├── data/
│   ├── content.ts          # Textos fixos (benefícios, serviços, valores, glossário)
│   ├── conditions.ts       # Estados da peça (novo, seminovo, usado, reparado, em teste)
│   ├── manufacturers.ts    # Marcas atendidas e seus equipamentos
│   ├── policies.ts         # Textos das políticas
│   └── products.ts         # Produtos de exemplo (usados só sem Supabase)
├── utils/                  # Funções puras: filtros, preço, estoque, WhatsApp, SEO
├── types/index.ts          # Tipos (Product, Manufacturer, CartItem...)
├── styles/                 # Tema (cores, medidas) e estilos globais
├── components/
│   ├── ui/                 # Peças genéricas: Button, Container, Section...
│   ├── layout/             # Header (busca + menu de categorias), Footer, BenefitBar
│   ├── product/            # ProductCard, ProductListItem, ProductGrid, ProductImage...
│   ├── cart/               # CartDrawer (carrinho lateral)
│   └── shared/             # BrandTiles, ManufacturerCard, PartFinder, PageMeta...
└── pages/                  # Uma pasta por página (index.tsx + styles.ts)
    └── admin/              # Painel da equipe
```

## Tarefas comuns

- **Cadastrar ou editar produto:** pelo painel `/admin` (sem preço = "Sob consulta").
- **Estado da peça e "fora de linha":** no formulário do produto, no painel.
- **Trocar telefone, endereço, horário ou redes:** `src/config/company.ts`.
- **Trocar cores:** `src/styles/theme.ts`.
- **Textos das políticas:** `src/data/policies.ts` (revisar com a empresa antes de publicar).
- **Título/descrição no Google:** cada página usa `<PageMeta />`; produtos também geram
  dados estruturados (`<JsonLd />`).
