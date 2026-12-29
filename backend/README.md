# Studio 12 AI — backend de integrações

Este backend Cloudflare Worker mantém as chaves dos provedores fora do APK.

## Integrações previstas
- Claude API: roteiro, planejamento e prompts de cenas.
- fal.ai: geração de imagens e clipes de vídeo.
- Tripo API: modelos 3D a partir de texto.

## Segredos necessários no Cloudflare
Configure como Worker secrets (nunca no app Android, GitHub ou chat):
- `STUDIO_ACCESS_TOKEN`: token privado aleatório usado pelo aplicativo.
- `ANTHROPIC_API_KEY`: chave da API Anthropic.
- `FAL_KEY`: chave da API fal.ai.
- `TRIPO_API_KEY`: chave da API Tripo.

As variáveis de modelo estão em `worker/wrangler.toml` e podem ser ajustadas conforme os modelos disponíveis na conta e seus custos.

## Rotas
- `GET /health`: mostra quais integrações possuem segredo configurado (não revela valores).
- `POST /v1/plan`: cria plano de cenas com Claude.
- `POST /v1/image`: envia prompt para o modelo de imagem fal.ai.
- `POST /v1/video`: envia prompt e, opcionalmente, uma imagem HTTPS para o modelo de vídeo fal.ai.
- `POST /v1/3d/model`: solicita modelo 3D ao Tripo.

Todas as rotas POST exigem o cabeçalho `x-studio-token`.

## Estado
A estrutura inicial do backend foi criada. Ela ainda precisa ser publicada na conta Cloudflare, receber os segredos das APIs e ser conectada ao APK. Nenhum vídeo ou imagem será gerado até essas etapas e a disponibilidade/créditos dos provedores estarem confirmados.
