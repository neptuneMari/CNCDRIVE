# Como publicar o site da CNCDRIVE

O site já está pronto para ir ao ar. A hospedagem recomendada é a **Vercel**
(plano gratuito é suficiente). A Netlify também funciona, porque os arquivos de
configuração das duas já estão no projeto.

---

## Antes de publicar (checklist)

- [x] **CNPJ e razão social**: já preenchidos em `src/config/company.ts`.
- [ ] **Redes sociais**: no mesmo arquivo, troque os links de `social`
      (hoje apontam só para a página inicial do Instagram, Facebook e LinkedIn).
      Se a empresa não tiver alguma rede, deixe `""` que o ícone some.
- [ ] **Telefone e horário**: confira `phoneDisplay`, `whatsappNumber` e `businessHours`.
- [ ] **Produtos de teste**: no painel `/admin`, apague ou oculte os produtos
      de teste (por exemplo, o da marca "Putinha").

## 1. Colocar o código no GitHub

A Vercel publica a partir de um repositório do GitHub (e republica sozinha a cada mudança).

1. Crie uma conta em <https://github.com> (se ainda não tiver).
2. Crie um repositório **privado** chamado `cncdrive`.
3. Envie a pasta do projeto para ele. O arquivo `.env.local` **não** vai junto
   (está no `.gitignore`), e é assim que deve ser.

## 2. Criar o projeto na Vercel

1. Crie a conta em <https://vercel.com/signup> usando **Continue with GitHub**.
2. **Add New → Project** → escolha o repositório `cncdrive` → **Import**.
3. A Vercel reconhece o Vite sozinha (o `vercel.json` já diz tudo).
4. Abra **Environment Variables** e cadastre:

   | Nome                     | Valor                                              |
   | ------------------------ | -------------------------------------------------- |
   | `VITE_SUPABASE_URL`      | o mesmo do `.env.local`                            |
   | `VITE_SUPABASE_ANON_KEY` | a mesma chave pública (`sb_publishable_...`)       |
   | `VITE_SITE_URL`          | o endereço final, ex.: `https://www.cncdrive.com.br` |

   > ⚠️ Nunca cadastre a chave **secret / service_role** do Supabase aqui.

5. Clique em **Deploy**. Em cerca de 1 minuto o site fica no ar num endereço
   `cncdrive.vercel.app`.

> Enquanto não houver domínio próprio, pode deixar `VITE_SITE_URL` vazio: a
> Vercel informa o endereço sozinha.

## 3. Ligar o domínio (ex.: cncdrive.com.br)

1. Registre o domínio em <https://registro.br> (se ainda não tiver).
2. Na Vercel: **Settings → Domains → Add** → digite o domínio.
3. A Vercel mostra os registros de DNS a criar. Copie para o Registro.br
   (em **DNS → Editar zona**). Pode levar algumas horas para valer.
4. Atualize `VITE_SITE_URL` com o domínio e clique em **Redeploy**.

## 4. Depois de publicado

- **Supabase**: em **Authentication → URL Configuration**, coloque o
  endereço do site em **Site URL**.
- **Google**: cadastre o site no [Google Search Console](https://search.google.com/search-console)
  e envie o endereço `https://seudominio.com.br/sitemap.xml`.
- **Google Meu Negócio**: crie o perfil da empresa com o mesmo endereço,
  telefone e link do site. Ajuda muito na busca local.
- **Teste o card do WhatsApp**: mande o link do site para você mesmo. Deve
  aparecer a imagem com o logo. Se aparecer sem imagem, teste em
  <https://developers.facebook.com/tools/debug/> e clique em **Scrape Again**.

## O que acontece sozinho a cada publicação

- `sitemap.xml` é gerado com todas as páginas e **todos os produtos visíveis**
  cadastrados no painel.
- `robots.txt` libera o site para o Google e bloqueia `/admin` e `/carrinho`.
- O card de compartilhamento (WhatsApp, Facebook, LinkedIn) usa
  `public/og-cncdrive.jpg`.
- O painel `/admin` fica num arquivo separado: quem só visita a loja não baixa esse código.

> Produto novo cadastrado no painel aparece no site **na hora**, sem publicar
> de novo. Só o `sitemap.xml` é atualizado na próxima publicação. Na Vercel dá
> para clicar em **Redeploy** de vez em quando, ou deixar acontecer na próxima mudança.
