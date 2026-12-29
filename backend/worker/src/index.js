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

const MODELS = {
  image: "fal-ai/nano-banana-2",
  video: "minimax/h3/text-to-video",
  videoFromImage: "minimax/h3/image-to-video",
  model3d: "tripo3d/h3.5/text-to-3d",
  voice: "fal-ai/chatterbox/text-to-speech/multilingual"
};

async function submitFal(env, model, input) {
  const response = await fetch("https://queue.fal.run/" + model, {
    method: "POST",
    headers: {
      "authorization": "Key " + env.FAL_KEY,
      "content-type": "application/json"
    },
    body: JSON.stringify(input)
  });
  const data = await response.json();
  return json({ provider: "fal.ai", model, ...data }, response.status);
}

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
      return json({
        app: "Studio 12 AI backend",
        status: "online",
        provider: "fal.ai",
        configured: Boolean(env.FAL_KEY),
        capabilities: ["image", "video", "3d", "voice"]
      });
    }

    if (!env.STUDIO_ACCESS_TOKEN || request.headers.get("x-studio-token") !== env.STUDIO_ACCESS_TOKEN) {
      return json({ error: "Acesso não autorizado." }, 401);
    }

    if (request.method !== "POST") return json({ error: "Método não permitido." }, 405);
    if (!env.FAL_KEY) return json({ error: "A conexão central fal.ai ainda não foi configurada no servidor." }, 503);

    try {
      const body = await readBody(request);

      if (url.pathname === "/v1/image") {
        const prompt = requireText(body.prompt, "o prompt da imagem");
        return await submitFal(env, MODELS.image, { prompt });
      }

      if (url.pathname === "/v1/video") {
        const prompt = requireText(body.prompt, "o prompt do vídeo");
        const imageUrl = typeof body.image_url === "string" && body.image_url.startsWith("https://")
          ? body.image_url : null;
        const model = imageUrl ? MODELS.videoFromImage : MODELS.video;
        const input = imageUrl ? { prompt, image_url: imageUrl } : { prompt };
        return await submitFal(env, model, input);
      }

      if (url.pathname === "/v1/3d/model") {
        const prompt = requireText(body.prompt, "a descrição do modelo 3D");
        return await submitFal(env, MODELS.model3d, { prompt });
      }

      if (url.pathname === "/v1/voice") {
        const text = requireText(body.text, "o texto da narração", 300);
        return await submitFal(env, MODELS.voice, { text, voice: "portuguese" });
      }

      return json({ error: "Rota não encontrada." }, 404);
    } catch (error) {
      return json({ error: error.message || "Erro interno." }, 400);
    }
  }
};
