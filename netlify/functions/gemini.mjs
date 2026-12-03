const GEMINI_MODEL = 'gemini-3.1-flash-lite';
const GEMINI_ENDPOINT =
  'https://generativelanguage.googleapis.com/v1beta/interactions';
const MAX_BODY_LENGTH = 20_000;

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

export const config = {
  path: '/api/gemini',
  rateLimit: {
    windowLimit: 20,
    windowSize: 60,
    aggregateBy: ['ip', 'domain'],
  },
};

export default async function gemini(request) {
  if (request.method !== 'POST') {
    return jsonResponse({ error: { message: 'Método não permitido.' } }, 405);
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return jsonResponse(
      { error: { message: 'A IA ainda não foi configurada no servidor.' } },
      503,
    );
  }

  const contentType = request.headers.get('content-type') || '';
  if (!contentType.toLowerCase().includes('application/json')) {
    return jsonResponse(
      { error: { message: 'Envie os dados no formato JSON.' } },
      415,
    );
  }

  let rawBody;
  try {
    rawBody = await request.text();
  } catch {
    return jsonResponse(
      { error: { message: 'Não foi possível ler a pergunta.' } },
      400,
    );
  }

  if (rawBody.length > MAX_BODY_LENGTH) {
    return jsonResponse(
      { error: { message: 'A pergunta enviada é muito longa.' } },
      413,
    );
  }

  let body;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return jsonResponse(
      { error: { message: 'O pedido enviado não é um JSON válido.' } },
      400,
    );
  }

  if (
    !body ||
    typeof body !== 'object' ||
    typeof body.input !== 'string' ||
    typeof body.system_instruction !== 'string' ||
    body.input.length > 12_000 ||
    body.system_instruction.length > 6_000
  ) {
    return jsonResponse(
      { error: { message: 'Os dados da conversa são inválidos ou muito longos.' } },
      400,
    );
  }

  try {
    const upstream = await fetch(GEMINI_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: JSON.stringify({
        model: GEMINI_MODEL,
        system_instruction: body.system_instruction,
        input: body.input,
        store: false,
        generation_config: {
          thinking_level: 'low',
          max_output_tokens: 800,
        },
      }),
      signal: AbortSignal.timeout(30_000),
    });

    const rawResponse = await upstream.text();
    let responseBody;
    try {
      responseBody = rawResponse ? JSON.parse(rawResponse) : {};
    } catch {
      responseBody = {};
    }

    if (!upstream.ok) {
      const message =
        responseBody?.error?.message || 'A Gemini não conseguiu responder agora.';
      const status = upstream.status === 429 ? 429 : 502;
      return jsonResponse({ error: { message } }, status);
    }

    return jsonResponse(responseBody);
  } catch {
    return jsonResponse(
      { error: { message: 'Não foi possível conectar à IA agora. Tente novamente.' } },
      502,
    );
  }
}
