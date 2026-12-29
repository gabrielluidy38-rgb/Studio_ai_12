# Publicação automática na Cloudflare

O repositório contém um workflow que publica o Worker quando os arquivos em `backend/worker/` mudam.

Antes de executar:
1. Crie/acesse uma conta Cloudflare e habilite Workers.
2. No GitHub, abra Settings → Secrets and variables → Actions.
3. Cadastre os secrets `CLOUDFLARE_API_TOKEN` e `CLOUDFLARE_ACCOUNT_ID`.
4. No painel do Worker, configure os secrets `STUDIO_ACCESS_TOKEN`, `ANTHROPIC_API_KEY`, `FAL_KEY` e `TRIPO_API_KEY`.
5. Confira os identificadores de modelos em `backend/worker/wrangler.toml` conforme os modelos habilitados na conta.

Não coloque nenhum desses valores em arquivos versionados, mensagens ou no APK. A publicação só será possível depois que os secrets de Cloudflare forem configurados. A execução do workflow não cria contas nem aceita termos ou cobranças pelo usuário.
