# Painel de produtos (Supabase) — como ativar

O site lê os produtos de um banco de dados no **Supabase**. Quem cuida da loja
cadastra tudo pelo painel em **`/admin`**, sem mexer no código.

Enquanto o Supabase não estiver configurado, o site continua funcionando com os
produtos de `src/data/products.ts` e o painel mostra "Painel ainda não ativado".

---

## 1. Criar o projeto (uma vez só)

1. Crie a conta em <https://supabase.com/dashboard/sign-up>.
2. **New project** → nome `cncdrive`, região **South America (São Paulo)**.
   Guarde a senha do banco num lugar seguro.

## 2. Criar as tabelas

1. No projeto, abra **SQL Editor** → **New query**.
2. Cole todo o conteúdo de [`supabase/schema.sql`](supabase/schema.sql) e clique em **Run**.

Isso cria a tabela de produtos, as regras de segurança, a pasta de fotos e
já importa os 8 produtos que estavam no site.

## 3. Conectar o site

1. Em **Project Settings → API**, copie:
   - **Project URL**
   - a chave **anon / publishable** (a pública)
2. Na pasta do projeto, copie `.env.example` para **`.env.local`** e preencha:

   ```
   VITE_SUPABASE_URL=https://xxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=a-chave-publica
   ```

3. Reinicie o site (`npm run dev`).

> ⚠️ Nunca use a chave **service_role / secret** no site. A chave pública é
> segura porque as regras do `schema.sql` só deixam administradores alterarem dados.

## 4. Criar o login de quem vai cadastrar

1. **Authentication → Users → Add user → Create new user**: e-mail e senha
   da pessoa (marque *Auto Confirm User*).
2. No **SQL Editor**, rode (trocando o e-mail):

   ```sql
   insert into public.admins (user_id)
   select id from auth.users where email = 'email-da-pessoa@exemplo.com'
   on conflict do nothing;
   ```

3. Recomendado: em **Authentication → Sign In / Providers**, desative
   **Allow new users to sign up**, para ninguém criar conta sozinho.

Repita o passo 4 para cada pessoa que vai cadastrar produtos.

## 5. Usar o painel

Acesse `http://localhost:5174/admin` (ou `seusite.com.br/admin` depois de publicado):

- **Novo produto**: nome, código, marca, categoria, estado, preço ou
  "sob consulta", desconto no PIX, parcelas e descrição.
- **Foto**: escolher do computador ou tirar na hora pelo celular. A foto é
  reduzida automaticamente antes de enviar.
- **Prévia**: mostra como o card vai aparecer na loja enquanto você preenche.
- **Vitrine**: escolha se aparece em "Destaques" ou "Novidades" na página inicial.
- **Ocultar** (ícone de olho): esconde do site sem apagar, por exemplo quando a peça foi vendida.
- **Apagar**: remove de vez, junto com a foto.

## Ao publicar o site

Veja o passo a passo completo em [`PUBLICAR.md`](PUBLICAR.md). Resumo: cadastre
`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` e `VITE_SITE_URL` no painel da
hospedagem. O redirecionamento das rotas para o `index.html` já está configurado
(`vercel.json` e `public/_redirects`).
