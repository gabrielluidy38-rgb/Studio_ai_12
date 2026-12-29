# Studio 12 AI — central de geração fal.ai

O backend usa uma única conexão de provedor de mídia, fal.ai, para encaminhar solicitações a modelos de imagem, vídeo, 3D e voz. A chave fica somente como segredo no Cloudflare Worker, nunca no APK.

## Segredos no Cloudflare Worker
- `STUDIO_ACCESS_TOKEN`: token privado aleatório usado pelo aplicativo.
- `FAL_KEY`: chave de API da conta fal.ai.

A publicação automática pelo GitHub Actions também precisa dos secrets de implantação `CLOUDFLARE_API_TOKEN` e `CLOUDFLARE_ACCOUNT_ID` no repositório. Esses dois secrets autorizam a publicação; não são chaves de geração.

## Modelos encaminhados pela central
- Imagem: `fal-ai/nano-banana-2`.
- Vídeo texto-para-vídeo: `minimax/h3/text-to-video`.
- Vídeo imagem-para-vídeo: `minimax/h3/image-to-video`.
- Modelo 3D: `tripo3d/h3.5/text-to-3d`.
- Narração: `fal-ai/chatterbox/text-to-speech/multilingual`.

## Rotas
- `GET /health`: estado do servidor e se a chave central está configurada, sem revelar a chave.
- `POST /v1/image`: recebe `{"prompt":"..."}`.
- `POST /v1/video`: recebe `{"prompt":"..."}`; opcionalmente `image_url` HTTPS para animar uma imagem.
- `POST /v1/3d/model`: recebe `{"prompt":"..."}`.
- `POST /v1/voice`: recebe `{"text":"..."}` (até 300 caracteres por solicitação neste modelo).

Todas as rotas POST exigem o cabeçalho `x-studio-token`. As rotas encaminham trabalhos para a fila fal.ai e devolvem os dados de solicitação; o aplicativo ainda precisa consultar o estado e recuperar os resultados para exibi-los.

## Limites importantes
A fal.ai reúne muitos modelos de mídia numa API e numa chave, mas não é um serviço gratuito nem uma IA universal que executa sozinha os 12 agentes. O uso depende de créditos, disponibilidade e preço de cada modelo. Planejamento de roteiro por um modelo de linguagem, coordenação real dos agentes, consulta de fila/resultados e integração Android ainda precisam ser implementados e testados.

Nenhuma geração funciona até publicar o Worker e configurar os dois segredos do Worker. Não coloque chaves em arquivos versionados, no APK ou no chat.
