const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status,
  headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
});

const readBody = async (request) => {
  const raw = await request.text();
  if (raw.length > 64_000) throw new Error("A solicitação ultrapassa o limite de 64 KB.");
  return JSON.parse(raw || "{}");
};

const requireText = (value, field, max = 6000) => {
  if (typeof value !== "string" || !value.trim()) throw new Error("Informe " + field + ".");
  if (value.length > max) throw new Error(field + " ultrapassa o limite permitido.");
  return value.trim();
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: {
        "access-control-allow-origin": "*",
        "access-control-allow-methods": "GET, POST, OPTIONS",
        "access-control-allow-headers": "content-type, x-studio-token"
      }});
    }

    if (url.pathname === "/health" && request.method === "GET") {
      return json({ app: "Studio 12 AI backend", status: "online", integrations: {
        claude: Boolean(env.ANTHROPIC_API_KEY),
        fal: Boolean(env.FAL_KEY),
        tripo: Boolean(env.TRIPO_API_KEY)
      }});
    }

    if (!env.STUDIO_ACCESS_TOKEN || request.headers.get("x-studio-token") !== env.STUDIO_ACCESS_TOKEN) {
      return json({ error: "Acesso não autorizado." }, 401);
    }

    try {
      const body = await readBody(request);

      if (url.pathname === "/v1/plan" && request.method === "POST") {
        if (!env.ANTHROPIC_API_KEY) return json({ error: "Integração Claude ainda não configurada." }, 503);
        const idea = requireText(body.idea, "a ideia do vídeo");
        const character = typeof body.character === "string" ? body.character.slice(0, 2000) : "";
        const response = await fetch("https://api.anthropic.com/v1/messages", {
          method: "POST",
          headers: {
            "content-type": "application/json",
            "x-api-key": env.ANTHROPIC_API_KEY,
            "anthropic-version": "2023-06-01"
          },
          body: JSON.stringify({
            model: env.ANTHROPIC_MODEL || "claude-sonnet-4-5",
            max_tokens: 3000,
            messages: [{ role: "user", content:
              "Crie um plano de produção para um vídeo de animação 3D cinematográfica, quase realista. " +
              "Entregue título, sinopse, descrição visual consistente dos personagens, e cenas numeradas " +
              "com ação, cenário, câmera, iluminação e prompt visual. Não afirme que o vídeo já foi renderizado.\n" +
              "IDEIA: " + idea + "\nPERSONAGEM: " + character
            }]
          })
        });
        const data = await response.json();
        if (!response.ok) return json({ error: "Falha no Claude.", details: data }, response.status);
        return json({ text: (data.content || []).filter(x => x.type === "text").map(x => x.text).join("\n") });
      }

      if (url.pathname === "/v1/image" && request.method === "POST") {
        if (!env.FAL_KEY || !env.FAL_IMAGE_MODEL) return json({ error: "Integração de imagem fal.ai ainda não configurada." }, 503);
        const prompt = requireText(body.prompt, "o prompt da imagem");
        const response = await fetch("https://queue.fal.run/" + env.FAL_IMAGE_MODEL, {
          method: "POST",
          headers: { "authorization": "Key " + env.FAL_KEY, "content-type": "application/json" },
          body: JSON.stringify({ prompt })
        });
        const data = await response.json();
        return json(data, response.status);
      }

      if (url.pathname === "/v1/video" && request.method === "POST") {
        if (!env.FAL_KEY || !env.FAL_VIDEO_MODEL) return json({ error: "Integração de vídeo fal.ai ainda não configurada." }, 503);
        const prompt = requireText(body.prompt, "o prompt do vídeo");
        const payload = { prompt };
        if (typeof body.image_url === "string" && body.image_url.startsWith("https://")) payload.image_url = body.image_url;
        const response = await fetch("https://queue.fal.run/" + env.FAL_VIDEO_MODEL, {
          method: "POST",
          headers: { "authorization": "Key " + env.FAL_KEY, "content-type": "application/json" },
          body: JSON.stringify(payload)
        });
        const data = await response.json();
        return json(data, response.status);
      }

      if (url.pathname === "/v1/3d/model" && request.method === "POST") {
        if (!env.TRIPO_API_KEY) return json({ error: "Integração Tripo ainda não configurada." }, 503);
        const prompt = requireText(body.prompt, "a descrição do modelo 3D");
        const response = await fetch("https://openapi.tripo3d.ai/v3/generation/text-to-model", {
          method: "POST",
          headers: { "authorization": "Bearer " + env.TRIPO_API_KEY, "content-type": "application/json" },
          body: JSON.stringify({ prompt, model: env.TRIPO_MODEL || "v3.5-20261108", texture: true, pbr: true })
        });
        const data = await response.json();
        return json(data, response.status);
      }

      return json({ error: "Rota não encontrada." }, 404);
    } catch (error) {
      return json({ error: error.message || "Erro interno." }, 400);
    }
  }
};
