# Publicação automática na Cloudflare

O repositório contém um workflow que publica o Worker quando os arquivos em `backend/worker/` mudam.

Para ativar a publicação:
1. No GitHub, abra Settings → Secrets and variables → Actions.
2. Cadastre `CLOUDFLARE_API_TOKEN` e `CLOUDFLARE_ACCOUNT_ID` como secrets do repositório.
3. No painel Cloudflare, configure no Worker os secrets `STUDIO_ACCESS_TOKEN` e `FAL_KEY`.
4. Execute novamente o workflow de publicação.

A chave fal.ai é a conexão única usada pelo backend para solicitar geração de imagem, vídeo, modelo 3D e voz. O token do Studio protege o acesso do APK ao Worker.

Não coloque nenhum desses valores em arquivos versionados, mensagens ou no APK. A publicação não cria contas, não configura os secrets por conta própria e não aceita termos ou cobranças pelo usuário. A disponibilidade dos modelos e os custos devem ser conferidos antes de gerar conteúdo.
