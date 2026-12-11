import type { APIRoute } from "astro";
import { env } from "cloudflare:workers";
import { contactAction, contactFields, turnstileSiteKey, type ContactMessage } from "@/utils/contact";
import { renderContactEmail } from "@/utils/contact-email";

export const prerender = false;

const maxBodyBytes = 16_384;
const emailPattern = /^[^\s<>@,;]+@[^\s<>@,;]+\.[^\s<>@,;]+$/u;
const verificationFailed = "Conclua a verificação de segurança e tente novamente.";

function respond(status: number, message: string, headers?: Record<string, string>) {
  return Response.json({ message }, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

/** Lê o formulário sem passar do limite, mesmo quando o tamanho não é informado. */
async function readForm(request: Request) {
  if (!request.body || Number(request.headers.get("Content-Length")) > maxBodyBytes) return null;
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let size = 0;
  let body = "";
  while (true) {
    const { done, value } = await reader.read();
    if (done) return new URLSearchParams(body + decoder.decode());
    size += value.byteLength;
    if (size > maxBodyBytes) {
      await reader.cancel();
      return null;
    }
    body += decoder.decode(value, { stream: true });
  }
}

/** Valida o token no Turnstile. Lança erro quando o problema é de configuração ou do serviço. */
async function verifyTurnstile(token: string, remoteip: string | null, hostname: string) {
  if (!env.TURNSTILE_SECRET_KEY) {
    throw new Error("PUBLIC_TURNSTILE_SITE_KEY definida sem o segredo TURNSTILE_SECRET_KEY: todos os envios vão falhar.");
  }
  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ secret: env.TURNSTILE_SECRET_KEY, response: token, remoteip }),
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) throw new Error(`Turnstile respondeu com status ${response.status}.`);
  const result = (await response.json()) as {
    success?: boolean;
    hostname?: string;
    action?: string;
    "error-codes"?: string[];
    metadata?: { result_with_testing_key?: boolean };
  };
  const serviceError = result["error-codes"]?.find((code) =>
    ["internal-error", "invalid-input-secret", "missing-input-secret"].includes(code),
  );
  if (serviceError) throw new Error(`Turnstile retornou ${serviceError}.`);
  // As chaves de teste do Turnstile não informam o domínio nem a ação reais.
  const testing = result.metadata?.result_with_testing_key === true;
  return result.success === true && (testing || (result.hostname === hostname && result.action === contactAction));
}

// O Astro já recusa envios de outras origens (security.checkOrigin).
export const POST: APIRoute = async ({ request, url }) => {
  if (request.headers.get("Content-Type")?.split(";")[0] !== "application/x-www-form-urlencoded") {
    return respond(415, "Formato de formulário inválido.");
  }

  const form = await readForm(request);
  if (!form) return respond(413, "A mensagem excede o tamanho permitido.");
  // Campo oculto: só robôs o preenchem.
  if (form.get("website")) return respond(400, "Formulário inválido.");

  const message = Object.fromEntries(
    contactFields.map(({ name }) => [name, form.get(name)?.trim() ?? ""]),
  ) as ContactMessage;
  const invalid = contactFields.some(
    (field) =>
      (field.required && !message[field.name]) ||
      message[field.name].length > field.maxLength ||
      ("pattern" in field && message[field.name] && !new RegExp(`^(?:${field.pattern})$`).test(message[field.name])),
  );
  if (invalid || !emailPattern.test(message.email)) {
    return respond(422, "Confira os campos preenchidos e tente novamente.");
  }

  const token = form.get("cf-turnstile-response") ?? "";
  if (turnstileSiteKey && (!token || token.length > 2048)) return respond(422, verificationFailed);
  if (!turnstileSiteKey && env.TURNSTILE_SECRET_KEY) {
    console.warn("TURNSTILE_SECRET_KEY definida sem PUBLIC_TURNSTILE_SITE_KEY: o formulário está sem verificação.");
  }

  const remoteIp = request.headers.get("CF-Connecting-IP");
  try {
    const { success } = await env.CONTACT_RATE_LIMIT.limit({ key: remoteIp ?? "local" });
    if (!success) {
      return respond(429, "Muitas tentativas. Aguarde um minuto e tente novamente.", { "Retry-After": "60" });
    }
    if (turnstileSiteKey && !(await verifyTurnstile(token, remoteIp, url.hostname))) {
      return respond(422, verificationFailed);
    }

    await env.CONTACT_EMAIL.send(renderContactEmail(env.CONTACT_FROM, env.CONTACT_TO, message));
    return respond(200, "Mensagem enviada. Responderemos em breve.");
  } catch (error) {
    console.error("Falha ao processar o formulário de contato:", error instanceof Error ? error.message : error);
    return respond(503, "Não foi possível enviar agora. Tente novamente mais tarde.");
  }
};

export const ALL: APIRoute = () => respond(405, "Método não permitido.", { Allow: "POST" });
